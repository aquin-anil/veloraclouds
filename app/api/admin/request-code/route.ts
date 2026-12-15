import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const { email: raw } = await request.json();
    const email = String(raw || "").trim().toLowerCase();
    const allowed = (process.env.ADMIN_EMAIL || "aquinanil79@gmail.com").trim().toLowerCase();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anon) return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
    if (email !== allowed) return NextResponse.json({ error: "This email is not authorized." }, { status: 403 });
    const response = await fetch(`${url}/auth/v1/otp`, { method: "POST", headers: { "Content-Type": "application/json", apikey: anon }, body: JSON.stringify({ email, create_user: false }), cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "Could not send a code. Confirm the admin user exists and Supabase email OTP is enabled." }, { status: 400 });
    return NextResponse.json({ ok: true, message: "If the account is registered, a verification code has been sent." });
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}
