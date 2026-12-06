import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { QuoteBuilder } from "@/components/quote-builder";
import { Reveal, SectionHead } from "@/components/ui";
import { Glyph } from "@/components/icons";

export const metadata: Metadata = {
  title: "Dedicated servers",
  description: "Bare metal AMD Ryzen and EPYC dedicated servers with IPMI and KVM, NVMe storage and DDoS protection in India, Singapore, Dubai and Germany.",
  alternates: { canonical: "/dedicated-servers/" },
};

const SPECS = [
  ["Bare metal", "The whole machine is yours. No shared resources."],
  ["IPMI and KVM", "Reinstall, mount ISOs and debug at hardware level yourself."],
  ["AMD Ryzen and EPYC", "Current-generation processors, configured to your spec."],
  ["NVMe storage", "No spinning disks. Choose capacity and layout."],
  ["DDoS protection", "Mitigation is included, not an add-on."],
  ["Four locations", "India, Singapore, Dubai and Germany."],
];

export default function DedicatedPage() {
  return (
    <>
      <PageHero
        dark
        eyebrow="Dedicated servers"
        title={<>The whole machine. <em>Yours.</em></>}
        lede="For busy websites, large game networks, databases and streaming. Tell us what you need and we price a server to match."
      />
      <section className="band wrap">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">What is included</p>
            <ul className="mt-6">
              {SPECS.map(([t, d]) => (
                <li key={t} className="flex gap-4 border-t border-line py-4 last:border-b">
                  <Glyph id="dedicated" size={22} className="mt-0.5 shrink-0 text-accent" />
                  <span><span className="block font-medium">{t}</span><span className="text-[0.875rem] text-dim">{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <div className="border border-fg p-6 sm:p-10">
              <SectionHead eyebrow="Spec your server" title={<>Get a custom <em>quote.</em></>} className="mb-10 lg:[&>div]:col-span-12" />
              <QuoteBuilder />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
