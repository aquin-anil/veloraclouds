/** Single source of truth for links, navigation and shared formatters. */

export const SITE = {
  name: "VeloraClouds",
  url: "https://veloraclouds.vercel.app",
  email: "info@veloraclouds.vercel.app",
  discord: "https://discord.gg/HuFP5PXd9",
  trustpilot: "https://www.trustpilot.com/review/veloraclouds.vercel.app",
  client: "https://client.veloraclouds.vercel.app",
  panel: "https://panel.veloraclouds.vercel.app",
  status: "https://status.veloraclouds.vercel.app",
} as const;

export type ServiceId = "games" | "vps" | "rdp" | "dedicated" | "web" | "bots";

export type Service = {
  id: ServiceId;
  name: string;
  short: string;
  href: string;
  blurb: string;
  /** Lowest monthly price in INR, or null when priced on request. */
  from: number | null;
};

export const SERVICES: Service[] = [
  { id: "games", name: "Game servers", short: "Games", href: "/games/", blurb: "Minecraft, Hytale and Palworld with a full control panel.", from: 25 },
  { id: "vps", name: "VPS", short: "VPS", href: "/vps/", blurb: "Linux or Windows with root access, Intel or AMD EPYC.", from: 315 },
  { id: "rdp", name: "Windows RDP", short: "RDP", href: "/rdp-hosting/", blurb: "A full Windows desktop that stays on when your PC is off.", from: 625 },
  { id: "dedicated", name: "Dedicated servers", short: "Dedicated", href: "/dedicated-servers/", blurb: "Whole machines with IPMI and KVM, built to a spec.", from: 1875 },
  { id: "web", name: "Web hosting", short: "Web", href: "/website-hosting/", blurb: "cPanel, free SSL and one-click WordPress.", from: 250 },
  { id: "bots", name: "Discord bots", short: "Bots", href: "/discord-bot-hosting/", blurb: "Keep a Node.js or Python bot online around the clock.", from: 65 },
];

export const GAMES = [
  { id: "minecraft", name: "Minecraft", href: "/minecraft/", cover: "/images/covers/minecraft.webp", icon: "/images/icons/mc.webp", from: 25, tagline: "Java and Bedrock, plugins and mods." },
  { id: "hytale", name: "Hytale", href: "/hytale/", cover: "/images/covers/hytale.webp", icon: "/images/icons/hytale.webp", from: 210, tagline: "Servers ready for adventure and minigames." },
  { id: "palworld", name: "Palworld", href: "/palworld/", cover: "/images/covers/palworld.webp", icon: "/images/icons/palworld.webp", from: 360, tagline: "Dedicated resources for large bases." },
] as const;

export const SOON_GAMES = [
  { name: "Rust", cover: "/images/covers/rust.webp" },
  { name: "ARK: Survival Evolved", cover: "/images/covers/ark-se.webp" },
  { name: "Terraria", cover: "/images/covers/terraria.webp" },
  { name: "Valheim", cover: "/images/covers/valheim.webp" },
  { name: "GTA V", cover: "/images/covers/gtav.webp" },
] as const;

export type NavLink = { label: string; href: string; external?: boolean; note?: string };

export const RESOURCES: NavLink[] = [
  { label: "Knowledge base", href: "/knowledge/", note: "Guides for every product" },
  { label: "FAQ", href: "/faq/", note: "Short answers" },
  { label: "Infrastructure", href: "/infrastructure/", note: "Hardware and regions" },
  { label: "Support center", href: "/support/", note: "Talk to a person" },
  { label: "Legal policies", href: "/legal/", note: "Terms, privacy, AUP" },
];

export const PANELS: NavLink[] = [
  { label: "Game panel", href: SITE.panel, external: true, note: "Start, stop and configure" },
  { label: "Client area", href: SITE.client, external: true, note: "Billing and services" },
  { label: "Service status", href: SITE.status, external: true, note: "Live uptime" },
];

export const FOOTER_COLS: { title: string; links: NavLink[] }[] = [
  { title: "Products", links: SERVICES.map((s) => ({ label: s.name, href: s.href })) },
  { title: "Games", links: [...GAMES.map((g) => ({ label: g.name, href: g.href })), { label: "All games", href: "/games/" }] },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Contact", href: "/contact/" },
      { label: "Blacklist registry", href: "/blacklist/" },
      { label: "Infrastructure", href: "/infrastructure/" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support center", href: "/support/" },
      { label: "Knowledge base", href: "/knowledge/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Legal policies", href: "/legal/" },
      { label: "Service status", href: SITE.status, external: true },
    ],
  },
];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const REGIONS = [
  { code: "IN", name: "India", city: "Noida", flag: "/images/icons/india.png", zone: "South Asia", ping: "~35 ms", services: ["games", "vps", "rdp", "dedicated"] },
  { code: "SG", name: "Singapore", city: "Singapore", flag: "/images/icons/singapore.webp", zone: "Southeast Asia", ping: "~15 ms", services: ["games", "vps", "rdp", "dedicated"] },
  { code: "MY", name: "Malaysia", city: "Kuala Lumpur", flag: "/images/icons/malaysia.webp", zone: "Southeast Asia", ping: "", services: [] },
  { code: "AE", name: "United Arab Emirates", city: "Dubai", flag: "/images/icons/dubai.png", zone: "Middle East", ping: "~5 ms", services: ["games", "dedicated"] },
  { code: "QA", name: "Qatar", city: "Doha", flag: "/images/icons/qatar.png", zone: "Middle East", ping: "", services: [] },
  { code: "DE", name: "Germany", city: "Frankfurt", flag: "/images/icons/germany.png", zone: "Europe", ping: "~120 ms", services: ["vps", "rdp", "dedicated"] },
  { code: "US", name: "United States", city: "", flag: "/images/icons/usa.png", zone: "North America", ping: "", services: [] },
] as const;
