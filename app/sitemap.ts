import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const ROUTES = ["", "games", "minecraft", "hytale", "palworld", "vps", "rdp-hosting", "dedicated-servers", "website-hosting", "discord-bot-hosting", "pricing", "support", "knowledge", "faq", "contact", "about", "infrastructure", "legal", "blacklist"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: `${SITE.url}/${r ? r + "/" : ""}`, changeFrequency: "weekly", priority: r === "" ? 1 : 0.7 }));
}
