export default async (req, context) => {
  if (req.method !== "POST") return new Response("ok");

  let b = {};
  try { b = await req.json(); } catch {}

  const g = context.geo || {};
  const row = {
    visitor_id: String(b.visitor_id || "").slice(0, 60),
    ip: context.ip || null,
    country: g.country?.name || null,
    country_code: g.country?.code || null,
    region: g.subdivision?.name || null,
    city: g.city || null,
    latitude: g.latitude ?? null,
    longitude: g.longitude ?? null,
    timezone: g.timezone || null,
    page: String(b.page || "").slice(0, 300),
    referrer: String(b.referrer || "").slice(0, 300),
    device: String(b.device || "").slice(0, 20),
    language: String(b.language || "").slice(0, 20),
    screen: String(b.screen || "").slice(0, 20),
    user_agent: (req.headers.get("user-agent") || "").slice(0, 400),
  };

  const key = process.env.SUPABASE_SERVICE_KEY;
  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/visitors`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });

  return new Response(null, { status: res.ok ? 204 : 500 });
};