"use client";

import { useState } from "react";
import { useOrder } from "./order";

const OPTS = {
  cpu: ["AMD Ryzen 9", "AMD EPYC 7 series", "AMD EPYC 9 series"],
  ram: ["32 GB", "64 GB", "128 GB", "256 GB", "512 GB"],
  storage: ["2 × 1 TB NVMe", "2 × 2 TB NVMe", "4 × 2 TB NVMe", "Custom"],
  location: ["India", "Singapore", "Dubai", "Germany"],
};

/** Dedicated servers are priced on request, so the builder composes a quote summary. */
export function QuoteBuilder() {
  const { order } = useOrder();
  const [v, setV] = useState({ cpu: OPTS.cpu[1], ram: OPTS.ram[1], storage: OPTS.storage[0], location: OPTS.location[0], notes: "" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    order({ quote: true, product: "Dedicated server", plan: "Custom build", region: v.location, specs: [v.cpu, `${v.ram} RAM`, v.storage, ...(v.notes.trim() ? [`Notes: ${v.notes.trim()}`] : [])] });
  };

  return (
    <form onSubmit={submit} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {(["cpu", "ram", "storage", "location"] as const).map((k) => (
        <div key={k} className="field">
          <label htmlFor={`q-${k}`} className="eyebrow">{{ cpu: "Processor", ram: "Memory", storage: "Storage", location: "Location" }[k]}</label>
          <select id={`q-${k}`} className="select" value={v[k]} onChange={set(k)}>
            {OPTS[k].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      ))}
      <div className="field sm:col-span-2">
        <label htmlFor="q-notes" className="eyebrow">Anything else (optional)</label>
        <textarea id="q-notes" className="textarea" placeholder="Workload, port speed, number of IPs, budget…" value={v.notes} onChange={set("notes")} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-accent">Prepare my quote request</button>
        <p className="mt-3 text-[0.8125rem] text-faint">Opens a summary you paste into a Discord ticket. No payment is taken here.</p>
      </div>
    </form>
  );
}
