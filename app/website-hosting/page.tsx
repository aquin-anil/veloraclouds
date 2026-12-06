import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { OrderButton } from "@/components/order";
import { Reveal, SectionHead } from "@/components/ui";
import { WEB_FEATURES, WEB_PLANS } from "@/lib/data/content";
import { inr } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web hosting",
  description: "Fast web hosting with cPanel, free SSL, daily backups and one-click WordPress on AMD Ryzen and NVMe. From ₹250 a month.",
  alternates: { canonical: "/website-hosting/" },
};

export default function WebPage() {
  const cols = [...WEB_PLANS, { name: "Custom", price: 0, sites: "Custom", disk: "Custom", mail: "Custom", popular: false }] as const;
  return (
    <>
      <PageHero
        eyebrow="Web hosting"
        title={<>Get your site <em>online</em> by lunch.</>}
        lede="cPanel, free SSL and one-click WordPress on AMD Ryzen with SSD storage. Everything you need to launch a blog, a business site or a store."
      />
      <section className="band wrap">
        <Reveal><SectionHead n="01" eyebrow="Plans" title={<>Compare, then <em>choose.</em></>} className="mb-14" /></Reveal>
        <Reveal className="overflow-x-auto">
          <table className="ledger min-w-[48rem]">
            <thead>
              <tr>
                <th className="w-[22%]"><span className="sr-only">Feature</span></th>
                {cols.map((c) => (
                  <th key={c.name} className="!pb-6 !pt-0 !align-bottom">
                    <span className="display block text-[2rem] normal-case tracking-tight text-fg">{c.name}</span>
                    <span className="mono mt-1 block text-[0.8125rem] normal-case tracking-normal text-dim">
                      {c.price ? <><span className="text-fg">{inr(c.price)}</span> / mo</> : "Contact for pricing"}
                    </span>
                    {c.popular && <span className="tag tag-accent mt-3">Most chosen</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {([["Websites", "sites"], ["Storage", "disk"], ["Mailboxes", "mail"]] as const).map(([label, key]) => (
                <tr key={key}><td className="eyebrow">{label}</td>{cols.map((c) => <td key={c.name} className="mono num">{c[key]}</td>)}</tr>
              ))}
              {WEB_FEATURES.map((f) => (
                <tr key={f}><td className="eyebrow">{f}</td>{cols.map((c) => <td key={c.name}><Check size={16} className="text-accent" aria-label="Included" /></td>)}</tr>
              ))}
              <tr>
                <td />
                {cols.map((c) => (
                  <td key={c.name} className="!border-b-0 !pt-8">
                    <OrderButton variant={c.popular ? "accent" : "solid"} label={c.price ? `Order ${c.name}` : "Request a quote"} item={{ quote: !c.price, product: "Web hosting", plan: c.name, price: c.price ? `${inr(c.price)}/mo` : undefined, specs: [`${c.sites} sites`, c.disk, `${c.mail} mailboxes`] }} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Reveal>
        <p className="mt-10 max-w-xl text-[0.9375rem] text-dim">Outgrow shared hosting? Move to a <a className="linkx" href="/vps/">VPS</a> or a <a className="linkx" href="/dedicated-servers/">dedicated server</a> with the same team behind you.</p>
      </section>
    </>
  );
}
