const json = (res, status, body) => res.status(status).json(body);
const baseUrl = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");

async function getUser(token) {
  const response = await fetch(`${baseUrl()}/auth/v1/user`, {
    headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
  });
  if (!response.ok) return null;
  return response.json();
}

export default async function handler(req, res) {
  if (!baseUrl() || !process.env.SUPABASE_ANON_KEY) return json(res, 503, { error: "Customer orders are not connected yet." });
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return json(res, 401, { error: "Sign in to continue." });
  const user = await getUser(token);
  if (!user?.id) return json(res, 401, { error: "Your session expired. Sign in again." });
  const headers = { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const endpoint = `${baseUrl()}/rest/v1/customer_orders`;

  if (req.method === "GET") {
    const result = await fetch(`${endpoint}?select=id,product,size,quantity,colour,phone,notes,status,created_at&order=created_at.desc`, { headers });
    const body = await result.json().catch(() => []);
    return json(res, result.status, body);
  }

  if (req.method === "POST") {
    const { product, size = "", quantity, colour = "", phone, notes = "" } = req.body || {};
    const allowedProducts = ["Custom crochet top", "Custom crochet bag", "Custom crochet accessory", "Ready-made piece", "Other crochet item"];
    if (!allowedProducts.includes(product) || !Number.isInteger(Number(quantity)) || Number(quantity) < 1 || Number(quantity) > 10 || !String(phone || "").trim()) {
      return json(res, 400, { error: "Choose an item, quantity and phone number." });
    }
    if ([size, colour, phone, notes].some(value => String(value).length > 1200)) return json(res, 400, { error: "Please shorten the order details and try again." });
    const result = await fetch(endpoint, {
      method: "POST",
      headers: { ...headers, Prefer: "return=representation" },
      body: JSON.stringify({ user_id: user.id, product, size: String(size).trim(), quantity: Number(quantity), colour: String(colour).trim(), phone: String(phone).trim(), notes: String(notes).trim(), status: "pending" }),
    });
    const body = await result.json().catch(() => ({}));
    return json(res, result.status, Array.isArray(body) ? body[0] : body);
  }

  res.setHeader("Allow", "GET, POST");
  return json(res, 405, { error: "Method not allowed." });
}
