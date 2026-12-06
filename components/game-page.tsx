import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero, JsonLd } from "./page-hero";
import { GameHost } from "./game-host";
import { Reveal, SectionHead } from "./ui";
import { GAMES, SITE, inr } from "@/lib/site";

const COMMON = ["Instant setup", "Full control panel", "File manager and SFTP", "DDoS protection", "Automatic backups", "24/7 support"];

export function GamePage({ id, title, lede, features }: { id: "minecraft" | "hytale" | "palworld"; title: React.ReactNode; lede: string; features: string[] }) {
  const g = GAMES.find((x) => x.id === id)!;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: `${g.name} server hosting`, brand: { "@type": "Brand", name: "VeloraClouds" }, url: `${SITE.url}${g.href}`, offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: String(g.from) } }} />
      <PageHero
        dark
        eyebrow={`${g.name} hosting`}
        title={title}
        lede={lede}
        aside={
          <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden bg-bg3 lg:ml-auto lg:max-w-sm">
            <Image src={g.cover} alt={`${g.name} key art`} fill priority sizes="(min-width:1024px) 400px, 100vw" className="object-cover" />
            <span className="mono absolute bottom-0 left-0 bg-bg px-4 py-2 text-[0.75rem] text-fg">from {inr(g.from)} / mo</span>
          </div>
        }
      />
      <section className="band wrap">
        <Reveal><SectionHead n="01" eyebrow="Plans" title={<>Choose your <em>server.</em></>} lede="Pick a tier and a location. Prices are per month in Indian rupees." className="mb-14" /></Reveal>
        <GameHost game={id} />
      </section>
      <section className="hair-t band surface">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><SectionHead n="02" eyebrow="Included" title={<>On <em>every</em> plan.</>} className="lg:[&>div]:col-span-12" /></Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {[...features, ...COMMON].map((f) => (
              <li key={f} className="flex items-start gap-3 border-t border-line py-4 text-[0.9375rem]"><Check size={16} className="mt-1 shrink-0 text-accent" />{f}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
