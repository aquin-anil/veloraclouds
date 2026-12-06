import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SearchList } from "@/components/search-list";
import { kbData } from "@/lib/data/generated";

export const metadata: Metadata = { title: "Knowledge base", description: "Guides and answers for game servers, VPS, dedicated, web and bot hosting, billing and technical support.", alternates: { canonical: "/knowledge/" } };

export default function KnowledgePage() {
  const groups = kbData.map((c) => ({ name: c.name, desc: c.desc, items: c.articles.map((a) => ({ q: a.q, a: a.a })) }));
  return (
    <>
      <PageHero eyebrow="Knowledge base" title={<>Look it up, <em>then</em> get on with it.</>} lede="Short guides for every product. Can’t find it? The team answers on Discord." />
      <section className="band-tight wrap pb-24"><SearchList groups={groups} label="Search guides" /></section>
    </>
  );
}
