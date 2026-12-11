// The pricing contract, as data. /api/pay/plan reads it so every page that
// prices a plan reads the same numbers the checkout charges.

export const TIERS = [
  {
    id: "free",
    name: "Free",
    priceMonthly: 0,
    priceYearly: 0,
    priceUsd: 0,
    minutes: null, // dictation is free; file minutes come from paid plans
    note: "No sign-up, no upload.",
    waffoProductId: "",
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: 9,
    priceYearly: 90,
    priceUsd: 9,
    minutes: 400,
    note: "New customers: first month $4.99, then $9/mo.",
    waffoProductId: "speech-to-text-pro-monthly",
  },
  {
    id: "studio",
    name: "Studio",
    priceMonthly: 19,
    priceYearly: 190,
    priceUsd: 19,
    minutes: 900,
    note: "Expedited transcription and 5 files at once.",
    waffoProductId: "speech-to-text-studio-monthly",
  },
  {
    id: "pass",
    name: "120-Minute Pass",
    priceMonthly: 3.99,
    priceYearly: 3.99,
    priceUsd: 3.99,
    minutes: 120,
    period: "once",
    expiresDays: 31,
    note: "One-time purchase, no renewal.",
    waffoProductId: "speech-to-text-pass",
  },
];

// The entry offer: the lowest-friction paid way in, per the contract.
export const ENTRY_OFFER = {
  id: "entry-pro-monthly",
  tierId: "pro",
  button: "Get started — $4.99 first month",
  terms: "New customers only · then $9/mo · cancel anytime",
  href: "/api/pay/checkout?plan=pro_monthly",
  firstMonth: 4.99,
  monthly: 9,
  minutes: 400,
  unit: "minutes",
};

export const CHECKOUT_VARIANTS = {
  pro_monthly: { tierId: "pro", period: "monthly", waffoProductId: "speech-to-text-pro-monthly" },
  pro_yearly: { tierId: "pro", period: "yearly", waffoProductId: "speech-to-text-pro-yearly" },
  studio_monthly: { tierId: "studio", period: "monthly", waffoProductId: "speech-to-text-studio-monthly" },
  studio_yearly: { tierId: "studio", period: "yearly", waffoProductId: "speech-to-text-studio-yearly" },
  pass: { tierId: "pass", period: "once", waffoProductId: "speech-to-text-pass" },
};

export function planFor(tierId) {
  return TIERS.find((t) => t.id === tierId) ?? TIERS[0];
}

export function checkoutVariant(variantId) {
  return CHECKOUT_VARIANTS[variantId] ?? CHECKOUT_VARIANTS.pro_monthly;
}

export function monthlyMinutes(tierId) {
  return planFor(tierId).minutes ?? 0;
}

export function plans() {
  return TIERS.map((t) => ({
    id: t.id,
    name: t.name,
    price_usd: t.priceUsd,
    minutes: t.minutes,
    period: t.period ?? "monthly",
    note: t.note,
  }));
}

// The minute ledger lives in the site's own R2 bucket (the account's D1
// limit is reached), one document per signed-in email.
export async function minutesFor(env, email) {
  const key = `minutes/${encodeURIComponent(email)}.json`;
  const doc = await storeGet(env, key);
  if (!doc || Number.isNaN(Date.parse(doc.expires_at ?? ""))) return { minutes: 0, expires_at: null };
  return { minutes: doc.minutes ?? 0, expires_at: doc.expires_at };
}

export async function dailyCount(env, email) {
  const doc = await storeGet(env, `daily/${encodeURIComponent(email)}.json`);
  const today = new Date().toISOString().slice(0, 10);
  return doc && doc.day === today ? doc.count : 0;
}

export async function bumpDaily(env, email) {
  const key = `daily/${encodeURIComponent(email)}.json`;
  const today = new Date().toISOString().slice(0, 10);
  const doc = await storeGet(env, key);
  const count = (doc && doc.day === today ? doc.count : 0) + 1;
  await storePut(env, key, { day: today, count });
}

// Grant minutes when a webhook confirms a purchase; used by the pay webhook.
export async function grantMinutes(env, email, tierId, period = "monthly") {
  const tier = planFor(tierId);
  if (!tier || !tier.minutes) return;
  const key = `minutes/${encodeURIComponent(email)}.json`;
  const doc = await storeGet(env, key);
  const now = Date.now();
  const base =
    doc && Number.isFinite(Date.parse(doc.expires_at ?? "")) && Date.parse(doc.expires_at) > now
      ? doc.minutes
      : 0;
  const days = tier.period === "once" ? tier.expiresDays : period === "yearly" ? 365 : 30;
  await storePut(env, key, {
    minutes: base + tier.minutes,
    expires_at: new Date(now + days * 24 * 60 * 60 * 1000).toISOString(),
    tier_id: tierId,
    granted_at: new Date(now).toISOString(),
  });
}
