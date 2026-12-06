import type { ServiceId } from "@/lib/site";

/** Brand mark: three tapering rack units that read as a "V". */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" fill="none">
      <rect width="28" height="28" rx="7" fill="currentColor" />
      <g fill="var(--bg)">
        <rect x="5" y="7" width="18" height="3.4" rx="1.7" />
        <rect x="8.5" y="12.3" width="11" height="3.4" rx="1.7" />
        <rect x="11.5" y="17.6" width="5" height="3.4" rx="1.7" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark />
      <span className="text-[1.15rem] leading-none tracking-tight">
        <span className="font-semibold">Velora</span>
        <span className="font-display italic text-[1.3rem]">clouds</span>
      </span>
    </span>
  );
}

/** Service glyphs are drawn on a 32px grid with a single 1.5 stroke. */
export function Glyph({ id, size = 28, className = "" }: { id: ServiceId | "panel"; size?: number; className?: string }) {
  const p = { width: size, height: size, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "square" as const, className, "aria-hidden": true };
  switch (id) {
    case "games":
      return (
        <svg {...p}>
          <path d="M6 12h20v10a3 3 0 0 1-3 3h-3l-2-3h-4l-2 3H9a3 3 0 0 1-3-3z" />
          <path d="M11 16v4M9 18h4" />
          <circle cx="21" cy="17" r="1" fill="currentColor" />
          <circle cx="23.5" cy="19.5" r="1" fill="currentColor" />
        </svg>
      );
    case "vps":
      return (
        <svg {...p}>
          <rect x="5" y="6" width="22" height="7" />
          <rect x="5" y="15" width="22" height="7" />
          <path d="M9 9.5h.01M9 18.5h.01M14 9.5h8M14 18.5h8M16 22v4M12 26h8" />
        </svg>
      );
    case "rdp":
      return (
        <svg {...p}>
          <rect x="4" y="6" width="24" height="16" />
          <path d="M12 27h8M16 22v5" />
          <path d="M9 11h6v5H9zM17 11h6v5h-6z" opacity=".55" />
        </svg>
      );
    case "dedicated":
      return (
        <svg {...p}>
          <rect x="6" y="4" width="20" height="24" />
          <path d="M6 12h20M6 20h20M10 8h.01M10 16h.01M10 24h.01M16 8h6M16 16h6M16 24h6" />
        </svg>
      );
    case "web":
      return (
        <svg {...p}>
          <circle cx="16" cy="16" r="11" />
          <path d="M5 16h22M16 5c3.6 3.2 5.2 6.8 5.2 11S19.600 24.800 16 27c-3.600-2.200-5.200-5.800-5.200-11S12.400 8.200 16 5z" />
        </svg>
      );
    case "bots":
      return (
        <svg {...p}>
          <rect x="6" y="11" width="20" height="14" rx="1" />
          <path d="M16 11V6M13 6h6M11 17v2M21 17v2M12 22h8" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <rect x="4" y="5" width="24" height="22" />
          <path d="M4 11h24M9 8h.01M13 8h.01" />
        </svg>
      );
  }
}
