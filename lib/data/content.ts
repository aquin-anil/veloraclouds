export type Faq = { group: "General" | "Game servers" | "VPS & RDP" | "Billing"; q: string; a: string };

export const FAQS: Faq[] = [
  { group: "Billing", q: "What payment methods do you accept?", a: "VeloraClouds is a reseller. Every purchase and payment instruction is handled through our Discord, and this website never collects payment details." },
  { group: "Billing", q: "Do you offer refunds?", a: "Refund eligibility and current terms are shared on Discord before you buy. Ask a team member first so you know exactly what applies to your plan." },
  { group: "General", q: "Where are your data centers?", a: "India (Noida), Singapore, Malaysia, the UAE (Dubai), Qatar, Germany and the United States. Which products run in which location is listed on the infrastructure page." },
  { group: "General", q: "How do I contact support?", a: "Open a ticket on Discord for the fastest answer, or email info@veloraclouds.vercel.app for anything that isn't urgent." },
  { group: "Game servers", q: "Which games do you support?", a: "Minecraft (Java and Bedrock), Hytale and Palworld today. Rust, ARK, Terraria, Valheim and GTA V are planned." },
  { group: "Game servers", q: "How quickly is a game server deployed?", a: "Servers are provisioned right after your order is confirmed, usually within minutes. You manage everything from the game panel." },
  { group: "Game servers", q: "Can I install mods and plugins?", a: "Yes. The panel includes a mod installer, a plugin installer, a version changer and a config editor, plus SFTP for anything custom." },
  { group: "VPS & RDP", q: "Do I get root or administrator access?", a: "Yes. Every VPS gives you root on Linux or administrator on Windows, and every RDP plan ships with the Administrator account." },
  { group: "VPS & RDP", q: "Which operating systems can I run?", a: "Ubuntu, Debian, CentOS, Fedora, Alpine, Arch, Rocky Linux, openSUSE, RHEL and Windows. You can reinstall from the panel." },
  { group: "VPS & RDP", q: "Is DDoS protection included?", a: "Network-level DDoS mitigation is included on game servers, VPS, RDP and dedicated servers at no extra cost." },
];

export const HOME_FAQ = [FAQS[0], FAQS[5], FAQS[7], FAQS[9]];

export const WEB_PLANS = [
  { name: "Single", price: 250, sites: "1", disk: "10 GB SSD", mail: "1 per site", popular: false },
  { name: "Premium", price: 500, sites: "3", disk: "20 GB SSD", mail: "2 per site", popular: true },
  { name: "Business", price: 750, sites: "50", disk: "50 GB SSD", mail: "5 per site", popular: false },
] as const;

export const WEB_FEATURES = ["cPanel access", "Unlimited subdomains", "One-click WordPress", "Unlimited bandwidth", "Free SSL certificate", "Daily backups", "24/7 support"];

export const BOT_PLANS = [
  { name: "Starter", price: 65, ram: 0.5, ramLabel: "512 MiB", cpu: 0.5, disk: "1 GB", dbs: 2, runtimes: ["Node.js"], support: "24/7 support" },
  { name: "Pro", price: 125, ram: 2, ramLabel: "2 GB", cpu: 1, disk: "2 GB", dbs: 5, runtimes: ["Python"], support: "24/7 support" },
  { name: "Elite", price: 190, ram: 4, ramLabel: "4 GB", cpu: 1.5, disk: "4 GB", dbs: 10, runtimes: ["Node.js", "Python"], support: "Priority support" },
] as const;

export const TEAM = [
  { name: "LegendXD", role: "CEO and founder", focus: "Security and technology strategy", avatar: "/images/icons/legendxd.png", skills: ["DDoS mitigation", "Zero-trust", "Pen testing"] },
  { name: "Shaurya", role: "CEO and founder", focus: "Partnerships and growth", avatar: "/images/icons/shaurya.webp", skills: ["Node.js", "Rust", "API design"] },
  { name: "AshadJutt", role: "CEO and founder", focus: "Cloud architecture", avatar: "/images/icons/ashad.png", skills: ["Strategy", "Cloud architecture", "Leadership"] },
  { name: "Nox", role: "CEO", focus: "Operations", avatar: "/images/icons/nox.webp", skills: ["Operations", "Business strategy"] },
] as const;

export const BLACKLIST = {
  companies: [{ name: "Creeper Castle", status: "Blacklisted" }],
  asns: [{ name: "ASN 152565", status: "Blacklisted" }],
};

export const OS_LIST = [
  { name: "Ubuntu", icon: "/images/icons/os/ubuntu.svg" },
  { name: "Debian", icon: "/images/icons/os/debian.svg" },
  { name: "CentOS", icon: "/images/icons/centos.webp" },
  { name: "Fedora", icon: "/images/icons/os/fedora.svg" },
  { name: "Windows", icon: "/images/icons/windows.png" },
  { name: "Alpine", icon: "/images/icons/os/alpine.svg" },
  { name: "Arch", icon: "/images/icons/os/arch.svg" },
  { name: "Rocky", icon: "/images/icons/os/rocky.svg" },
  { name: "openSUSE", icon: "/images/icons/os/opensuse.svg" },
  { name: "RHEL", icon: "/images/icons/os/rhel.svg" },
];

