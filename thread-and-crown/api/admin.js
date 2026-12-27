const json = (res, status, body) => res.status(status).json(body);
const baseUrl = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");

async function verifyOwner(token) {
  const r = await fetch(`${baseUrl()}/auth/v1/user`, { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
  if (!r.ok) return null;
  const user = await r.json();
  const ownerEmail = (process.env.STUDIO_OWNER_EMAIL || "").trim().toLowerCase();
  return ownerEmail && user.email?.toLowerCase() === ownerEmail ? user : null;
}

export default async function handler(req, res) {
  if (!baseUrl() || !process.env.SUPABASE_ANON_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.STUDIO_OWNER_EMAIL) {
    return json(res, 503, { error: "The private studio dashboard is not configured." });
  }
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return json(res, 401, { error: "Sign in required." });
  const owner = await verifyOwner(token);
  if (!owner) return json(res, 403, { error: "This account does not have studio access." });

  const adminHeaders = { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json" };
  const endpoint = `${baseUrl()}/rest/v1/bookings`;
  const ordersEndpoint = `${baseUrl()}/rest/v1/customer_orders`;

  if (req.method === "GET") {
    const result = await fetch(`${endpoint}?select=id,user_id,service,booking_date,booking_time,phone,notes,status,created_at&order=booking_date.asc,booking_time.asc`, { headers: adminHeaders });
    if (!result.ok) return json(res, result.status, { error: "Could not load bookings." });
    const bookings = await result.json();
    const orderResult = await fetch(`${ordersEndpoint}?select=id,user_id,product,size,quantity,colour,phone,notes,status,created_at&order=created_at.desc`, { headers: adminHeaders });
    if (!orderResult.ok) return json(res, orderResult.status, { error: "Could not load customer orders." });
    const orders = await orderResult.json();
    const users = new Map();
    await Promise.all([...new Set([...bookings, ...orders].map((b) => b.user_id))].map(async (id) => {
      const r = await fetch(`${baseUrl()}/auth/v1/admin/users/${id}`, { headers: adminHeaders });
      if (r.ok) users.set(id, await r.json());
    }));
    const attachCustomer = (b) => {
      const customer = users.get(b.user_id);
      return { ...b, customer_email: customer?.email || "", customer_name: customer?.user_metadata?.full_name || "" };
    };
    return json(res, 200, { isOwner: true, bookings: bookings.map(attachCustomer), orders: orders.map(attachCustomer) });
  }

  if (req.method === "PATCH") {
    const { id, status, kind = "booking" } = req.body || {};
    if (!/^[0-9a-f-]{36}$/i.test(id || "") || !["confirmed", "cancelled"].includes(status) || !["booking", "order"].includes(kind)) return json(res, 400, { error: "Invalid update." });
    const target = kind === "order" ? ordersEndpoint : endpoint;
    const result = await fetch(`${target}?id=eq.${id}`, { method: "PATCH", headers: { ...adminHeaders, Prefer: "return=representation" }, body: JSON.stringify({ status }) });
    const body = await result.json().catch(() => []);
    if (!result.ok) return json(res, result.status, { error: "Could not save the update." });
    return json(res, 200, Array.isArray(body) ? body[0] || { ok: true } : body);
  }

  res.setHeader("Allow", "GET, PATCH");
  return json(res, 405, { error: "Method not allowed." });
}
