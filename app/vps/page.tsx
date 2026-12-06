import type { Metadata } from "next";
import { PageHero, JsonLd } from "@/components/page-hero";
import { VpsExplorer } from "@/components/vps-explorer";
import { Reveal, SectionHead } from "@/components/ui";
import { Glyph } from "@/components/icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "VPS hosting",
  description: "Linux and Windows VPS with root access on Intel Xeon or AMD EPYC, NVMe storage and DDoS protection in India, Singapore and Germany. From ₹315 a month.",
  alternates: { canonical: "/vps/" },
};

const POINTS = [
  { t: "Full root access", d: "Install anything, tune the kernel, bring a custom ISO." },
  { t: "NVMe storage", d: "Fast disks on every plan, from 25 GB up to 1 TB." },
  { t: "DDoS mitigation", d: "Filtering happens upstream, included in the price." },
  { t: "Ten operating systems", d: "Ubuntu to Windows, reinstall whenever you like." },
];

export default function VpsPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: "VPS hosting", brand: { "@type": "Brand", name: "VeloraClouds" }, url: `${SITE.url}/vps/`, offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: "315" } }} />
      <PageHero
        eyebrow="VPS hosting"
        title={<>Your own machine, <em>root included.</em></>}
        lede="Pick a location and a processor, then choose the size. Every plan comes with root or administrator access and NVMe storage."
        aside={
          <ul className="grid grid-cols-2 gap-px bg-line">
            {POINTS.map((p, i) => (
              <li key={p.t} className="bg-bg p-5">
                <Glyph id={i % 2 ? "vps" : "dedicated"} size={24} className="text-accent" />
                <p className="mt-4 font-medium">{p.t}</p>
                <p className="mt-1 text-[0.8125rem] text-dim">{p.d}</p>
              </li>
            ))}
          </ul>
        }
      />
      <section className="band-tight wrap pb-24">
        <Reveal><SectionHead n="01" eyebrow="Configure" title={<>Choose a <em>size.</em></>} className="mb-14" /></Reveal>
        <VpsExplorer />
      </section>
    </>
  );
}
