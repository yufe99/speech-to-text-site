// Sign-in sessions (sessions/<id>.json) plus the Google OAuth start and
// callback. Google sign-in needs GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET on
// the Worker; without them signInReady is false and every sign-in route
// answers its not-configured state.
import { storeGet, storePut, storeDelete } from "./store.mjs";
import { planForEmail } from "./plans.mjs";

export const SESSION_COOKIE = "shipsite_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function cookieSessionId(request) {
  const cookie = request.headers.get("cookie") || "";
  for (const part of cookie.split(";")) {
    const [name, ...value] = part.trim().split("=");
    if (name === SESSION_COOKIE) return decodeURIComponent(value.join("="));
  }
  return null;
}

export function sessionCookieHeaders(id) {
  return [`${SESSION_COOKIE}=${encodeURIComponent(id)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_MS / 1000}`];
}

export function clearedSessionCookieHeaders() {
  return [`${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`];
}

export async function readSession(env, request) {
  const id = cookieSessionId(request);
  if (!id) return null;
  const session = await storeGet(env, `sessions/${id}.json`);
  if (!session) return null;
  if (Date.parse(session.expires_at) < Date.now()) {
    await storeDelete(env, `sessions/${id}.json`);
    return null;
  }
  return session;
}

export async function createSession(env, { email, name }) {
  const id = crypto.randomUUID();
  const session = {
    email,
    name: name || email.split("@")[0],
    plan: planForEmail(email),
    created_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
  };
  await storePut(env, `sessions/${id}.json`, session);
  return { session, id };
}

export async function destroySession(env, request) {
  const id = cookieSessionId(request);
  if (id) await storeDelete(env, `sessions/${id}.json`);
}

export function signInReady(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

export async function googleOAuthStart(env, request) {
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
  url.searchParams.set("redirect_uri", new URL("/api/auth/google/callback", request.url).toString());
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  const state = crypto.randomUUID();
  url.searchParams.set("state", state);
  await storePut(env, `oauth/${state}.json`, { expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString() });
  return url.toString();
}

export async function googleOAuthCallback(env, request, { code, state }) {
  const stateRecord = state ? await storeGet(env, `oauth/${state}.json`) : null;
  if (!stateRecord) return { error: "oauth_state_mismatch", message: "State mismatch; start again from the Sign in button." };
  await storeDelete(env, `oauth/${state}.json`);
  const redirectUri = new URL("/api/auth/google/callback", request.url).toString();
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const tokens = await tokenResponse.json().catch(() => ({}));
  if (!tokens.access_token) return { error: "oauth_code_invalid", message: "Google did not accept that code; try again." };
  const userResponse = await fetch("https://oauth2.googleapis.com/oauth2/v3/userinfo", {
    headers: { authorization: `Bearer ${tokens.access_token}` },
  });
  const user = await userResponse.json().catch(() => ({}));
  if (!user.email) return { error: "oauth_no_email", message: "Google returned no email address." };
  const { id } = await createSession(env, { email: user.email, name: user.name });
  return { sessionId: id, email: user.email };
}
