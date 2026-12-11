// The Worker's /api dispatcher: every route the backend contract lists is
// matched here before the asset layer runs, so API answers never pass
// through the page/redirect machinery.
import { json } from "./http.mjs";
import { signInReady, readSession, destroySession, googleOAuthStart, googleOAuthCallback, sessionCookieHeaders } from "./auth.mjs";
import { handleContact } from "./contact.mjs";
import { plans, checkout, payReturn, payWebhook, payPortal, payStatus } from "./pay.mjs";
import { minutesFor } from "./plans.mjs";
import { createJob, jobStatus, jobResult } from "./transcribe.mjs";

export async function handleApi(request, env, ctx) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/")) return null;
  const method = request.method;
  const path = url.pathname;
  try {
    if (path === "/api/auth/config" && method === "GET") {
      return json({ sign_in_ready: signInReady(env), google_client_id: env.GOOGLE_CLIENT_ID ?? null });
    }
    if (path === "/api/auth/google/start" && method === "GET") {
      if (!signInReady(env)) return json({ error: "sign_in_not_configured", message: "Google sign-in is not configured." }, 409);
      return Response.redirect(await googleOAuthStart(env, request), 302);
    }
    if (path === "/api/auth/google/callback" && method === "GET") {
      if (!signInReady(env)) return json({ error: "sign_in_not_configured", message: "Google sign-in is not configured." }, 409);
      const result = await googleOAuthCallback(env, request, { code: url.searchParams.get("code"), state: url.searchParams.get("state") });
      if (result.error) return json(result, 400);
      const response = Response.redirect("/", 302);
      for (const header of sessionCookieHeaders(result.sessionId)) response.headers.append("set-cookie", header);
      return response;
    }
    if (path === "/api/auth/me" && method === "GET") {
      const session = await readSession(env, request);
      if (!session) return json({ error: "unauthenticated", message: "Sign in to see your account." }, 401);
      const { minutes } = await minutesFor(env, session.email);
      return json({ email: session.email, plan: session.plan ?? "free", minutes_left: minutes });
    }
    if (path === "/api/auth/logout" && method === "POST") {
      await destroySession(env, request);
      return json({ ok: true });
    }
    if (path === "/api/_site/contact" && method === "POST") return await handleContact(request, env);
    if (path === "/api/pay/plan" && method === "GET") return await plans(env);
    if (path === "/api/pay/checkout" && method === "GET") return await checkout(request, env);
    if (path === "/api/pay/return" && method === "GET") return await payReturn(request, env);
    if (path === "/api/pay/webhook" && method === "POST") return await payWebhook(request, env);
    if (path === "/api/pay/portal" && method === "GET") return await payPortal(request, env);
    if (path === "/api/pay/status" && method === "GET") return await payStatus(env);
    if (path === "/api/transcribe" && method === "POST") return await createJob(request, env, ctx);
    if (path.startsWith("/api/transcribe/jobs/") && method === "GET") {
      const rest = path.slice("/api/transcribe/jobs/".length);
      if (rest.endsWith("/result")) return await jobResult(request, env);
      if (rest && !rest.includes("/")) return await jobStatus(request, env);
    }
    return json({ error: "not_found", message: "No such route." }, 404);
  } catch (error) {
    console.error(`api-route-failed: ${method} ${path}:`, error?.message ?? error);
    return json({ error: "internal_error", message: "Something went wrong." }, 500);
  }
}
