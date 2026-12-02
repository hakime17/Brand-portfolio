import { Hexagon, UserRound } from "lucide-react";

interface IdentityCardProps {
  /** Placeholder display name. Replace with real content only when approved. */
  name?: string;
  /** Placeholder role / descriptor. */
  role?: string;
  className?: string;
}

/**
 * Reusable identity card with deliberate slots for a future personal photograph
 * and a future brand mark. Preserved from Stage 0 and migrated to semantic theme tokens.
 */
export function IdentityCard({
  name = "[Your Name]",
  role = "[Role / Title Placeholder]",
  className = "",
}: IdentityCardProps) {
  return (
    <figure
      className={`relative w-full overflow-hidden rounded-xl border border-border bg-surface ${className}`}
    >
      {/* Photo slot: fixed aspect ratio so a real image drops in without layout shift */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-elevated">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--hero-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--hero-grid) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, var(--hero-glow-primary), transparent 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"
        />

        <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border bg-background/75 sm:h-24 sm:w-24">
            <UserRound
              className="h-9 w-9 text-muted sm:h-11 sm:w-11"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Photo placeholder
          </p>
        </div>

        <span
          aria-hidden="true"
          className="absolute left-3 top-3 h-3 w-3 border-l border-t border-accent-border"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 h-3 w-3 border-r border-t border-accent-border"
        />
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-border p-4 sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">{name}</p>
          <p className="truncate text-xs text-muted">{role}</p>
        </div>

        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-background/60"
          title="Brand mark placeholder"
        >
          <Hexagon
            className="h-5 w-5 text-accent"
            strokeWidth={1.25}
            aria-hidden="true"
          />
          <span className="sr-only">Brand mark placeholder</span>
        </div>
      </figcaption>
    </figure>
  );
}
