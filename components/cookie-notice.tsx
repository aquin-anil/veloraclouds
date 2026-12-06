"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "vc-cookie-choice";

/** Minimal consent notice. The site only sets a preference cookie-equivalent in localStorage. */
export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { setShow(true); }
  }, []);

  const choose = (v: "all" | "essential") => {
    try { localStorage.setItem(KEY, v); } catch {}
    setShow(false);
  };

  if (!show) return null;
  return (
    <div role="region" aria-label="Cookie notice" className="no-print fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[44rem] border border-fg bg-bg p-5 shadow-[6px_6px_0_0_var(--fg)] sm:inset-x-auto sm:bottom-6 sm:left-6">
      <p className="eyebrow">Cookies</p>
      <p className="mt-3 text-[0.9375rem] text-dim">
        We use essential storage to run the site and optional analytics to see which pages help. Details in the{" "}
        <Link href="/legal/#privacy-policy" className="linkx">privacy policy</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-sm" onClick={() => choose("all")}>Accept all</button>
        <button type="button" className="btn btn-sm btn-ghost" onClick={() => choose("essential")}>Essential only</button>
      </div>
    </div>
  );
}
