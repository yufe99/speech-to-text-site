// Shared response helpers for the Worker's API routes.
export function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
  });
}

export function errorResponse(error, message, status = 400, extra = {}) {
  return json({ error, message, ...extra }, status, extra.headers);
}
