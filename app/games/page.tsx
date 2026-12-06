import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, SectionHead } from "@/components/ui";
import { GAMES, SOON_GAMES, inr } from "@/lib/site";

export const metadata: Metadata = { title: "Game server hosting", description: "Minecraft, Hytale and Palworld server hosting with a full control panel, instant setup and DDoS protection. Rust, ARK, Terraria, Valheim and GTA V coming soon.", alternates: { canonical: "/games/" } };

export default function GamesPage() {
  return (
    <>
      <PageHero dark eyebrow="Game servers" title={<>Pick a game. <em>Press start.</em></>} lede="Every server runs on the same control panel, with instant setup, DDoS protection and support that plays the games too." />
      <section className="wrap band-tight">
        <ul>
          {GAMES.map((g, i) => (
            <Reveal as="li" key={g.id} delay={i * 80}>
              <Link href={g.href} className="group relative grid items-center gap-6 border-b border-line py-8 transition-colors first:border-t first:border-fg hover:bg-bg2 sm:grid-cols-12 sm:px-4">
                <span className="mono text-[0.75rem] text-faint sm:col-span-1">0{i + 1}</span>
                <span className="display text-[clamp(3rem,7vw,6rem)] leading-none transition-transform duration-500 group-hover:translate-x-3 sm:col-span-5">{g.name}</span>
                <span className="text-[0.9375rem] text-dim sm:col-span-3">{g.tagline}<span className="mono mt-2 block text-[0.75rem] text-fg">from {inr(g.from)} / mo</span></span>
                <span className="relative hidden h-28 overflow-hidden bg-bg3 sm:col-span-3 sm:block">
                  <Image src={g.cover} alt="" fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <ArrowUpRight className="absolute right-2 top-2 rounded-full bg-bg p-1 text-fg" size={26} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="hair-t band surface">
        <div className="wrap">
          <Reveal><SectionHead n="01" eyebrow="On the way" title={<>More games <em>soon.</em></>} lede="Tell us on Discord which one you want first." /></Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SOON_GAMES.map((g) => (
              <li key={g.name}>
                <span className="relative block aspect-[3/4] overflow-hidden bg-bg3"><Image src={g.cover} alt="" fill sizes="240px" className="object-cover grayscale" /></span>
                <p className="mt-3 text-[0.9375rem] font-medium">{g.name}</p>
                <p className="eyebrow mt-1">Coming soon</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
