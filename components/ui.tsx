"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode, type ComponentProps } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/** Fades content in once, when it first scrolls into view. */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" | "article" }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return (
    <T ref={ref as React.Ref<HTMLDivElement>} data-reveal className={className} style={{ ["--d" as string]: `${delay}ms` }}>
      {children}
    </T>
  );
}

type BtnProps = {
  href?: string;
  variant?: "solid" | "accent" | "ghost";
  size?: "md" | "sm";
  block?: boolean;
  arrow?: boolean | "up";
  external?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({ href, variant = "solid", size = "md", block, arrow, external, children, className = "", ...rest }: BtnProps) {
  const cls = `btn ${variant === "accent" ? "btn-accent" : variant === "ghost" ? "btn-ghost" : ""} ${size === "sm" ? "btn-sm" : ""} ${block ? "btn-block" : ""} ${className}`;
  const icon = arrow ? (arrow === "up" ? <ArrowUpRight className="arr" size={16} strokeWidth={1.75} /> : <ArrowRight className="arr" size={16} strokeWidth={1.75} />) : null;
  if (href) {
    const isExt = external ?? /^https?:/.test(href);
    return isExt ? (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}{icon}</a>
    ) : (
      <Link href={href} className={cls}>{children}{icon}</Link>
    );
  }
  return <button className={cls} {...rest}>{children}{icon}</button>;
}

export function Eyebrow({ children, n }: { children: ReactNode; n?: string }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      {n && <span className="text-accent">{n}</span>}
      {n && <span className="h-px w-8 bg-line" />}
      <span>{children}</span>
    </p>
  );
}

export function SectionHead({ n, eyebrow, title, lede, className = "" }: { n?: string; eyebrow: string; title: ReactNode; lede?: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 ${className}`}>
      <div className="lg:col-span-4"><Eyebrow n={n}>{eyebrow}</Eyebrow></div>
      <div className="lg:col-span-8">
        <h2 className="display text-[clamp(2.25rem,5vw,4.25rem)]">{title}</h2>
        {lede && <p className="lede mt-6">{lede}</p>}
      </div>
    </div>
  );
}

/** Stacked meter used for RAM / CPU visual comparison. */
export function Meter({ value, max, className = "" }: { value: number; max: number; className?: string }) {
  const pct = Math.max(4, Math.min(100, (value / max) * 100));
  return (
    <span className={`block h-[5px] w-full bg-line ${className}`} aria-hidden="true">
      <span className="block h-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </span>
  );
}

export function Pill({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return <span className={`tag ${accent ? "tag-accent" : ""}`}>{children}</span>;
}

/** Segmented control (tabs / radio group). */
export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-full border border-line p-1">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`h-9 rounded-full px-4 text-[0.8125rem] font-medium transition-colors ${on ? "bg-fg text-bg" : "text-dim hover:text-fg"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
