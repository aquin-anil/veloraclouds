import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact VeloraClouds for sales, quotes, support or partnerships.", alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Say <em>hello.</em></>} lede="Questions, quotes or something that needs a human. Pick the route that suits you." />
      <section className="band-tight wrap pb-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><ContactForm /></Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-fg">
              {[["Discord (fastest)", "Open a ticket", SITE.discord], ["Email", SITE.email, `mailto:${SITE.email}`], ["Reviews", "Trustpilot", SITE.trustpilot]].map(([k, v, h]) => (
                <div key={k} className="border-b border-line py-5">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-2"><a href={h} target={h.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[1.125rem] hover:text-accent">{v}<ArrowUpRight size={16} /></a></dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}
