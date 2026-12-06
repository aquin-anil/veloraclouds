import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { LegalDocs } from "@/components/legal-docs";

export const metadata: Metadata = { title: "Legal policies", description: "VeloraClouds terms of service, privacy policy and acceptable use policy.", alternates: { canonical: "/legal/" } };

export default function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>The <em>fine</em> print, made readable.</>} />
      <section className="band-tight wrap pb-24"><LegalDocs /></section>
    </>
  );
}
