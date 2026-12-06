import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Reveal, SectionHead, Button } from "@/components/ui";
import { TEAM } from "@/lib/data/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Meet the team behind VeloraClouds and how we approach hosting.", alternates: { canonical: "/about/" } };

const VALUES = [
  ["Say what it is", "We are a reseller and we say so. No hidden checkout, no inflated claims."],
  ["Right-sized hardware", "Current AMD and Intel processors with NVMe storage, matched to the job."],
  ["Humans on call", "Support is a conversation on Discord, not a ticket queue you wait in."],
  ["Protect the network", "DDoS mitigation is part of the product, and bad actors go on the blacklist."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={<>A small team that <em>likes</em> servers.</>} lede="VeloraClouds started with game servers and grew into VPS, RDP, dedicated, web and bot hosting for people who want fast hardware and a quick answer." />
      <section className="band wrap">
        <Reveal><SectionHead n="01" eyebrow="How we work" title={<>Four <em>habits.</em></>} /></Reveal>
        <ol className="mt-14 grid sm:grid-cols-2">
          {VALUES.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 70} className="border-t border-line py-8 sm:pr-12 [&:nth-child(2)]:border-fg sm:[&:nth-child(-n+2)]:border-t-fg">
              <span className="mono text-[0.75rem] text-accent">0{i + 1}</span>
              <h3 className="display mt-3 text-[2.25rem]">{t}</h3>
              <p className="mt-2 max-w-sm text-[0.9375rem] text-dim">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="hair-t band surface">
        <div className="wrap">
          <Reveal><SectionHead n="02" eyebrow="The team" title={<>People behind the <em>racks.</em></>} /></Reveal>
          <ul className="mt-14 border-t border-fg">
            {TEAM.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 60} className="grid items-center gap-4 border-b border-line py-6 sm:grid-cols-12">
                <span className="flex items-center gap-4 sm:col-span-4">
                  <Image src={m.avatar} alt="" width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover grayscale" />
                  <span className="display text-[2rem]">{m.name}</span>
                </span>
                <span className="text-[0.9375rem] sm:col-span-3">{m.role}<span className="block text-dim">{m.focus}</span></span>
                <span className="flex flex-wrap gap-2 sm:col-span-5 sm:justify-end">{m.skills.map((s) => <span key={s} className="tag">{s}</span>)}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12"><Button href={SITE.discord} arrow="up" variant="accent">Meet us on Discord</Button></div>
        </div>
      </section>
    </>
  );
}
