import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { infraData } from "@/lib/data/generated";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Infrastructure", description: "Hardware and network in every VeloraClouds location: AMD EPYC and Intel Xeon servers with NVMe storage and up to 10 Gbit connectivity.", alternates: { canonical: "/infrastructure/" } };

export default function InfraPage() {
  const count = infraData.reduce((n, l) => n + l.machines.length, 0);
  return (
    <>
      <PageHero dark eyebrow="Infrastructure" title={<>What the racks <em>actually</em> hold.</>} lede={`${count} machine types across ${infraData.length} locations. Specifications as listed by our team; live status is on the status page.`}>
        <a href={SITE.status} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">Open live status</a>
      </PageHero>
      <section data-theme="dark" className="bg-bg pb-28 text-fg">
        <div className="wrap">
          {infraData.map((loc, i) => (
            <Reveal key={loc.location}>
              <details open={i === 0} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-7 [&::-webkit-details-marker]:hidden">
                  <span className="mono w-6 text-[0.75rem] text-faint">0{i + 1}</span>
                  <Image src={loc.flag} alt="" width={30} height={20} className="h-5 w-[30px] object-cover" />
                  <span className="display flex-1 text-[clamp(2rem,4vw,3.25rem)]">{loc.location}</span>
                  <span className="mono hidden text-[0.75rem] text-dim sm:block">{loc.machines.length} machine types</span>
                  <span className="mono text-[1.25rem] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="overflow-x-auto pb-8">
                  <table className="ledger min-w-[52rem]">
                    <thead><tr><th>Machine</th><th>Processor</th><th>Cores</th><th>Memory</th><th>Storage</th><th>Network</th><th className="r">Status</th></tr></thead>
                    <tbody>
                      {loc.machines.map((m) => (
                        <tr key={m.name}>
                          <td><span className="font-medium">{m.name}</span><span className="ml-2 inline-flex gap-1">{m.badges.map((b) => <span key={b} className="tag">{b}</span>)}</span></td>
                          <td className="text-[0.8125rem] text-dim">{m.processor}</td>
                          <td className="mono text-[0.8125rem]">{m.cores}</td>
                          <td className="mono text-[0.8125rem]">{m.memory}</td>
                          <td className="mono text-[0.8125rem]">{m.storage}</td>
                          <td className="mono text-[0.8125rem]">{m.network}</td>
                          <td className="r"><span className="inline-flex items-center gap-2 text-[0.8125rem] capitalize"><span className={`led ${m.status === "operational" ? "" : "off"}`} />{m.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
