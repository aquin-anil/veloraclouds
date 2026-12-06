import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, JsonLd } from "@/components/page-hero";
import { RdpScale } from "@/components/rdp-scale";
import { Reveal, SectionHead } from "@/components/ui";
import { REGIONS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Windows RDP hosting",
  description: "Windows RDP servers with full administrator access, NVMe storage and DDoS protection in India, Singapore and Germany. From ₹625 a month.",
  alternates: { canonical: "/rdp-hosting/" },
};

const USES = [
  ["Trading", "Run MetaTrader and Expert Advisors around the clock from a stable, low-latency Windows box."],
  ["Remote work", "Reach your desktop, files and business software from any device with a persistent session."],
  ["Development", "A clean Windows environment to build and test .NET, Node.js or Python projects."],
  ["Always-on apps", "Schedulers, Windows-only tools and game servers that should not depend on your own PC."],
];

export default function RdpPage() {
  const places = REGIONS.filter((r) => (r.services as readonly string[]).includes("rdp"));
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: "Windows RDP hosting", brand: { "@type": "Brand", name: "VeloraClouds" }, url: `${SITE.url}/rdp-hosting/`, offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: "625", highPrice: "4375" } }} />
      <PageHero
        eyebrow="Windows RDP"
        title={<>A Windows PC that <em>never sleeps.</em></>}
        lede="Remote Desktop servers with the Administrator account, ready right after payment. Install what you need and connect from anywhere."
      >
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] text-dim">
          {places.map((r) => (
            <li key={r.code} className="flex items-center gap-2"><Image src={r.flag} alt="" width={22} height={15} className="h-[15px] w-[22px] object-cover" />{r.name} <span className="mono text-[0.75rem] text-faint">{r.ping}</span></li>
          ))}
        </ul>
      </PageHero>

      <section className="band wrap">
        <Reveal><SectionHead n="01" eyebrow="Choose by size" title={<>Pick the memory you <em>need.</em></>} lede="Prices are monthly and you can move up whenever your workload grows." className="mb-14" /></Reveal>
        <Reveal><RdpScale /></Reveal>
      </section>

      <section className="hair-t band surface">
        <div className="wrap">
          <Reveal><SectionHead n="02" eyebrow="What people use it for" title={<>Four <em>good</em> reasons.</>} /></Reveal>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {USES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <span className="mono text-[0.75rem] text-accent">0{i + 1}</span>
                <h3 className="display mt-3 border-t border-fg pt-4 text-[2rem]">{t}</h3>
                <p className="mt-3 text-[0.9375rem] text-dim">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
