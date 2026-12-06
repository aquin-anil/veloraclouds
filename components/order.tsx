"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, Copy, X } from "lucide-react";
import { SITE } from "@/lib/site";

export type OrderItem = {
  product: string;
  plan: string;
  price?: string;
  region?: string;
  specs?: string[];
  /** Quote requests show different wording. */
  quote?: boolean;
};

type Ctx = { order: (item: OrderItem) => void };
const OrderCtx = createContext<Ctx>({ order: () => {} });
export const useOrder = () => useContext(OrderCtx);

export function summaryText(i: OrderItem) {
  const lines = [
    i.quote ? "Quote request" : "Order request",
    `Product: ${i.product}`,
    `Plan: ${i.plan}`,
    i.region ? `Location: ${i.region}` : null,
    i.price ? `Price: ${i.price}` : null,
    ...(i.specs?.length ? [`Specs: ${i.specs.join(" · ")}`] : []),
    `Source: ${SITE.url}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<OrderItem | null>(null);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");

  const order = useCallback((i: OrderItem) => {
    setItem(i);
    setCopied("idle");
    requestAnimationFrame(() => ref.current?.showModal());
  }, []);

  const close = () => ref.current?.close();
  const text = item ? summaryText(item) : "";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
      return true;
    } catch {
      setCopied("fail");
      return false;
    }
  };

  const openDiscord = async () => {
    await copy();
    window.open(SITE.discord, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => { if (e.target === d) d.close(); };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  const value = useMemo(() => ({ order }), [order]);

  return (
    <OrderCtx.Provider value={value}>
      {children}
      <dialog ref={ref} className="sheet" aria-labelledby="order-title" onClose={() => setCopied("idle")}>
        <div className="flex h-full items-end justify-center sm:items-center sm:p-6" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="relative max-h-full w-full max-w-[34rem] overflow-y-auto bg-bg text-fg shadow-[0_30px_80px_-20px_rgba(0,0,0,.5)] sm:rounded-[20px]" data-theme="light">
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line text-dim transition-colors hover:bg-fg hover:text-bg">
              <X size={16} />
            </button>
            <div className="px-6 pb-6 pt-8 sm:px-8">
              <p className="eyebrow">{item?.quote ? "Request a quote" : "Order on Discord"}</p>
              <h2 id="order-title" className="display mt-4 text-[2.5rem] pr-10">
                {item?.quote ? <>Tell us what <em>you need.</em></> : <>Almost <em>there.</em></>}
              </h2>
              <p className="mt-3 text-[0.9375rem] text-dim">
                VeloraClouds is a reseller. Payments and provisioning happen in our Discord, so nothing is charged on this site.
              </p>

              {item && (
                <pre className="mono mt-6 whitespace-pre-wrap break-words border border-line bg-bg2 p-4 text-[0.8125rem] leading-relaxed" aria-label="Order summary">{text}</pre>
              )}

              <ol className="mt-6 space-y-3 text-[0.9375rem]">
                {[
                  "Copy this summary (the button does it for you).",
                  "Join the Discord and open a ticket in the orders channel.",
                  "Paste the summary. A team member replies with payment steps.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="mono mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fg text-[0.6875rem] text-bg">{i + 1}</span>
                    <span className="text-dim">{s}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" className="btn btn-accent flex-1" onClick={openDiscord}>Copy and open Discord</button>
                <button type="button" className="btn btn-ghost" onClick={copy}>
                  {copied === "ok" ? <Check size={16} /> : <Copy size={16} />}
                  {copied === "ok" ? "Copied" : "Copy only"}
                </button>
              </div>
              <p className="mono mt-3 min-h-4 text-[0.75rem] text-faint" role="status" aria-live="polite">
                {copied === "ok" && "Summary copied to clipboard."}
                {copied === "fail" && "Could not access the clipboard. Select the text above and copy it manually."}
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </OrderCtx.Provider>
  );
}

/** Small reusable trigger so plan tables stay declarative. */
export function OrderButton({ item, label = "Order", variant = "solid", block }: { item: OrderItem; label?: string; variant?: "solid" | "ghost" | "accent"; block?: boolean }) {
  const { order } = useOrder();
  return (
    <button type="button" onClick={() => order(item)} className={`btn btn-sm ${variant === "ghost" ? "btn-ghost" : variant === "accent" ? "btn-accent" : ""} ${block ? "btn-block" : ""}`}>
      {label}
    </button>
  );
}
