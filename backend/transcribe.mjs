// File transcription jobs: POST /api/transcribe creates a job, puts the
// upload in the site's own R2 bucket and runs OpenAI Whisper on the owner's
// key in the background; GET /api/transcribe/jobs/:id reports status and
// GET /api/transcribe/jobs/:id/result returns the finished transcript.
//
// Storage note: the account's D1 limit is reached (wrangler refuses a new
// database), so jobs, sessions and the minute ledger live in the site's own
// R2 bucket (backend/store.mjs) as JSON documents instead of the D1
// transcription_jobs table the backend contract sketched.
import { json, errorResponse } from "./http.mjs";
import { storeGet, storePut } from "./store.mjs";
import { minutesFor, dailyCount, bumpDaily } from "./plans.mjs";

const ALLOWED = new Set([
  "audio/mpeg", "audio/mp3", "audio/mp4", "audio/x-m4a", "audio/m4a", "audio/aac",
  "audio/ogg", "audio/flac", "audio/wav", "audio/x-wav", "audio/wave", "audio/webm",
  "video/mp4", "video/quicktime", "video/x-msvideo", "video/webm",
]);
const MAX_BYTES = 200 * 1024 * 1024;
const OPENAI_URL = "https://api.openai.com/v1/audio/transcriptions";
const MODEL = "whisper-1";
const SESSION_COOKIE = "shipsite_session";
const DAY_MS = 24 * 60 * 60 * 1000;

function cookie(request, name) {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function randomId(prefix) {
  return `${prefix}_${crypto.randomUUID().slice(0, 10)}`;
}

function mimeFor(name, mime) {
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase();
  const byExt = {
    mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg",
    flac: "audio/flac", wav: "audio/wav", webm: "audio/webm", mp4: "video/mp4",
    mov: "video/quicktime", avi: "video/x-msvideo", mkv: "video/webm",
  };
  return byExt[ext] || mime || "application/octet-stream";
}

// Estimate cloud minutes from the file size: ~1.6 MB of audio a minute.
function estimateMinutes(bytes) {
  return Math.min(240, Math.max(1, Math.ceil(bytes / 1_600_000)));
}

async function sessionFor(env, request) {
  const id = cookie(request, SESSION_COOKIE);
  if (!id) return null;
  const doc = await storeGet(env, `sessions/${id}.json`);
  if (!doc || Number.isNaN(Date.parse(doc.expires_at)) || Date.parse(doc.expires_at) < Date.now()) return null;
  return doc;
}

// The upload arrives either as multipart/form-data (the browser's file
// picker) or as JSON {file: "data:<mime>;base64,…"} (the API contract).
// Buffer round-trips the bytes byte-exactly under latin1.
async function filePartFrom(request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const boundary = /boundary="?([^";]+)"?/.exec(contentType)?.[1];
    if (!boundary) return null;
    const buf = Buffer.from(await request.arrayBuffer());
    for (const part of buf.toString("latin1").split(`--${boundary}`)) {
      if (!part.startsWith("\r\n")) continue;
      const headerEnd = part.indexOf("\r\n\r\n");
      if (headerEnd < 0) continue;
      const headers = part.slice(2, headerEnd);
      if (!/name="file"/i.test(headers)) continue;
      const nameMatch = /filename="((?:[^"\\]|\\.)*)"/i.exec(headers);
      const typeMatch = /^content-type:\s*(.+)$/m.exec(headers);
      const body = part.slice(headerEnd + 4, part.endsWith("\r\n") ? part.length - 2 : part.length);
      return {
        filename: nameMatch ? nameMatch[1].replace(/\\"/g, '"') : "upload",
        mime: typeMatch ? typeMatch[1].trim() : "application/octet-stream",
        bytes: Buffer.from(body, "latin1"),
      };
    }
    return null;
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body.file !== "string") return null;
  const match = /^data:([^;,]+)?(?:;([^,]+))?,(.*)$/s.exec(body.file);
  if (!match) return null;
  return {
    filename: typeof body.filename === "string" ? body.filename : "upload",
    mime: match[1] || "application/octet-stream",
    bytes: Buffer.from(match[3], match[2] === "base64" ? "base64" : "utf8"),
  };
}

function segmentsToSrt(segments) {
  if (!Array.isArray(segments) || !segments.length) return "";
  return segments
    .map((seg, i) => {
      const from = (seg.start ?? 0).toFixed(3).replace(".", ",");
      const to = (seg.end ?? seg.start ?? 0).toFixed(3).replace(".", ",");
      const text = (seg.text ?? "").trim();
      return `${i + 1}\n${from} --> ${to}\n${text}\n`;
    })
    .join("\n");
}

