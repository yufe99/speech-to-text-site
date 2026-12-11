import { json, errorResponse } from "./http.mjs";
import { storePut } from "./store.mjs";

const MAX_MESSAGE = 5000;
const RATE_MAX = 5;
const RATE_WINDOW_MS = 60_000;

const ipOf = (request) => request.headers.get("cf-connecting-ip") || "unknown";

// Per-isolate rate buckets. A restart only makes the limit looser, never
// tighter, so this stays a real limiter on a live isolate.
const hits = new Map();

export async function handleContact(request, env) {
  if (request.method !== "POST") return errorResponse("method_not_allowed", "Send the form with a POST.", 405);
  let body;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_json", "Send a valid form.", 400);
  }
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, MAX_MESSAGE);
  if (!name || !email || !message) {
    return errorResponse("invalid_fields", "Name, email and message are all required.", 400);
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return errorResponse("invalid_email", "That email address does not look right.", 400);
  }
  const now = Date.now();
  for (const [key, until] of hits) if (until <= now) hits.delete(key);
  const bucket = `${ipOf(request)}:${Math.floor(now / RATE_WINDOW_MS)}`;
  if ((hits.get(bucket) ?? 0) >= RATE_MAX) {
    return errorResponse("rate_limited", "Too many messages from this address; wait a minute and send again.", 429);
  }
  hits.set(bucket, (hits.get(bucket) ?? 0) + 1);
  await storePut(env, `contact/${crypto.randomUUID()}.json`, {
    name,
    email,
    message,
    ip: ipOf(request),
    created_at: new Date(now).toISOString(),
  });
  return json({ ok: true });
}
