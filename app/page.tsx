import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Glyph } from "@/components/icons";
import { Reveal, SectionHead, Eyebrow, Button } from "@/components/ui";
import { PanelTour } from "@/components/panel-tour";
import { Accordion } from "@/components/accordion";
import { GAMES, REGIONS, SERVICES, SITE, inr } from "@/lib/site";
import { HOME_FAQ } from "@/lib/data/content";

const FACTS = ["AMD EPYC and Ryzen", "Intel Xeon", "NVMe storage", "DDoS mitigation", "Root and admin access", "Instant provisioning", "7 locations", "24/7 support"];

export default function Home() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="wrap grid gap-14 pb-20 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow flex items-center gap-3"><span className="led" /> Game · VPS · RDP · Dedicated · Web · Bots</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display mt-8 text-[clamp(3.25rem,7.4vw,7rem)]">
              Servers you can <em className="text-accent">stop</em> thinking about.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lede mt-8">
              Hosting on AMD EPYC and Intel Xeon hardware with NVMe storage and built-in DDoS mitigation, across seven countries. Pick a plan here, finish the order on Discord.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/pricing/" arrow>See all pricing</Button>
            <Button href={SITE.discord} variant="ghost" arrow="up">Order on Discord</Button>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mono mt-14 grid max-w-xl grid-cols-3 border-t border-fg pt-5 text-[0.75rem]">
              {[["7", "locations"], ["NVMe", "on every plan"], ["24/7", "support"]].map(([a, b]) => (
                <div key={a}>
                  <dt className="display text-[2.5rem] normal-case tracking-tight">{a}</dt>
                  <dd className="mt-1 uppercase tracking-[0.1em] text-dim">{b}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Rack: the product index, drawn as server units */}
        <div className="lg:col-span-5">
          <Reveal delay={120}>
            <div data-theme="dark" className="relative border border-fg bg-bg p-3 pb-4 shadow-[12px_12px_0_0_var(--accent)] sm:p-4">
              <div className="mono mb-3 flex items-center justify-between px-1 text-[0.6875rem] uppercase tracking-[0.12em] text-dim">
                <span>Rack 01 / products</span>
                <span className="flex items-center gap-2"><span className="led" /> online</span>
              </div>
              <ol className="space-y-[3px]">
                {SERVICES.map((s, i) => (
                  <li key={s.id}>
                    <Link href={s.href} className="unit group flex items-center gap-4 border border-line bg-bg2 px-4 py-4 hover:border-accent hover:bg-bg3 focus-visible:border-accent sm:px-5">
                      <span className="mono w-5 text-[0.6875rem] text-faint">0{i + 1}</span>
                      <Glyph id={s.id} size={26} className="shrink-0 text-accent" />
                      <span className="flex-1">
                        <span className="block text-[1.0625rem] font-medium leading-tight">{s.name}</span>
                        <span className="mono block text-[0.6875rem] text-dim">{s.from ? `from ${inr(s.from)} / mo` : "on request"}</span>
                      </span>
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        {[0, 1, 2].map((d) => <span key={d} className={`h-1.5 w-1.5 rounded-full ${d === 0 ? "bg-ok" : "bg-line"} group-hover:bg-accent`} />)}
                      </span>
                      <ArrowRight size={16} className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Ticker ───────── */}
      <div className="hair-t hair-b overflow-hidden py-4" aria-label="Highlights">
        <div className="marquee mono text-[0.75rem] uppercase tracking-[0.14em] text-dim" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {FACTS.map((f) => (
                <li key={f} className="flex items-center">
                  <span className="px-8">{f}</span>
                  <span className="text-accent">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <ul className="sr-only">{FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>

      {/* ───────── 01 Regions ───────── */}
      <section className="band wrap">
        <Reveal>
          <SectionHead n="01" eyebrow="Locations" title={<>Seven places to <em>land.</em></>} lede="Choose the location closest to your players, customers or broker. This is what runs where today." />
        </Reveal>
        <Reveal className="mt-14 overflow-x-auto">
          <table className="ledger min-w-[44rem]">
            <thead>
              <tr>
                <th>Location</th><th>Zone</th>
                {SERVICES.filter((s) => s.id !== "web" && s.id !== "bots").map((s) => <th key={s.id} className="text-center">{s.short}</th>)}
                <th className="r">Typical ping</th>
              </tr>
            </thead>
            <tbody>
              {REGIONS.map((r) => (
                <tr key={r.code}>
                  <td>
                    <span className="flex items-center gap-3">
                      <Image src={r.flag} alt="" width={26} height={18} className="h-[18px] w-[26px] object-cover" />
                      <span className="font-medium">{r.name}</span>
                      {r.city && <span className="text-dim">{r.city}</span>}
                    </span>
                  </td>
                  <td className="text-dim">{r.zone}</td>
                  {SERVICES.filter((s) => s.id !== "web" && s.id !== "bots").map((s) => (
                    <td key={s.id} className="text-center">
                      {(r.services as readonly string[]).includes(s.id) ? <Check size={16} className="mx-auto text-accent" aria-label="Available" /> : <span className="text-faint" aria-label="Not available">·</span>}
                    </td>
                  ))}
                  <td className="mono r text-dim">{r.ping || "n/a"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[0.8125rem] text-faint">Locations without ticks run infrastructure nodes. Ask on Discord if you need a service there.</p>
        </Reveal>
      </section>

      {/* ───────── 02 Games ───────── */}
      <section data-theme="dark" className="bg-bg text-fg">
        <div className="band wrap">
          <Reveal>
            <SectionHead n="02" eyebrow="Game servers" title={<>Three games. One <em>panel.</em></>} lede="Start, stop, install mods and edit configuration from the same control panel, whichever game you host." />
          </Reveal>
          <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
            {GAMES.map((g, i) => (
              <Reveal key={g.id} delay={i * 90} className={i === 0 ? "lg:col-span-5" : i === 1 ? "lg:col-span-4 lg:mt-24" : "lg:col-span-3 lg:mt-48"}>
                <Link href={g.href} className="group block">
                  <span className={`relative block overflow-hidden bg-bg3 ${i === 0 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                    <Image src={g.cover} alt={`${g.name} key art`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  </span>
                  <span className="mt-5 flex items-end justify-between gap-4 border-b border-line pb-4">
                    <span>
                      <span className="display block text-[2.5rem]">{g.name}</span>
                      <span className="text-[0.875rem] text-dim">{g.tagline}</span>
                    </span>
                    <span className="mono shrink-0 text-right text-[0.75rem] text-dim">from<br /><span className="text-[1rem] text-fg">{inr(g.from)}</span></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 03 Panel ───────── */}
      <section className="band wrap">
        <Reveal><SectionHead n="03" eyebrow="Game panel" title={<>The part you&rsquo;ll <em>actually</em> use.</>} lede="Everything you would otherwise do over SSH, in a browser tab." /></Reveal>
        <Reveal className="mt-14"><PanelTour /></Reveal>
      </section>

      {/* ───────── 04 Protection ───────── */}
      <section className="hair-t band surface">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow n="04">Network security</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.25rem,5vw,4.25rem)]">Attacks get filtered <em>before</em> they reach you.</h2>
            <p className="lede mt-6">Network-level DDoS mitigation is included on game servers, VPS, RDP and dedicated servers. You keep playing, hosting and trading while bad traffic is dropped upstream.</p>
            <ul className="mt-8 space-y-3 text-[0.9375rem]">
              {["Included at no extra cost", "Always on, no manual toggling", "Covers TCP and UDP game traffic"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Check size={16} className="text-accent" /> {t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <Mitigation />
          </Reveal>
        </div>
      </section>

      {/* ───────── 05 How ordering works ───────── */}
      <section className="band wrap">
        <Reveal><SectionHead n="05" eyebrow="How ordering works" title={<>Honest and <em>simple.</em></>} lede="We are a reseller, so the checkout lives where our team does." /></Reveal>
        <ol className="mt-16 grid gap-px bg-line sm:grid-cols-3">
          {[
            { t: "Pick a plan", d: "Browse the plan tables. Press Order and we prepare a summary of exactly what you chose." },
            { t: "Talk to us on Discord", d: "Open a ticket, paste the summary and a team member confirms the details and shares payment steps." },
            { t: "Deploy and manage", d: "Your service is provisioned in minutes. Manage it from the panel, and ask us for anything else." },
          ].map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 100} className="bg-bg p-8 sm:p-10">
              <span className="display text-[5rem] leading-none text-accent">{i + 1}</span>
              <h3 className="mt-6 text-[1.25rem] font-medium">{s.t}</h3>
              <p className="mt-2 text-[0.9375rem] text-dim">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10"><Button href={SITE.discord} variant="accent" arrow="up">Open the Discord</Button></div>
      </section>

      {/* ───────── 06 FAQ ───────── */}
      <section className="hair-t band wrap">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow n="06">Questions</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.5vw,3.75rem)]">Quick <em>answers.</em></h2>
            <Link href="/faq/" className="linkx mt-6 inline-flex items-center gap-1 text-[0.9375rem]">All questions <ArrowUpRight size={14} /></Link>
          </Reveal>
          <Reveal className="lg:col-span-8"><Accordion name="home-faq" items={HOME_FAQ} /></Reveal>
        </div>
      </section>
    </>
  );
}

/** Diagram: mixed traffic is filtered; only clean traffic reaches the origin. */
function Mitigation() {
  const clean = [48, 92, 136, 180];
  const bad = [30, 70, 114, 158, 202];
  return (
    <figure>
      <svg viewBox="0 0 640 260" role="img" aria-label="Diagram: attack traffic is dropped at the mitigation layer, clean traffic reaches your server" className="w-full">
        <g fill="none" strokeWidth="1.5">
          {bad.map((y, i) => (
            <g key={y}>
              <path d={`M20 ${y + 12} H 250`} stroke="var(--warn)" strokeDasharray="3 5" opacity={0.85} />
              <path d={`M250 ${y + 12} l 8 -6 m -8 6 l 8 6`} stroke="var(--warn)" opacity={i % 2 ? 0 : 0.9} />
            </g>
          ))}
          {clean.map((y) => (
            <path key={y} d={`M20 ${y + 24} H 250 C 290 ${y + 24}, 290 130, 330 130 H 560`} stroke="var(--accent)" strokeWidth="1.5" opacity={0.9} />
          ))}
        </g>
        <g>
          <rect x="250" y="14" width="80" height="232" fill="var(--bg)" stroke="var(--fg)" strokeWidth="1.5" />
          {[44, 88, 132, 176, 220].map((y) => <path key={y} d={`M262 ${y} H 318`} stroke="var(--line)" strokeWidth="1.5" />)}
          <text x="290" y="256" textAnchor="middle" className="mono" fontSize="10" fill="var(--dim)" letterSpacing="1.5">FILTER</text>
        </g>
        <g>
          <rect x="560" y="96" width="60" height="68" fill="var(--fg)" />
          <path d="M572 114h36M572 130h36M572 146h36" stroke="var(--bg)" strokeWidth="2" />
          <circle cx="580" cy="154" r="0" />
          <text x="590" y="184" textAnchor="middle" className="mono" fontSize="10" fill="var(--dim)" letterSpacing="1.5">YOU</text>
        </g>
        <text x="20" y="12" className="mono" fontSize="10" fill="var(--dim)" letterSpacing="1.5">INCOMING TRAFFIC</text>
      </svg>
      <figcaption className="mono mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.6875rem] uppercase tracking-[0.1em] text-dim">
        <span className="flex items-center gap-2"><span className="h-px w-6 border-t border-dashed border-warn" /> Attack traffic dropped</span>
        <span className="flex items-center gap-2"><span className="h-px w-6 bg-accent" /> Clean traffic delivered</span>
      </figcaption>
    </figure>
  );
}
