"use client";

import Image from "next/image";
import { useState } from "react";
import { Check } from "lucide-react";
import { OrderButton } from "./order";
import { rdpPlans } from "@/lib/data/generated";
import { inr } from "@/lib/site";

const INCLUDED = ["Windows Server with Administrator access", "Ready right after payment", "NVMe SSD storage", "DDoS protection", "24/7 priority support"];

/** Choose by size: a stepped scale instead of six identical cards. */
export function RdpScale() {
  const [i, setI] = useState(2);
  const p = rdpPlans[i];
  const spec = [
    ["Processor", p.cpu],
    ["Memory", p.ram],
    ["Storage", p.disk],
    ["Bandwidth", "Unmetered"],
    ["DDoS", "Included"],
  ];
  return (
    <div>
      <div role="radiogroup" aria-label="RDP plan size" className="grid grid-cols-3 gap-px bg-line sm:grid-cols-6">
        {rdpPlans.map((r, k) => {
          const on = k === i;
          return (
            <button
              key={r.name}
              role="radio"
              aria-checked={on}
              onClick={() => setI(k)}
              className={`relative px-4 py-5 text-left transition-colors ${on ? "bg-fg text-bg" : "bg-bg hover:bg-bg2"}`}
            >
              {"popular" in r && r.popular && <span className={`mono absolute right-3 top-3 text-[0.625rem] uppercase tracking-widest ${on ? "text-accent-fg" : "text-accent"}`}>Popular</span>}
              <span className="mono block text-[0.6875rem] uppercase tracking-[0.1em] opacity-60">{r.name.replace("RDP ", "")}</span>
              <span className="display mt-3 block text-[2.25rem] leading-none">{r.ram.replace(" GB", "")}<span className="mono ml-1 text-[0.75rem]">GB</span></span>
              <span className="mono mt-2 block text-[0.75rem] opacity-70">{inr(r.price)}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-px grid gap-10 border border-fg p-6 sm:p-10 lg:grid-cols-12" aria-live="polite">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <Image src="/images/icons/windows.png" alt="" width={22} height={22} />
            <p className="eyebrow">{p.name}</p>
          </div>
          <p className="display mt-6 text-[clamp(4rem,8vw,6.5rem)] leading-[0.9] num">{inr(p.price)}</p>
          <p className="mono mt-2 text-[0.75rem] uppercase tracking-[0.1em] text-dim">per month</p>
          <div className="mt-8 max-w-xs">
            <OrderButton block label={`Order ${p.name}`} variant="accent" item={{ product: "Windows RDP", plan: p.name, price: `${inr(p.price)}/mo`, specs: [p.cpu, p.ram + " RAM", p.disk] }} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <dl>
            {spec.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between border-b border-line py-3.5 first:border-t first:border-t-fg">
                <dt className="eyebrow">{k}</dt>
                <dd className="mono num text-[1rem]">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {INCLUDED.map((t) => (
              <li key={t} className="flex items-start gap-2 text-[0.875rem] text-dim"><Check size={15} className="mt-1 shrink-0 text-accent" />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
