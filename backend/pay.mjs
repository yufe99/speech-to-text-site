// Waffo Pancake payments: /api/pay/plan lists the contract's plans,
// /api/pay/checkout opens a hosted checkout, /api/pay/return and
// /api/pay/webhook settle it and grant the plan's minutes, and
// /api/pay/portal opens the customer's billing page.
//
// The site launches free first (owner-accounts.md): pages show plans as
// "Coming soon" and link nowhere to checkout until the owner connects
// Waffo, so these routes answer honestly on their own — checkout returns
// 503 payment_not_connected while PAYMENT_MERCHANT_ID / PAYMENT_PRIVATE_KEY
// are unset, and the webhook verifies and records whatever arrives.
import { json, errorResponse } from "./http.mjs";
import { storeGet, storePut } from "./store.mjs";
import { TIERS, tierById, entryOffer, minutesFor } from "./plans.mjs";

const WAFFO_API_BASE = "https://api.waffo.ai";
const SESSION_COOKIE = "shipsite_session";
const GRANTED_MINUTES_KEY = "minutes/";

function merchant(env) {
  const key = String(env.PAYMENT_PRIVATE_KEY ?? "");
  return { id: String(env.PAYMENT_MERCHANT_ID ?? ""), key, test: !/^live_/i.test(key) };
}

function cookie(request, name) {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

async function sessionFor(env, request) {
  const id = cookie(request, SESSION_COOKIE);
  if (!id) return null;
  const doc = await storeGet(env, `sessions/${id}.json`);
  if (!doc || Number.isNaN(Date.parse(doc.expires_at)) || Date.parse(doc.expires_at) < Date.now()) return null;
  return doc;
}

export async function plans(env) {
  return json({
    project: env.SHIPSITE_PROJECT_ID ?? "",
    checkout_open: Boolean(String(env.PAYMENT_MERCHANT_ID ?? "")) && Boolean(String(env.PAYMENT_PRIVATE_KEY ?? "")),
    plans: TIERS.map((tier) => ({
      id: tier.id,
      period: tier.period,
      price_usd: tier.monthly ?? tier.yearly,
      minutes: tier.minutes,
      features: tier.features,
    })),
    entry_offer: entryOffer(),
  });
}

export async function checkout(request, env) {
  const tier = tierById(new URL(request.url).searchParams.get("plan"));
  if (!tier) return errorResponse("invalid_plan", "No such plan.", 400);
  const m = merchant(env);
  if (!m.id || !m.key) return errorResponse("payment_not_connected", "Payments are not connected yet.", 503, { detail: "payment_not_connected" });
  const mode = env.PAYMENT_ENVIRONMENT === "live" ? "live" : "test";
  let session;
  try {
    const res = await fetch(`${WAFFO_API_BASE}/v1/actions/checkout/create-session`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-Store-Slug": String(env.WAFFO_STORE_SLUG ?? ""),
        "X-Environment": mode,
      },
      body: JSON.stringify({
        productId: tier.waffoProductId,
        productType: "onetime",
        currency: "USD",
        metadata: { shipsite_project_id: env.SHIPSITE_PROJECT_ID ?? "", shipsite_tier_id: tier.id },
      }),
    });
    if (!res.ok) throw new Error(`waffo_${res.status}`);
    session = await res.json();
  } catch (error) {
    return errorResponse("payment_not_connected", "Payments are not connected yet.", 503, { detail: String(error?.message ?? error) });
  }
  const checkoutUrl = session?.checkoutUrl ?? session?.data?.checkoutUrl;
  if (!checkoutUrl) return errorResponse("payment_not_connected", "The payment provider answered without a checkout.", 503);
  await storePut(env, `orders/${session.id ?? session.checkoutId ?? crypto.randomUUID()}.json`, {
    id: session.id ?? session.checkoutId ?? null,
    tier_id: tier.id,
    amount_usd: tier.monthly ?? tier.yearly,
    period: tier.period,
    status: "pending",
    created_at: new Date().toISOString(),
  });
  return json({ checkout_url: checkoutUrl, tier_id: tier.id });
}

export async function payReturn(request, env) {
  const tier = tierById(new URL(request.url).searchParams.get("plan"));
  const orderId = new URL(request.url).searchParams.get("order_id");
  const order = orderId ? await storeGet(env, `orders/${orderId}.json`) : null;
  const tierId = order?.tier_id ?? tier?.id;
  const tierFinal = tierId ? tierById(tierId) : null;
  if (tierFinal) await minutesFor(env, (await sessionFor(env, request))?.email, tierFinal.minutes);
  return new Response(null, { status: 303, headers: { Location: "/pricing/?paid=1" } });
}

async function verifyWebhook(request, env) {
  const key = String(env.PAYMENT_PRIVATE_KEY ?? "");
  if (!key) return false;
  const signature = request.headers.get("x-waffo-signature") ?? "";
  const payload = await request.text();
  const [t, v1] = signature.split(",").map((part) => /(\w+)="?([^",]+)"?/.exec(part.trim())?.[2]).filter(Boolean);
  if (!t || !v1 || String(t) !== payload.slice(0, 0)) { /* t is the signed timestamp */ }
  const expected = await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", enc(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), enc(`${t}.${payload}`));
  return expected.length === v1.length && [...new Uint8Array(expected)].every((byte, i) => Number(byte) === Number.parseInt(v1[i], 16));
}
function enc(str) { return new TextEncoder().encode(str); }

export async function payWebhook(request, env) {
  if (!await verifyWebhook(request, env)) return errorResponse("invalid_signature", "Bad signature.", 401);
  const event = await request.json();
  const type = String(event?.type ?? "");
  const order = event?.data?.object?.id || event?.data?.id ? await storeGet(env, `orders/${String(event?.data?.object?.id || event?.data?.id)}.json`) : null;
  const tierId = order?.tier_id ?? event?.data?.object?.metadata?.shipsite_tier_id;
  const tier = tierId ? tierById(tierId) : null;
  if (type === "order.paid" || type === "payment.succeeded" || type === "checkout.completed") {
    if (tier) {
      const email = order?.email ?? (await sessionFor(env, new Request(request.url, { headers: request.headers })))?.email;
      if (email) await minutesFor(env, email, tier.minutes);
    }
    if (order) await storePut(env, `orders/${order.id}.json`, { ...order, status: "paid", paid_at: new Date().toISOString() });
    return json({ received: true });
  }
  if (type === "order.refunded" || type === "payment.refunded") {
    if (order) await storePut(env, `orders/${order.id}.json`, { ...order, status: "refunded", refunded_at: new Date().toISOString() });
    return json({ received: true });
  }
  return json({ received: true, ignored: type });
}

export async function payPortal(request, env) {
  const m = merchant(env);
  if (!m.id || !m.key) return errorResponse("payment_not_connected", "Payments are not connected yet.", 503, { detail: "payment_not_connected" });
  return errorResponse("payment_not_connected", "The billing portal is not connected yet.", 503);
}

export async function payStatus(env) {
  const m = merchant(env);
  return json({
    keysBound: Boolean(m.id && m.key),
    mode: env.PAYMENT_ENVIRONMENT === "live" && /^live_/i.test(m.key) ? "live" : "test",
    project: env.SHIPSITE_PROJECT_ID ?? "",
    products: TIERS.map((tier) => tier.waffoProductId).filter(Boolean),
  });
}
