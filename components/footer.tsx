import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Mark } from "./icons";
import { FOOTER_COLS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden border-t border-line bg-bg text-fg">
      <div className="wrap pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-[clamp(2.5rem,5vw,4.25rem)]">
              Tell us what you&rsquo;re <em>building.</em>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={SITE.discord} target="_blank" rel="noopener noreferrer" className="btn btn-accent">Order on Discord <ArrowUpRight size={16} className="arr" /></a>
              <a href={`mailto:${SITE.email}`} className="btn btn-ghost">{SITE.email}</a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-7">
            {FOOTER_COLS.map((c) => (
              <div key={c.title}>
                <h2 className="eyebrow">{c.title}</h2>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[0.9375rem] text-dim transition-colors hover:text-fg">{l.label}</a>
                      ) : (
                        <Link href={l.href} className="text-[0.9375rem] text-dim transition-colors hover:text-fg">{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-line py-6 text-[0.8125rem] text-faint sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <Mark size={18} />
            <span>© 2024–{new Date().getFullYear()} VeloraClouds. Reseller of hosting services; payments are completed on Discord.</span>
          </p>
          <p className="flex gap-5">
            <Link href="/legal/#terms-of-service" className="hover:text-fg">Terms</Link>
            <Link href="/legal/#privacy-policy" className="hover:text-fg">Privacy</Link>
            <Link href="/legal/#acceptable-use-policy" className="hover:text-fg">AUP</Link>
            <a href={SITE.trustpilot} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Reviews</a>
          </p>
        </div>
      </div>
      <p aria-hidden="true" className="display pointer-events-none select-none whitespace-nowrap text-center text-[clamp(5rem,23vw,22rem)] leading-[0.72] tracking-[-0.045em] text-bg3 translate-y-[0.05em]">
        Veloraclouds
      </p>
    </footer>
  );
}
