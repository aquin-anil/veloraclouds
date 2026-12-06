import type { ReactNode } from "react";
import { Reveal } from "./ui";

/** Standard interior-page header: big serif title, aligned lede, optional right-hand slot. */
export function PageHero({ eyebrow, title, lede, aside, children, dark }: { eyebrow: string; title: ReactNode; lede?: ReactNode; aside?: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <section data-theme={dark ? "dark" : undefined} className={`${dark ? "bg-bg text-fg" : ""} hair-b`}>
      <div className="wrap grid gap-12 pb-14 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          <Reveal><p className="eyebrow flex items-center gap-3"><span className="led" />{eyebrow}</p></Reveal>
          <Reveal delay={80}><h1 className="display mt-7 text-[clamp(3rem,7.2vw,6.5rem)]">{title}</h1></Reveal>
          {lede && <Reveal delay={160}><p className="lede mt-7">{lede}</p></Reveal>}
          {children && <Reveal delay={240} className="mt-9">{children}</Reveal>}
        </div>
        {aside && <Reveal delay={200} className="lg:col-span-5">{aside}</Reveal>}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