export const PANEL_TOUR = [
  { id: "console", label: "Console", img: "/images/panel/console.webp", text: "Live terminal with history, so you can run commands and read logs without SSH." },
  { id: "mods", label: "Mods", img: "/images/panel/mods.webp", text: "Install and update mods from inside the panel." },
  { id: "plugins", label: "Plugins", img: "/images/panel/plugins.webp", text: "Browse and install plugins in a click." },
  { id: "config", label: "Properties", img: "/images/panel/config.webp", text: "Edit server properties through a form instead of a text file." },
  { id: "version", label: "Versions", img: "/images/panel/version.webp", text: "Switch the game version when a new release lands." },
  { id: "votifier", label: "Votifier", img: "/images/panel/votifier.webp", text: "Send a test vote to confirm your listing integration works." },
] as const;

export type LegalSection = { id: string; title: string; body: string[] };
export type LegalDoc = { id: "privacy" | "terms" | "aup"; hash: string; label: string; badge: string; title: string; subtitle: string; updated: string; sections: LegalSection[] };

export const LEGAL: LegalDoc[] = [
  {
    id: "privacy", hash: "privacy-policy", label: "Privacy policy", badge: "Data protection", title: "Privacy policy",
    subtitle: "What we collect, why we collect it and how you can control it.", updated: "December 2026",
    sections: [
      { id: "scope", title: "Scope", body: ["This policy covers the VeloraClouds website. Orders, payments and account provisioning take place on Discord and on the client area of our provider, which have their own policies."] },
      { id: "collect", title: "What we collect", body: ["The website itself does not ask for payment details or passwords. If you use the contact form we receive the name, email address and message you submit, using your own email app.", "Optional analytics, when you accept them, record page views and basic device information in aggregate."] },
      { id: "use", title: "How we use it", body: ["We use contact details only to reply to your enquiry. Analytics help us understand which pages are useful and where the site is slow."] },
      { id: "storage", title: "Cookies and local storage", body: ["We store your cookie choice in your browser. Essential storage is required for the site to work. You can clear it at any time in your browser settings."] },
      { id: "sharing", title: "Sharing", body: ["We do not sell personal data. We share information only with service providers that run the site, or when the law requires it."] },
      { id: "rights", title: "Your rights", body: ["You can ask what we hold about you, ask us to correct or delete it, and withdraw consent for analytics. Contact us on Discord or at info@veloraclouds.vercel.app."] },
    ],
  },
  {
    id: "terms", hash: "terms-of-service", label: "Terms of service", badge: "Legal agreement", title: "Terms of service",
    subtitle: "The rules for buying and using services resold by VeloraClouds.", updated: "December 2026",
    sections: [
      { id: "reseller", title: "Who you are buying from", body: ["VeloraClouds resells hosting services. Orders are confirmed and paid for through our Discord, and the service is delivered on infrastructure operated by us or our upstream providers."] },
      { id: "orders", title: "Orders and billing", body: ["A service starts after payment is confirmed. Prices are shown in Indian rupees per month and may change for new orders. We will tell you before any change applies to a running service."] },
      { id: "refunds", title: "Refunds", body: ["Refund eligibility depends on the product and on how the service was used. Ask on Discord before you buy so the terms that apply to you are clear."] },
      { id: "availability", title: "Availability", body: ["We target high availability but do not guarantee uninterrupted service. Maintenance, upstream outages and attacks can cause downtime."] },
      { id: "suspension", title: "Suspension and termination", body: ["We may suspend or end a service that breaks the acceptable use policy, puts other customers at risk or is unpaid. Providers on the blacklist registry are not allowed on the network."] },
      { id: "liability", title: "Liability", body: ["To the extent the law allows, our liability is limited to the amount you paid for the affected service in the month the issue occurred. You are responsible for your own backups."] },
    ],
  },
  {
    id: "aup", hash: "acceptable-use-policy", label: "Acceptable use policy", badge: "Usage guidelines", title: "Acceptable use policy",
    subtitle: "What is and is not allowed on our network.", updated: "December 2026",
    sections: [
      { id: "prohibited", title: "Not allowed", body: ["Malware, phishing, spam or scams. Attacking or scanning systems you do not own. Hosting content that is illegal where the server is located. Running open proxies, VPN exit nodes for abuse or crypto mining on shared plans."] },
      { id: "resources", title: "Resource fair use", body: ["Use what your plan includes. Workloads that harm other customers on the same node may be limited or moved."] },
      { id: "content", title: "Content", body: ["You are responsible for what you host and for holding the licences it needs, including game server software and mods."] },
      { id: "reporting", title: "Reporting abuse", body: ["Report abuse on Discord or by email. We investigate every report and act on confirmed violations."] },
      { id: "enforcement", title: "Enforcement", body: ["Depending on severity we warn, suspend or terminate, and we may add an organisation or ASN to the blacklist registry."] },
    ],
  },
];
