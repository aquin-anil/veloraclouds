import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Glyph } from "@/components/icons";
import { Reveal } from "@/components/ui";
import { SERVICES, SITE, inr } from "@/lib/site";

export const metadata: Metadata = { title: "Pricing", description: "Starting prices for every VeloraClouds product: game servers from ₹25, bots from ₹65, web from ₹250, VPS from ₹315, RDP from ₹625 and dedicated servers from ₹1,875 a month.", alternates: { canonical: "/pricing/" } };

const INCLUDES: Record<string, string> = {
  games: "Control panel, mods, backups, DDoS protection",
  vps: "Root access, NVMe, Intel or AMD, 10 operating systems",
  rdp: "Windows Server, Administrator access, NVMe",
  dedicated: "Bare metal, IPMI and KVM, custom hardware",
  web: "cPanel, free SSL, daily backups, WordPress",
  bots: "Node.js or Python, MySQL, 24/7 uptime",
};

export default function PricingPage() {
  const rows = [...SERVICES].sort((a, b) => (a.from ?? 1e9) - (b.from ?? 1e9));
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>What it costs, <em>plainly.</em></>} lede="Starting prices per month in Indian rupees. Open any product for the full plan list, then order on Discord." />
      <section className="band-tight wrap pb-24">
        <ul className="border-t border-fg">
          {rows.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 50}>
              <Link href={s.href} className="group grid items-center gap-4 border-b border-line py-7 transition-colors hover:bg-bg2 sm:grid-cols-12 sm:px-4">
                <span className="flex items-center gap-4 sm:col-span-4"><Glyph id={s.id} size={28} className="text-accent" /><span className="text-[1.25rem] font-medium">{s.name}</span></span>
                <span className="text-[0.9375rem] text-dim sm:col-span-5">{INCLUDES[s.id]}</span>
                <span className="flex items-baseline justify-between sm:col-span-3 sm:justify-end sm:gap-4">
                  <span className="display text-[2.5rem] num">{inr(s.from!)}<span className="mono text-[0.75rem] text-dim"> /mo</span></span>
                  <ArrowUpRight size={18} className="text-faint transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-[0.875rem] text-faint">Dedicated servers start at the price shown and are quoted per build. Payments are completed on <a className="linkx" href={SITE.discord} target="_blank" rel="noopener noreferrer">Discord</a>; this site never takes payment.</p>
      </section>
    </>
  );
}
