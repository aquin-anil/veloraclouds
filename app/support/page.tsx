import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Support", description: "Reach the VeloraClouds team on Discord, by email or through the knowledge base.", alternates: { canonical: "/support/" } };

const CHANNELS = [
  { t: "Discord ticket", d: "Fastest route. Open a ticket and a team member replies, any hour.", a: "Open a ticket", href: SITE.discord, ext: true, tag: "Fastest" },
  { t: "Email", d: "For billing paperwork and anything that is not urgent.", a: SITE.email, href: `mailto:${SITE.email}`, ext: true, tag: "Slower" },
  { t: "Knowledge base", d: "Forty short guides covering every product.", a: "Browse guides", href: "/knowledge/", tag: "Self-serve" },
  { t: "Service status", d: "Check whether an outage is known before you open a ticket.", a: "Open status page", href: SITE.status, ext: true, tag: "Live" },
];

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title={<>Talk to a <em>person.</em></>} lede="We reply on Discord around the clock. Have your service name and a short description ready and we will move quickly." />
      <section className="band-tight wrap pb-24">
        <ul className="border-t border-fg">
          {CHANNELS.map((c, i) => {
            const inner = (
              <>
                <span className="mono text-[0.75rem] text-faint sm:col-span-1">0{i + 1}</span>
                <span className="display text-[2.25rem] sm:col-span-4">{c.t}</span>
                <span className="text-[0.9375rem] text-dim sm:col-span-4">{c.d}</span>
                <span className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end"><span className="tag">{c.tag}</span><span className="flex items-center gap-1 text-[0.9375rem]">{c.a}<ArrowUpRight size={16} /></span></span>
              </>
            );
            const cls = "group grid items-center gap-3 border-b border-line py-7 transition-colors hover:bg-bg2 sm:grid-cols-12 sm:px-4";
            return (
              <Reveal as="li" key={c.t} delay={i * 60}>
                {c.ext ? <a href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className={cls}>{inner}</a> : <Link href={c.href} className={cls}>{inner}</Link>}
              </Reveal>
            );
          })}
        </ul>
      </section>
    </>
  );
}
