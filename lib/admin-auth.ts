import { cookies } from "next/headers";
const COOKIE = "velora_admin_session";
export async function getAdminSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const allowed = (process.env.ADMIN_EMAIL || "aquinanil79@gmail.com").trim().toLowerCase();
  if (!token || !url || !anon) return null;
  const response = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!response.ok) return null;
  const user = await response.json();
  return String(user.email || "").toLowerCase() === allowed ? { email: allowed } : null;
}
export const ADMIN_COOKIE = COOKIE;
