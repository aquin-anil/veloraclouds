import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BLACKLIST } from "@/lib/data/content";

export const metadata: Metadata = { title: "Blacklist registry", description: "Organisations and ASNs barred from the VeloraClouds network for abuse.", alternates: { canonical: "/blacklist/" } };

export default function BlacklistPage() {
  const rows = [...BLACKLIST.companies.map((c) => ({ ...c, type: "Organisation" })), ...BLACKLIST.asns.map((c) => ({ ...c, type: "ASN" }))];
  return (
    <>
      <PageHero eyebrow="Blacklist registry" title={<>Not welcome on <em>our</em> network.</>} lede="Entities removed from our network after confirmed abuse. They cannot buy or resell our services." />
      <section className="band-tight wrap pb-24">
        <table className="ledger">
          <thead><tr><th>Type</th><th>Name</th><th className="r">Status</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.name}><td className="mono text-dim">{r.type}</td><td className="font-medium">{r.name}</td><td className="r"><span className="tag" style={{ color: "#c2371b", borderColor: "currentColor" }}>{r.status}</span></td></tr>)}</tbody>
        </table>
        <p className="mt-8 max-w-xl text-[0.875rem] text-faint">Think an entry is wrong? Open a ticket on Discord with evidence and we will review it.</p>
      </section>
    </>
  );
}
