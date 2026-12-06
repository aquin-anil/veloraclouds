import type { Metadata } from "next";
import { PageHero, JsonLd } from "@/components/page-hero";
import { SearchList } from "@/components/search-list";
import { FAQS } from "@/lib/data/content";

export const metadata: Metadata = { title: "FAQ", description: "Answers about payments, locations, game servers, VPS and RDP hosting at VeloraClouds.", alternates: { canonical: "/faq/" } };

export default function FaqPage() {
  const names = [...new Set(FAQS.map((f) => f.group))];
  const groups = names.map((n) => ({ name: n, items: FAQS.filter((f) => f.group === n).map(({ q, a }) => ({ q, a })) }));
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero eyebrow="FAQ" title={<>Short answers to <em>common</em> questions.</>} />
      <section className="band-tight wrap pb-24"><SearchList groups={groups} label="Search questions" /></section>
    </>
  );
}
