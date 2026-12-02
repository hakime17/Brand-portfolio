import type { FeaturedProjectPlaceholder } from "@/lib/home-content";

interface ProjectPreviewArtProps {
  variant: FeaturedProjectPlaceholder["variant"];
  index: string;
}

/**
 * Self-contained abstract architectural thumbnail for placeholder project cards.
 * Adapts automatically to Dark and Light themes via semantic CSS variables.
 */
export function ProjectPreviewArt({ variant, index }: ProjectPreviewArtProps) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-elevated">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--hero-grid) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 28%, var(--hero-glow-primary), transparent 62%)",
        }}
      />

      {variant === "ledger" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 250"
          fill="none"
          className="relative h-full w-full p-5"
        >
          <rect
            x="28"
            y="26"
            width="344"
            height="198"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <line x1="28" y1="62" x2="372" y2="62" stroke="var(--border)" />
          <rect x="46" y="40" width="68" height="8" rx="4" fill="var(--accent)" fillOpacity="0.65" />
          <rect x="46" y="82" width="140" height="10" rx="3" fill="var(--border-strong)" />
          <rect x="210" y="82" width="70" height="10" rx="3" fill="var(--border)" />
          <rect x="300" y="80" width="52" height="14" rx="4" stroke="var(--accent-border)" />
          <line x1="46" y1="110" x2="354" y2="110" stroke="var(--border)" strokeOpacity="0.7" />
          <rect x="46" y="126" width="118" height="10" rx="3" fill="var(--border-strong)" />
          <rect x="210" y="126" width="84" height="10" rx="3" fill="var(--border)" />
          <line x1="46" y1="154" x2="354" y2="154" stroke="var(--border)" strokeOpacity="0.7" />
          <rect x="46" y="170" width="156" height="10" rx="3" fill="var(--border-strong)" />
          <rect x="210" y="170" width="60" height="10" rx="3" fill="var(--border)" />
        </svg>
      )}

      {variant === "flow" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 250"
          fill="none"
          className="relative h-full w-full p-5"
        >
          <rect
            x="28"
            y="88"
            width="92"
            height="74"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <rect
            x="154"
            y="64"
            width="92"
            height="122"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <rect
            x="280"
            y="88"
            width="92"
            height="74"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <line x1="120" y1="125" x2="154" y2="125" stroke="var(--accent)" strokeDasharray="3 3" />
          <line x1="246" y1="125" x2="280" y2="125" stroke="var(--accent)" strokeDasharray="3 3" />
          <circle cx="74" cy="116" r="10" stroke="var(--border-strong)" />
          <circle cx="200" cy="110" r="12" stroke="var(--accent)" />
          <rect x="174" y="138" width="52" height="8" rx="4" fill="var(--border-strong)" />
          <circle cx="326" cy="116" r="10" stroke="var(--border-strong)" />
        </svg>
      )}

      {variant === "grid" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 250"
          fill="none"
          className="relative h-full w-full p-5"
        >
          <rect
            x="30"
            y="28"
            width="210"
            height="194"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <rect
            x="256"
            y="28"
            width="114"
            height="90"
            rx="8"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <rect
            x="256"
            y="132"
            width="114"
            height="90"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border)"
          />
          <rect x="48" y="48" width="84" height="10" rx="4" fill="var(--accent)" fillOpacity="0.65" />
          <rect x="48" y="72" width="164" height="8" rx="4" fill="var(--border-strong)" />
          <rect x="48" y="88" width="136" height="8" rx="4" fill="var(--border)" />
          <rect x="48" y="124" width="174" height="76" rx="6" fill="var(--surface-elevated)" stroke="var(--border)" />
        </svg>
      )}

      <span className="absolute left-3.5 top-3.5 z-10 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-accent shadow-2xs">
        {index}
      </span>
      <span className="absolute right-3.5 top-3.5 z-10 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted shadow-2xs">
        Preview Placeholder
      </span>
    </div>
  );
}
