import { Plus } from "lucide-react";

/** Native <details> accordion: accessible by default and works without JS. */
export function Accordion({ items, name }: { items: { q: string; a: string; meta?: string }[]; name?: string }) {
  return (
    <div className="border-t border-fg">
      {items.map((it) => (
        <details key={it.q} name={name} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-[1.0625rem] font-medium leading-snug sm:text-[1.1875rem]">{it.q}</span>
            <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line transition-all group-open:rotate-45 group-open:border-fg group-open:bg-fg group-open:text-bg">
              <Plus size={14} />
            </span>
          </summary>
          <div className="pb-6 pr-12 text-[0.9375rem] text-dim sm:text-base">
            <p className="max-w-[62ch]">{it.a}</p>
            {it.meta && <p className="eyebrow mt-3">{it.meta}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
