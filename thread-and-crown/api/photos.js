import { randomUUID } from "node:crypto";

const json = (res, status, body) => res.status(status).json(body);
const baseUrl = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const serviceKey = () => process.env.SUPABASE_SERVICE_ROLE_KEY || "";

async function verifyOwner(token) {
  const r = await fetch(`${baseUrl()}/auth/v1/user`, { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
  if (!r.ok) return false;
  const user = await r.json();
  return Boolean(process.env.STUDIO_OWNER_EMAIL && user.email?.toLowerCase() === process.env.STUDIO_OWNER_EMAIL.trim().toLowerCase());
}

async function ownerRequest(req, res) {
  if (!baseUrl() || !process.env.SUPABASE_ANON_KEY || !serviceKey() || !process.env.STUDIO_OWNER_EMAIL) {
    json(res, 503, { error: "The private studio account is not configured." });
    return false;
  }
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) { json(res, 401, { error: "Sign in required." }); return false; }
  if (!await verifyOwner(token)) { json(res, 403, { error: "This account does not have studio access." }); return false; }
  return true;
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    if (!baseUrl() || !process.env.SUPABASE_ANON_KEY) return json(res, 200, []);
    const result = await fetch(`${baseUrl()}/rest/v1/studio_photos?select=id,storage_path,photo_url,alt_text,category,created_at&order=created_at.desc`, { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY}` } });
    if (!result.ok) return json(res, 200, []);
    return json(res, 200, await result.json());
  }

  if (req.method === "POST") {
    if (!await ownerRequest(req, res)) return;
    const { data, type, alt_text = "Thread & Crown handmade work", category } = req.body || {};
    const mime = String(type || "").toLowerCase();
    if (!["crochet", "braids"].includes(category)) return json(res, 400, { error: "Choose Crochet or Braids for this photo." });
    const bytes = typeof data === "string" ? Buffer.from(data, "base64") : Buffer.alloc(0);
    if (!new Set(["image/jpeg", "image/png", "image/webp"]).has(mime) || !bytes.length || bytes.length > 3 * 1024 * 1024) {
      return json(res, 400, { error: "Upload a JPG, PNG or WebP image up to 3 MB after compression." });
    }
    const ext = mime === "image/jpeg" ? "jpg" : mime.split("/")[1];
    const path = `${randomUUID()}.${ext}`;
    const headers = { apikey: serviceKey(), Authorization: `Bearer ${serviceKey()}` };
    const upload = await fetch(`${baseUrl()}/storage/v1/object/studio-photos/${path}`, { method: "POST", headers: { ...headers, "Content-Type": mime, "x-upsert": "false" }, body: bytes });
    if (!upload.ok) return json(res, 502, { error: "Could not save the photo. Check that the studio-photos bucket exists." });
    const photoUrl = `${baseUrl()}/storage/v1/object/public/studio-photos/${path}`;
    const metadata = await fetch(`${baseUrl()}/rest/v1/studio_photos`, { method: "POST", headers: { ...headers, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ storage_path: path, photo_url: photoUrl, alt_text: String(alt_text).slice(0, 120), category }) });
    if (!metadata.ok) {
      await fetch(`${baseUrl()}/storage/v1/object/studio-photos/${path}`, { method: "DELETE", headers });
      return json(res, 502, { error: "The photo could not be added to the gallery." });
    }
    const rows = await metadata.json();
    return json(res, 201, rows[0]);
  }

  if (req.method === "DELETE") {
    if (!await ownerRequest(req, res)) return;
    const { id } = req.body || {};
    if (!/^[0-9a-f-]{36}$/i.test(id || "")) return json(res, 400, { error: "That photo could not be found." });
    const headers = { apikey: serviceKey(), Authorization: `Bearer ${serviceKey()}` };
    const lookup = await fetch(`${baseUrl()}/rest/v1/studio_photos?id=eq.${id}&select=storage_path`, { headers });
    if (!lookup.ok) return json(res, 502, { error: "Could not find that gallery photo." });
    const rows = await lookup.json();
    if (!rows.length) return json(res, 404, { error: "That photo is no longer in the gallery." });
    await fetch(`${baseUrl()}/storage/v1/object/studio-photos/${encodeURIComponent(rows[0].storage_path)}`, { method: "DELETE", headers });
    const removed = await fetch(`${baseUrl()}/rest/v1/studio_photos?id=eq.${id}`, { method: "DELETE", headers });
    if (!removed.ok) return json(res, 502, { error: "Could not remove that gallery photo." });
    return json(res, 200, { ok: true });
  }

  res.setHeader("Allow", "GET, POST, DELETE");
  return json(res, 405, { error: "Method not allowed." });
}