async function runJob(env, jobId) {
  const job = await storeGet(env, `jobs/${jobId}.json`);
  if (!job || job.status !== "queued") return;
  await storePut(env, `jobs/${jobId}.json`, { ...job, status: "processing", started_at: new Date().toISOString() });
  try {
    if (!env.OPENAI_API_KEY) throw new Error("openai_not_connected");
    const upload = await env.STORE.get(`uploads/${jobId}`);
    if (!upload) throw new Error("upload_missing");
    const bytes = new Uint8Array(await upload.arrayBuffer());
    const form = new FormData();
    form.append("file", new Blob([bytes]), job.filename);
    form.append("model", MODEL);
    const res = await fetch(OPENAI_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      body: form,
    });
    if (!res.ok) throw new Error(`openai_${res.status}`);
    const data = await res.json();
    const segments = Array.isArray(data.segments) ? data.segments : [];
    const duration = Number(data.verbose_json?.duration) || estimateMinutes(bytes) * 60;
    await storePut(env, `jobs/${jobId}.json`, {
      ...job,
      status: "done",
      text: typeof data.text === "string" ? data.text : "",
      srt: segmentsToSrt(segments),
      duration_seconds: duration,
      finished_at: new Date().toISOString(),
    });
    if (job.retain === "delete") await env.STORE.delete(`uploads/${jobId}`).catch(() => {});
  } catch (error) {
    await storePut(env, `jobs/${jobId}.json`, {
      ...job,
      status: "failed",
      error: String(error?.message ?? error),
      finished_at: new Date().toISOString(),
    });
  }
}

export async function createJob(request, env, ctx) {
  const session = await sessionFor(env, request);
  if (!session) return errorResponse("unauthenticated", "Sign in to transcribe a file.", 401);
  const { email } = session;
  const { minutes } = await minutesFor(env, email);
  if (minutes <= 0) return errorResponse("upgrade_required", "No cloud minutes left on this account.", 403);
  const usedToday = await dailyCount(env, email);
  if (usedToday >= 20) return errorResponse("quota_exhausted", "Daily transcription cap reached.", 403);

  const file = await filePartFrom(request);
  if (!file) return errorResponse("file_required", "Send an audio or video file.", 400);
  const mime = mimeFor(file.filename, file.mime);
  if (!ALLOWED.has(mime)) return errorResponse("unsupported_type", "That file type cannot be transcribed.", 415);
  if (file.bytes.byteLength > MAX_BYTES) return errorResponse("file_too_large", "That file is over the 200 MB limit.", 413);

  if (!env.OPENAI_API_KEY) {
    return errorResponse("provider_not_connected", "openai_not_connected", 503, { detail: "openai_not_connected" });
  }

  const speed = new URL(request.url).searchParams.get("speed") === "rush" ? "rush" : "standard";
  const retain = new URL(request.url).searchParams.get("retain") === "delete" ? "delete" : "7days";
  const jobId = randomId("job");
  const estimated = estimateMinutes(file.bytes.byteLength);
  await storePut(env, `jobs/${jobId}.json`, {
    job_id: jobId,
    email,
    plan: session.plan ?? "free",
    filename: file.filename,
    mime,
    size_bytes: file.bytes.byteLength,
    speed,
    retain,
    status: "queued",
    created_at: new Date().toISOString(),
    expires_at: retain === "delete" ? null : new Date(Date.now() + 7 * DAY_MS).toISOString(),
    text: null,
    srt: null,
    duration_seconds: null,
  });
  await env.STORE.put(`uploads/${jobId}`, file.bytes, { httpMetadata: { contentType: mime } });
  await bumpDaily(env, email);
  ctx.waitUntil(runJob(env, jobId));
  return json({ job_id: jobId, status: "queued", estimated_minutes: estimated, speed, retain });
}

export async function jobStatus(request, env) {
  const session = await sessionFor(env, request);
  if (!session) return errorResponse("unauthenticated", "Sign in to read a job.", 401);
  const jobId = decodeURIComponent(new URL(request.url).pathname.split("/").pop());
  const job = await storeGet(env, `jobs/${jobId}.json`);
  if (!job || job.email !== session.email) return errorResponse("job_not_found", "No such job.", 404);
  return json({ job_id: job.job_id, status: job.status, speed: job.speed, estimated_minutes: estimateMinutes(job.size_bytes ?? 0), created_at: job.created_at });
}

export async function jobResult(request, env) {
  const session = await sessionFor(env, request);
  if (!session) return errorResponse("unauthenticated", "Sign in to read a result.", 401);
  const jobId = decodeURIComponent(new URL(request.url).pathname.split("/").pop());
  const job = await storeGet(env, `jobs/${jobId}.json`);
  if (!job || job.email !== session.email) return errorResponse("job_not_found", "No such job.", 404);
  if (job.status !== "done") return errorResponse("job_not_finished", "This job is still running.", 409);
  return json({ job_id: job.job_id, text: job.text ?? "", srt: job.srt ?? "", duration_seconds: job.duration_seconds ?? null });
}
