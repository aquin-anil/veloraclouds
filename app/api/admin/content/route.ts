import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
export const runtime = "nodejs";
const defaults = {
  general: { siteName: "VeloraClouds", tagline: "Hosting built for what you run.", websiteUrl: "https://veloraclouds.vercel.app", contactEmail: "info@veloraclouds.vercel.app", discordUrl: "https://discord.gg/HuFP5PXd9", clientUrl: "https://client.veloraclouds.vercel.app", gamePanelUrl: "https://panel.veloraclouds.vercel.app", statusUrl: "https://status.veloraclouds.vercel.app" },
  homepage: { announcement: "", heroTitle: "Hosting without the headache.", heroDescription: "Game servers, VPS and cloud hosting.", primaryButtonText: "Explore plans", primaryButtonUrl: "/pricing/", secondaryButtonText: "Join Discord", secondaryButtonUrl: "https://discord.gg/HuFP5PXd9" },
  navigation: { headerLinks: [], footerColumns: [] }, products: { services: [], games: [], upcomingGames: [] },
  pricing: { gamePlans: [], vpsPlans: [], rdpPlans: [], dedicatedPlans: [], webPlans: [], botPlans: [] },
  pages: { about: {}, contact: {}, infrastructure: {}, legal: {} }, locations: [], faqs: [], team: [],
  seo: { title: "VeloraClouds | Game server, VPS and cloud hosting", description: "", keywords: [] },
  appearance: { accentColor: "#a78bfa", backgroundColor: "#0b0b12", font: "Geist", announcementEnabled: false }
};
async function credentials() {
  if (!await getAdminSession()) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}
export async function GET() {
  const c = await credentials();
  if (!c) return NextResponse.json({ error: "Unauthorized or database not configured." }, { status: 401 });
  const r = await fetch(`${c.url}/rest/v1/site_content?id=eq.main&select=content,updated_at`, { headers: { apikey: c.key, Authorization: `Bearer ${c.key}` }, cache: "no-store" });
  if (!r.ok) return NextResponse.json({ error: "Could not load content. Run supabase/schema.sql." }, { status: 500 });
  const rows = await r.json();
  return NextResponse.json({ content: { ...defaults, ...(rows[0]?.content ?? {}) }, updatedAt: rows[0]?.updated_at ?? null });
}
export async function PUT(request: Request) {
  const c = await credentials();
  if (!c) return NextResponse.json({ error: "Unauthorized or database not configured." }, { status: 401 });
  try {
    const { content } = await request.json();
    if (!content || typeof content !== "object" || Array.isArray(content)) return NextResponse.json({ error: "Content must be a JSON object." }, { status: 400 });
    if (JSON.stringify(content).length > 500000) return NextResponse.json({ error: "Content exceeds 500 KB." }, { status: 413 });
    const r = await fetch(`${c.url}/rest/v1/site_content?on_conflict=id`, { method: "POST", headers: { apikey: c.key, Authorization: `Bearer ${c.key}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=representation" }, body: JSON.stringify({ id: "main", content, updated_at: new Date().toISOString() }), cache: "no-store" });
    if (!r.ok) return NextResponse.json({ error: "Save failed. Check the database table and environment variables." }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Invalid JSON content." }, { status: 400 }); }
}
