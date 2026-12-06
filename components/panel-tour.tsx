"use client";

import Image from "next/image";
import { useState } from "react";
import { PANEL_TOUR } from "@/lib/data/content";

/** Vertical tabs that switch between control-panel screenshots. */
export function PanelTour() {
  const [id, setId] = useState<(typeof PANEL_TOUR)[number]["id"]>("console");
  const cur = PANEL_TOUR.find((t) => t.id === id)!;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div role="tablist" aria-label="Panel features" aria-orientation="vertical" className="lg:col-span-4">
        {PANEL_TOUR.map((t, i) => {
          const on = t.id === id;
          return (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls="tour-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setId(t.id)}
              onKeyDown={(e) => {
                const k = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
                if (!k) return;
                e.preventDefault();
                const n = PANEL_TOUR[(i + k + PANEL_TOUR.length) % PANEL_TOUR.length];
                setId(n.id);
                document.getElementById(`tab-${n.id}`)?.focus();
              }}
              className={`group block w-full border-t py-4 text-left transition-colors ${on ? "border-fg" : "border-line hover:border-dim"}`}
            >
              <span className="flex items-baseline gap-4">
                <span className={`mono text-[0.75rem] ${on ? "text-accent" : "text-faint"}`}>0{i + 1}</span>
                <span className={`display text-[1.875rem] transition-colors ${on ? "text-fg" : "text-faint group-hover:text-dim"}`}>{t.label}</span>
              </span>
              {on && <span className="mt-2 block pl-9 text-[0.9375rem] text-dim">{t.text}</span>}
            </button>
          );
        })}
      </div>

      <div id="tour-panel" role="tabpanel" aria-labelledby={`tab-${id}`} className="lg:col-span-8">
        <div className="overflow-hidden border border-fg bg-bg2 shadow-[10px_10px_0_0_var(--fg)]">
          <div className="flex h-9 items-center gap-2 border-b border-fg px-4">
            <span className="h-2.5 w-2.5 rounded-full border border-fg" />
            <span className="h-2.5 w-2.5 rounded-full border border-fg" />
            <span className="h-2.5 w-2.5 rounded-full border border-fg" />
            <span className="mono ml-4 truncate text-[0.6875rem] text-dim">panel.veloraclouds.vercel.app / {cur.label.toLowerCase()}</span>
          </div>
          <div className="relative aspect-[16/9] bg-[#0b0d0a]">
            <Image key={cur.id} src={cur.img} alt={`Control panel: ${cur.label}`} fill sizes="(min-width:1024px) 760px, 100vw" className="object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
