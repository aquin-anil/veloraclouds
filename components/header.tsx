"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Wordmark, Glyph } from "./icons";
import { GAMES, PANELS, RESOURCES, SERVICES, SITE, inr } from "@/lib/site";

type Menu = "products" | "games" | "resources" | "panels" | null;

const PLAIN = [
  { label: "Pricing", href: "/pricing/" },
  { label: "Support", href: "/support/" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<Menu>(null);
  const [mobile, setMobile] = useState(false);
  const [stuck, setStuck] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onDown = (e: MouseEvent) => { if (bar.current && !bar.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  const is = (prefix: string[]) => prefix.some((p) => path === p || path.startsWith(p));
  const trigger = (m: Exclude<Menu, null>, label: string, active: boolean) => (
    <button
      type="button"
      aria-expanded={open === m}
      aria-haspopup="true"
      onClick={() => setOpen(open === m ? null : m)}
      onMouseEnter={() => open && setOpen(m)}
      className={`group relative inline-flex h-10 items-center gap-1 px-3 text-[0.9375rem] font-medium transition-colors ${open === m || active ? "text-fg" : "text-dim hover:text-fg"}`}
    >
      {label}
      <ChevronDown size={14} strokeWidth={1.75} className={`transition-transform ${open === m ? "rotate-180" : ""}`} />
      <span className={`absolute inset-x-3 -bottom-px h-[2px] bg-fg transition-transform origin-left ${active || open === m ? "scale-x-100" : "scale-x-0"}`} />
    </button>
  );

  return (
    <>
      <div className="bg-fg text-bg">
        <p className="wrap mono flex h-9 items-center justify-between gap-4 text-[0.6875rem] uppercase tracking-[0.08em]">
          <span className="truncate"><span className="hidden sm:inline">Reseller site · orders and payments are handled on Discord only</span><span className="sm:hidden">Reseller · pay on Discord only</span></span>
          <a href={SITE.discord} target="_blank" rel="noopener noreferrer" className="hidden shrink-0 items-center gap-1 underline-offset-4 hover:underline sm:inline-flex">
            Join the Discord <ArrowUpRight size={12} />
          </a>
        </p>
      </div>

      <header ref={bar} className={`sticky top-0 z-50 border-b bg-bg transition-colors ${stuck || open ? "border-line" : "border-transparent"}`}>
        <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
          <Link href="/" aria-label="VeloraClouds home" className="shrink-0 text-fg"><Wordmark /></Link>

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {trigger("products", "Products", is(["/vps", "/rdp", "/dedicated", "/website", "/discord"]))}
            {trigger("games", "Games", is(["/games", "/minecraft", "/hytale", "/palworld"]))}
            {trigger("resources", "Resources", is(["/knowledge", "/faq", "/infrastructure", "/legal"]))}
            {PLAIN.map((l) => {
              const on = path.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className={`relative inline-flex h-10 items-center px-3 text-[0.9375rem] font-medium transition-colors ${on ? "text-fg" : "text-dim hover:text-fg"}`}>
                  {l.label}
                  <span className={`absolute inset-x-3 -bottom-px h-[2px] bg-fg transition-transform origin-left ${on ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <div className="relative">
              <button type="button" aria-expanded={open === "panels"} aria-haspopup="true" onClick={() => setOpen(open === "panels" ? null : "panels")} className="inline-flex h-10 items-center gap-1 px-3 text-[0.9375rem] font-medium text-dim transition-colors hover:text-fg">
                Panels <ChevronDown size={14} strokeWidth={1.75} className={`transition-transform ${open === "panels" ? "rotate-180" : ""}`} />
              </button>
              {open === "panels" && (
                <div className="absolute right-0 top-[calc(100%+0.75rem)] w-72 border border-line bg-bg p-2 shadow-[0_24px_60px_-24px_rgba(18,20,15,.35)]">
                  {PANELS.map((p) => (
                    <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3 px-3 py-3 transition-colors hover:bg-bg2">
                      <span>
                        <span className="block text-[0.9375rem] font-medium">{p.label}</span>
                        <span className="block text-[0.8125rem] text-dim">{p.note}</span>
                      </span>
                      <ArrowUpRight size={16} className="mt-1 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href={SITE.discord} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-accent">Order on Discord <ArrowUpRight size={14} className="arr" /></a>
          </div>

          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mega menus */}
        {(open === "products" || open === "games" || open === "resources") && (
          <div className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-[0_30px_60px_-40px_rgba(18,20,15,.4)]">
            <div className="wrap grid gap-10 py-10 lg:grid-cols-12">
              {open === "products" && (
                <>
                  <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:col-span-8">
                    {SERVICES.filter((s) => s.id !== "games").map((s) => (
                      <li key={s.id}>
                        <Link href={s.href} className="group flex items-start gap-4 border-t border-line py-4 transition-colors hover:border-fg">
                          <Glyph id={s.id} size={30} className="mt-0.5 shrink-0 text-fg" />
                          <span className="flex-1">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="text-[1.0625rem] font-medium">{s.name}</span>
                              <span className="mono text-[0.75rem] text-dim">{s.from ? `from ${inr(s.from)}` : "quote"}</span>
                            </span>
                            <span className="mt-1 block text-[0.875rem] text-dim">{s.blurb}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
                    <p className="eyebrow">Not sure what fits?</p>
                    <p className="display mt-4 text-[2rem]">Describe the project, we size the server.</p>
                    <Link href="/contact/" className="linkx mt-5 inline-block text-[0.9375rem]">Request a quote</Link>
                  </aside>
                </>
              )}
              {open === "games" && (
                <>
                  <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-9">
                    {GAMES.map((g) => (
                      <li key={g.id}>
                        <Link href={g.href} className="group block">
                          <span className="relative block aspect-[4/3] overflow-hidden bg-bg3">
                            <Image src={g.cover} alt="" fill sizes="280px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                          </span>
                          <span className="mt-3 flex items-baseline justify-between">
                            <span className="text-[1.0625rem] font-medium">{g.name}</span>
                            <span className="mono text-[0.75rem] text-dim">from {inr(g.from)}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <aside className="lg:col-span-3 lg:border-l lg:border-line lg:pl-10">
                    <p className="eyebrow">Coming</p>
                    <p className="mt-4 text-[0.9375rem] text-dim">Rust, ARK, Terraria, Valheim and GTA V are on the way.</p>
                    <Link href="/games/" className="linkx mt-5 inline-block text-[0.9375rem]">All games</Link>
                  </aside>
                </>
              )}
              {open === "resources" && (
                <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-5">
                  {RESOURCES.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="group block border-t border-line py-4 transition-colors hover:border-fg">
                        <span className="block text-[1.0625rem] font-medium">{r.label}</span>
                        <span className="mt-1 block text-[0.875rem] text-dim">{r.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile sheet */}
      {mobile && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-bg pt-[7.25rem] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <nav className="wrap pb-16" aria-label="Mobile">
            <MobileGroup title="Products" links={SERVICES.map((s) => ({ label: s.name, href: s.href, note: s.from ? `from ${inr(s.from)}` : "quote" }))} />
            <MobileGroup title="Games" links={GAMES.map((g) => ({ label: g.name, href: g.href, note: `from ${inr(g.from)}` }))} />
            <MobileGroup title="Resources" links={RESOURCES.map((r) => ({ label: r.label, href: r.href }))} />
            <ul className="mt-2 border-t border-line">
              {[...PLAIN, { label: "Contact", href: "/contact/" }, { label: "About", href: "/about/" }].map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link href={l.href} className="display flex items-center justify-between py-4 text-[2rem]">{l.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={SITE.discord} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-block">Order on Discord</a>
              {PANELS.map((p) => (
                <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-block">{p.label}</a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

function MobileGroup({ title, links }: { title: string; links: { label: string; href: string; note?: string }[] }) {
  return (
    <details className="group border-b border-line" open={title === "Products"}>
      <summary className="display flex cursor-pointer list-none items-center justify-between py-4 text-[2rem] [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown size={20} className="transition-transform group-open:rotate-180" />
      </summary>
      <ul className="pb-4">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex items-baseline justify-between border-t border-line py-3 text-[1.0625rem]">
              {l.label}
              {l.note && <span className="mono text-[0.75rem] text-dim">{l.note}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
