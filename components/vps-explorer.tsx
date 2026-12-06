"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { OrderButton } from "./order";
import { Meter } from "./ui";
import { vpsData } from "@/lib/data/generated";
import { OS_LIST } from "@/lib/data/content";
import { inr } from "@/lib/site";

type Region = "IN" | "SG" | "DE";
type Cpu = "intel" | "amd";

const REGION_META: Record<Region, { name: string; flag: string; ping: string }> = {
  IN: { name: "India", flag: "/images/icons/india.png", ping: "~35 ms" },
  SG: { name: "Singapore", flag: "/images/icons/singapore.webp", ping: "~15 ms" },
  DE: { name: "Germany", flag: "/images/icons/germany.png", ping: "~120 ms" },
};

const gb = (s: string) => {
  const m = /([\d.]+)\s*(TB|GB)/i.exec(s);
  return m ? parseFloat(m[1]) * (m[2].toUpperCase() === "TB" ? 1024 : 1) : 0;
};
const cores = (s: string) => {
  const m = /(\d+)\s*v?cores?/i.exec(s);
  return m ? +m[1] : 0;
};

export function VpsExplorer() {
  const [region, setRegion] = useState<Region>("IN");
  const [cpu, setCpu] = useState<Cpu>("intel");
  const [sort, setSort] = useState<"price" | "ram">("price");

  const plans = useMemo(() => {
    const list = [...((vpsData as Record<string, Record<string, readonly { name: string; price: number; cpu: string; ram: string; disk: string; bw: string }[]>>)[region]?.[cpu] ?? [])];
    return list.sort((a, b) => (sort === "price" ? a.price - b.price : gb(a.ram) - gb(b.ram)));
  }, [region, cpu, sort]);

  const maxRam = Math.max(...plans.map((p) => gb(p.ram)), 1);
  const rows = plans.length;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Filter rail */}
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <fieldset>
            <legend className="eyebrow">Location</legend>
            <div className="mt-4 space-y-px bg-line">
              {(Object.keys(REGION_META) as Region[]).map((r) => {
                const on = r === region;
                return (
                  <label key={r} className={`flex cursor-pointer items-center gap-3 px-4 py-3.5 transition-colors ${on ? "bg-fg text-bg" : "bg-bg hover:bg-bg2"}`}>
                    <input type="radio" name="region" className="sr-only" checked={on} onChange={() => setRegion(r)} />
                    <Image src={REGION_META[r].flag} alt="" width={26} height={18} className="h-[18px] w-[26px] object-cover" />
                    <span className="flex-1 font-medium">{REGION_META[r].name}</span>
                    <span className={`mono text-[0.75rem] ${on ? "opacity-70" : "text-dim"}`}>{REGION_META[r].ping}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="eyebrow">Processor</legend>
            <div className="mt-4 grid grid-cols-2 gap-px bg-line">
              {([["intel", "Intel Xeon"], ["amd", "AMD EPYC"]] as const).map(([v, l]) => (
                <label key={v} className={`cursor-pointer px-4 py-3.5 text-center text-[0.9375rem] font-medium transition-colors ${cpu === v ? "bg-fg text-bg" : "bg-bg hover:bg-bg2"}`}>
                  <input type="radio" name="cpu" className="sr-only" checked={cpu === v} onChange={() => setCpu(v)} />
                  {l}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8">
            <label htmlFor="sort" className="eyebrow block">Sort by</label>
            <select id="sort" className="select mt-2" value={sort} onChange={(e) => setSort(e.target.value as "price" | "ram")}>
              <option value="price">Price, low to high</option>
              <option value="ram">RAM, low to high</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Ledger */}
      <div className="lg:col-span-9">
        <div className="mb-4 flex items-baseline justify-between">
          <p className="eyebrow" aria-live="polite">{rows} plans · {REGION_META[region].name} · {cpu === "intel" ? "Intel" : "AMD"}</p>
          <p className="mono text-[0.6875rem] text-faint">INR per month</p>
        </div>

        <div className="hidden md:block">
          <table className="ledger">
            <thead>
              <tr><th>Plan</th><th>vCPU</th><th style={{ width: "20%" }}>RAM</th><th>Storage</th><th>Bandwidth</th><th className="r">Price</th><th className="r"><span className="sr-only">Order</span></th></tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.name}>
                  <td>
                    <span className="block font-medium">{p.name}</span>
                    <span className="block text-[0.8125rem] text-dim">{p.cpu.replace(/\s*\(\d+ vCores?\)/i, "").replace(/\s\d+\s*vCore$/i, "")}</span>
                  </td>
                  <td className="mono num">{cores(p.cpu) || "–"}</td>
                  <td>
                    <span className="mono num block">{p.ram}</span>
                    <Meter value={gb(p.ram)} max={maxRam} className="mt-1.5" />
                  </td>
                  <td className="mono num text-dim">{p.disk.replace(" NVMe SSD", "")}<span className="text-faint"> NVMe</span></td>
                  <td className="text-[0.8125rem] text-dim">{p.bw.replace("Unlimited Traffic (India POP)", "Unmetered")}</td>
                  <td className="r"><span className="display text-[1.75rem] num">{inr(p.price)}</span></td>
                  <td className="r pl-4"><OrderButton item={{ product: `VPS (${cpu === "intel" ? "Intel Xeon" : "AMD EPYC"})`, plan: p.name, price: `${inr(p.price)}/mo`, region: REGION_META[region].name, specs: [p.cpu, `${p.ram} RAM`, p.disk, p.bw] }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked rows */}
        <ul className="md:hidden">
          {plans.map((p) => (
            <li key={p.name} className="border-b border-line py-5 first:border-t first:border-fg">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{p.name}</span>
                <span className="display text-[1.75rem]">{inr(p.price)}<span className="mono text-[0.6875rem] text-dim">/mo</span></span>
              </div>
              <p className="mt-1 text-[0.8125rem] text-dim">{p.cpu}</p>
              <dl className="mono mt-3 grid grid-cols-3 gap-2 text-[0.75rem]">
                <div><dt className="text-faint">RAM</dt><dd>{p.ram}</dd></div>
                <div><dt className="text-faint">Disk</dt><dd>{p.disk.replace(" NVMe SSD", "")}</dd></div>
                <div><dt className="text-faint">Cores</dt><dd>{cores(p.cpu) || "–"}</dd></div>
              </dl>
              <div className="mt-4"><OrderButton block item={{ product: "VPS", plan: p.name, price: `${inr(p.price)}/mo`, region: REGION_META[region].name, specs: [p.cpu, `${p.ram} RAM`, p.disk] }} label={`Order ${p.name}`} /></div>
            </li>
          ))}
        </ul>

        <div className="mt-12 border border-line p-5">
          <p className="eyebrow">Operating systems</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {OS_LIST.map((o) => (
              <li key={o.name} className="flex items-center gap-2 text-[0.9375rem] text-dim">
                <Image src={o.icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" /> {o.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
