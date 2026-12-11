// The site's document store: R2, one bucket per environment (see wrangler.toml).
// The account's D1 limit is reached (wrangler refuses a new database), so the
// stores the backend contract sketches as D1 tables live here as JSON
// documents under prefixes: sessions/, oauth/, jobs/, uploads/, contact/,
// orders/, usage/. Keys are looked up whole; nothing here needs SQL.
export async function storeGet(env, key) {
  const object = await env.STORE?.get(key);
  if (!object) return null;
  try {
    return await object.json();
  } catch {
    return null;
  }
}

export async function storePut(env, key, value) {
  await env.STORE?.put(key, JSON.stringify(value));
}

export async function storeDelete(env, key) {
  await env.STORE?.delete(key);
}

export async function storeList(env, prefix) {
  const keys = [];
  let cursor = null;
  do {
    const result = await env.STORE?.list({ prefix, cursor });
    keys.push(...(result?.keys ?? []));
    cursor = result?.truncated ? result.cursor : null;
  } while (cursor);
  return keys;
}
