import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { OrderButton } from "@/components/order";
import { Reveal, SectionHead, Meter } from "@/components/ui";
import { BOT_PLANS } from "@/lib/data/content";
import { inr } from "@/lib/site";

export const metadata: Metadata = {
  title: "Discord bot hosting",
  description: "Keep your Discord bot online 24/7 with Node.js and Python on AMD Ryzen and NVMe storage. From ₹65 a month.",
  alternates: { canonical: "/discord-bot-hosting/" },
};

function Terminal() {
  const lines: [string, string][] = [
    ["$", "node index.js"],
    ["", "✔ Logged in as Velora#0001"],
    ["", "✔ Loaded 24 slash commands"],
    ["", "✔ Connected to 312 guilds"],
    ["", "uptime 41d 06h 12m"],
  ];
  return (
    <div data-theme="dark" className="border border-fg bg-bg shadow-[10px_10px_0_0_var(--accent)]">
      <div className="mono flex items-center justify-between border-b border-line px-4 py-2.5 text-[0.6875rem] text-dim">
        <span>bot / console</span><span className="flex items-center gap-2"><span className="led" />running</span>
      </div>
      <pre className="mono overflow-x-auto p-5 text-[0.8125rem] leading-7">
        {lines.map(([p, t], i) => (
          <span key={i} className="block"><span className="text-accent">{p || " "}</span> <span className={p ? "" : "text-dim"}>{t}</span></span>
        ))}
        <span className="block"><span className="text-accent">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg" /></span>
      </pre>
    </div>
  );
}

export default function BotsPage() {
  return (
    <>
      <PageHero
        eyebrow="Discord bot hosting"
        title={<>Your bot, <em>always</em> online.</>}
        lede="A bot only works while its code is running. Host it on AMD Ryzen hardware with NVMe storage and it stays connected when your PC is off."
        aside={<Terminal />}
      />
      <section className="band wrap">
        <Reveal><SectionHead n="01" eyebrow="Plans" title={<>Three sizes, <em>no surprises.</em></>} lede="Every plan includes instant setup, 24/7 uptime, free SSL, DDoS protection and unmetered bandwidth." className="mb-14" /></Reveal>
        <div className="border-t border-fg">
          {BOT_PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <h3 className="display text-[2.5rem]">{p.name}</h3>
                <p className="mt-1 flex gap-2">{p.runtimes.map((r) => <span key={r} className="tag">{r}</span>)}</p>
              </div>
              <dl className="mono grid grid-cols-2 gap-x-8 gap-y-4 text-[0.8125rem] md:col-span-6 md:grid-cols-4">
                <div><dt className="text-faint">RAM</dt><dd className="mt-1 text-[1rem]">{p.ramLabel}</dd><Meter value={p.ram} max={4} className="mt-2" /></div>
                <div><dt className="text-faint">CPU</dt><dd className="mt-1 text-[1rem]">{p.cpu} vCore</dd><Meter value={p.cpu} max={1.5} className="mt-2" /></div>
                <div><dt className="text-faint">Disk</dt><dd className="mt-1 text-[1rem]">{p.disk}</dd></div>
                <div><dt className="text-faint">MySQL</dt><dd className="mt-1 text-[1rem]">{p.dbs} databases</dd></div>
              </dl>
              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <p className="display text-[2.5rem] num">{inr(p.price)}<span className="mono text-[0.75rem] text-dim">/mo</span></p>
                <OrderButton variant="accent" item={{ product: "Discord bot hosting", plan: p.name, price: `${inr(p.price)}/mo`, specs: [`${p.ramLabel} RAM`, `${p.cpu} vCore`, `${p.disk} disk`, `${p.dbs} MySQL databases`] }} />
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-xl text-[0.9375rem] text-dim">Run discord.js, discord.py or any popular library. Upload your files, set a start command and you are live. Need root later? <a href="/vps/" className="linkx">Move to a VPS.</a></p>
      </section>
    </>
  );
}
