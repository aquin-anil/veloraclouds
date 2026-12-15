import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/admin-auth";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const { email: rawEmail, code: rawCode } = await request.json();
    const email = String(rawEmail || "").trim().toLowerCase(), code = String(rawCode || "").trim();
    const allowed = (process.env.ADMIN_EMAIL || "aquinanil79@gmail.com").trim().toLowerCase();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anon) return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
    if (email !== allowed || !/^\d{6}$/.test(code)) return NextResponse.json({ error: "Invalid email or verification code." }, { status: 400 });
    const response = await fetch(`${url}/auth/v1/verify`, { method: "POST", headers: { "Content-Type": "application/json", apikey: anon }, body: JSON.stringify({ email, token: code, type: "email" }), cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "The code is invalid or expired. Request a new one." }, { status: 401 });
    const session = await response.json();
    if (!session.access_token || String(session.user?.email || "").toLowerCase() !== allowed) return NextResponse.json({ error: "This account is not authorized." }, { status: 403 });
    const result = NextResponse.json({ ok: true });
    result.cookies.set(ADMIN_COOKIE, session.access_token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: Math.min(Number(session.expires_in) || 3600, 3600) });
    return result;
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}
