"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { OrderButton } from "./order";
import { Meter, Segmented } from "./ui";
import { gameData } from "@/lib/data/generated";
import { inr } from "@/lib/site";

type P = { name: string; price: number; cpu: string; ram: string; disk: string; loc: string; tier: string };
const FLAGS: Record<string, string> = { India: "/images/icons/india.png", Singapore: "/images/icons/singapore.webp", Dubai: "/images/icons/dubai.png" };
const gb = (s: string) => parseFloat(s) || 0;

export function GameHost({ game }: { game: "minecraft" | "hytale" | "palworld" }) {
  const label = { minecraft: "Minecraft", hytale: "Hytale", palworld: "Palworld" }[game];
  const tiers = game === "minecraft" ? (gameData.minecraft as unknown as Record<string, P[]>) : null;
  const [tier, setTier] = useState<"budget" | "standard" | "premium">("premium");
  const all: P[] = tiers ? tiers[tier] : ((gameData as unknown as Record<string, P[]>)[game]);
  const locs = useMemo(() => [...new Set(all.map((p) => p.loc))], [all]);
  const [loc, setLoc] = useState<string>("All");
  const shown = all.filter((p) => loc === "All" || p.loc === loc);
  const maxRam = Math.max(...all.map((p) => gb(p.ram)), 1);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {tiers ? (
          <Segmented label="Plan tier" value={tier} onChange={(v) => { setTier(v); setLoc("All"); }} options={[{ value: "budget", label: "Budget" }, { value: "standard", label: "Standard" }, { value: "premium", label: "Premium" }]} />
        ) : <p className="eyebrow">{label} plans</p>}
        {locs.length > 1 && (
          <Segmented label="Location" value={loc} onChange={setLoc} options={[{ value: "All", label: "All" }, ...locs.map((l) => ({ value: l, label: l }))]} />
        )}
      </div>

      <div className="mt-8 hidden md:block">
        <table className="ledger">
          <thead><tr><th>Plan</th><th>Location</th><th>CPU</th><th style={{ width: "22%" }}>RAM</th><th>Disk</th><th className="r">Price</th><th className="r"><span className="sr-only">Order</span></th></tr></thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.loc + p.name}>
                <td className="font-medium capitalize">{p.name}</td>
                <td><span className="flex items-center gap-2 text-dim">{FLAGS[p.loc] && <Image src={FLAGS[p.loc]} alt="" width={20} height={14} className="h-[14px] w-[20px] object-cover" />}{p.loc}</span></td>
                <td className="mono num text-dim">{p.cpu}</td>
                <td><span className="mono num block">{p.ram}</span><Meter value={gb(p.ram)} max={maxRam} className="mt-1.5" /></td>
                <td className="mono num text-dim">{p.disk}</td>
                <td className="r"><span className="display text-[1.75rem] num">{inr(p.price)}</span></td>
                <td className="r pl-4"><OrderButton item={{ product: `${label} server`, plan: `${tiers ? p.tier + " · " : ""}${p.name}`, price: `${inr(p.price)}/mo`, region: p.loc, specs: [`${p.cpu} CPU`, `${p.ram} RAM`, `${p.disk} disk`] }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-8 md:hidden">
        {shown.map((p) => (
          <li key={p.loc + p.name} className="border-b border-line py-5 first:border-t first:border-fg">
            <div className="flex items-baseline justify-between">
              <span className="font-medium capitalize">{p.name} <span className="text-[0.8125rem] text-dim">· {p.loc}</span></span>
              <span className="display text-[1.75rem]">{inr(p.price)}</span>
            </div>
            <p className="mono mt-2 text-[0.75rem] text-dim">{p.cpu} CPU · {p.ram} RAM · {p.disk}</p>
            <div className="mt-4"><OrderButton block label={`Order ${p.name}`} item={{ product: `${label} server`, plan: p.name, price: `${inr(p.price)}/mo`, region: p.loc, specs: [`${p.cpu} CPU`, `${p.ram} RAM`, `${p.disk} disk`] }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
