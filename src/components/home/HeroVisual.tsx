import { Layers, Server, ShieldCheck, Workflow } from "lucide-react";

/**
 * Self-contained abstract architectural background for the Homepage Hero.
 * Uses semantic CSS variables (--hero-grid, --hero-line, --hero-accent-line,
 * --hero-glow-primary) so both Dark and Light themes stay balanced and readable.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle ambient depth washes */}
      <div
        className="absolute -top-24 right-[-8%] h-[420px] w-[520px] rounded-full blur-3xl sm:h-[520px] sm:w-[680px]"
        style={{ background: "var(--hero-glow-primary)" }}
      />
      <div
        className="absolute bottom-[-18%] left-[12%] h-[300px] w-[460px] rounded-full blur-3xl"
        style={{ background: "var(--hero-glow-secondary)" }}
      />

      {/* Masked architectural coordinate grid — fades cleanly around text column */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--hero-grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 72% 42%, #000 20%, rgba(0,0,0,0.35) 58%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 72% 42%, #000 20%, rgba(0,0,0,0.35) 58%, transparent 92%)",
        }}
      />

      {/* Restrained geometric structural SVG — anchored toward right/top-right */}
      <svg
        viewBox="0 0 1200 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="hero-arch-fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--hero-accent-line)" stopOpacity="0" />
            <stop offset="55%" stopColor="var(--hero-accent-line)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--hero-line)" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="hero-plane-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--hero-panel-fill)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--hero-panel-fill)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer precision arcs on right field */}
        <circle
          cx="930"
          cy="340"
          r="290"
          stroke="var(--hero-line)"
          strokeWidth="1"
        />
        <circle
          cx="930"
          cy="340"
          r="210"
          stroke="url(#hero-arch-fade)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="930"
          cy="340"
          r="128"
          stroke="var(--hero-line)"
          strokeWidth="1"
        />

        {/* Layered architectural framing planes */}
        <rect
          x="690"
          y="96"
          width="390"
          height="260"
          rx="12"
          fill="url(#hero-plane-fill)"
          stroke="var(--hero-line)"
          strokeWidth="1"
          transform="rotate(-4 885 226)"
        />
        <rect
          x="742"
          y="152"
          width="370"
          height="250"
          rx="12"
          stroke="var(--hero-accent-line)"
          strokeWidth="1"
          strokeOpacity="0.65"
        />

        {/* Subtle structural axis lines */}
        <line
          x1="540"
          y1="0"
          x2="1120"
          y2="760"
          stroke="var(--hero-line)"
          strokeWidth="1"
        />
        <line
          x1="640"
          y1="340"
          x2="1200"
          y2="340"
          stroke="var(--hero-line)"
          strokeWidth="1"
        />

        {/* Minimal registration crosshairs */}
        <g stroke="var(--hero-accent-line)" strokeWidth="1">
          <path d="M742 144 V160 M734 152 H750" />
          <path d="M1112 144 V160 M1104 152 H1120" />
          <path d="M930 44 V56 M924 50 H936" />
        </g>
      </svg>

      {/* Bottom edge blend into page background */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

const ARCHITECTURE_LAYERS = [
  {
    code: "L1",
    title: "Web & Client Interfaces",
    detail: "Responsive websites, portals, and operational frontends",
    Icon: Layers,
  },
  {
    code: "L2",
    title: "Application & Workflow Logic",
    detail: "Custom business rules, API integrations, and automation",
    Icon: Workflow,
  },
  {
    code: "L3",
    title: "Structured Data & Reporting",
    detail: "Reliable databases, dashboards, and clear auditability",
    Icon: Server,
  },
  {
    code: "L4",
    title: "Continuity & Maintenance",
    detail: "Security updates, backups, monitoring, and post-launch care",
    Icon: ShieldCheck,
  },
] as const;

/**
 * Restrained right-column technical diagram illustrating system structure
 * without inventing metrics, client dashboards, or gaming-HUD visuals.
 */
export function HeroArchitecturePanel() {
  return (
    <div className="relative rounded-xl border border-border bg-surface/90 p-5 shadow-sm backdrop-blur-xs sm:p-6">
      {/* Subtle top accent rule */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent-border to-transparent"
      />

      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            System Architecture View
          </p>
          <p className="mt-0.5 text-sm font-medium text-foreground">
            End-to-End Solution Structure
          </p>
        </div>
        <span className="rounded border border-border bg-surface-elevated px-2 py-1 font-mono text-[11px] text-muted">
          Modular
        </span>
      </div>

      <ol className="mt-4 space-y-2.5">
        {ARCHITECTURE_LAYERS.map(({ code, title, detail, Icon }) => (
          <li
            key={code}
            className="flex items-start gap-3.5 rounded-lg border border-border/80 bg-background/60 p-3 transition-colors hover:border-accent-border"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
              <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">{title}</p>
                <span className="font-mono text-[11px] text-muted">{code}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                {detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5 text-[11px] text-muted">
        <span className="font-mono uppercase tracking-wider">
          Scoped to operational needs
        </span>
        <span className="font-mono text-accent">Build · Integrate · Maintain</span>
      </div>
    </div>
  );
}
