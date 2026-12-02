import type { ServiceSlug } from "@/lib/services-content";

/**
 * Restrained architectural backdrop shared lightly behind service hero headers.
 * Adapts to Dark and Light themes via semantic CSS variables.
 */
export function ServicesSubtleBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute -top-28 right-[-6%] h-[360px] w-[480px] rounded-full blur-3xl"
        style={{ background: "var(--hero-glow-primary)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--hero-grid) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 75% 38%, #000 18%, rgba(0,0,0,0.3) 55%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 75% 38%, #000 18%, rgba(0,0,0,0.3) 55%, transparent 90%)",
        }}
      />
    </div>
  );
}

/**
 * Overview Hero Composition — shows how the 5 service areas connect around
 * practical business requirements rather than existing in isolation.
 */
export function ServicesOverviewVisual() {
  const nodes = [
    { code: "01", name: "Web Development", role: "Visibility & customer experience" },
    { code: "02", name: "Custom Software", role: "Tailored operational workflows" },
    { code: "03", name: "Automation & APIs", role: "Connected systems & less re-entry" },
    { code: "04", name: "Systems & Data", role: "Organized records & reporting" },
    { code: "05", name: "Maintenance & Care", role: "Ongoing updates & reliability" },
  ] as const;

  return (
    <div className="relative rounded-xl border border-border bg-surface/95 p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-border to-transparent"
      />
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Service Map
          </p>
          <p className="mt-0.5 text-sm font-medium text-foreground">
            Connected Capabilities
          </p>
        </div>
        <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
          01 — 05
        </span>
      </div>

      <div className="relative mt-4 space-y-2">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-[19px] top-4 w-px bg-border"
        />
        {nodes.map((node) => (
          <div
            key={node.code}
            className="relative flex items-center justify-between gap-3 rounded-lg border border-border/80 bg-background/65 px-3 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-accent-border bg-surface font-mono text-[11px] text-accent">
                {node.code}
              </span>
              <span className="truncate text-xs font-medium text-foreground sm:text-sm">
                {node.name}
              </span>
            </div>
            <span className="hidden shrink-0 text-xs text-muted sm:inline">
              {node.role}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-muted">
        Engage a single service or combine capabilities in planned stages.
      </p>
    </div>
  );
}

interface ServiceHeroVisualProps {
  slug: ServiceSlug;
}

/**
 * Service-specific SVG technical schematic tailored to each of the 5 services.
 * Purely local SVG + semantic CSS tokens (works cleanly in Dark and Light modes).
 */
export function ServiceHeroVisual({ slug }: ServiceHeroVisualProps) {
  if (slug === "web-development") {
    return (
      <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-muted">
          <span className="uppercase tracking-wider text-accent">
            Responsive Experience Structure
          </span>
          <span>Desktop · Mobile</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 250"
            fill="none"
            className="h-auto w-full"
          >
            {/* Desktop viewport frame */}
            <rect
              x="14"
              y="16"
              width="278"
              height="204"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <line
              x1="14"
              y1="42"
              x2="292"
              y2="42"
              stroke="var(--border)"
            />
            <circle cx="28" cy="29" r="3" fill="var(--accent)" />
            <rect x="38" y="26" width="46" height="6" rx="3" fill="var(--border-strong)" />
            <rect x="234" y="24" width="44" height="10" rx="3" stroke="var(--accent-border)" />

            {/* Hero wireframe block */}
            <rect x="30" y="58" width="136" height="10" rx="3" fill="var(--foreground)" fillOpacity="0.82" />
            <rect x="30" y="74" width="112" height="10" rx="3" fill="var(--foreground)" fillOpacity="0.82" />
            <rect x="30" y="92" width="144" height="6" rx="3" fill="var(--muted)" fillOpacity="0.55" />
            <rect x="30" y="103" width="124" height="6" rx="3" fill="var(--muted)" fillOpacity="0.55" />
            <rect x="30" y="118" width="58" height="14" rx="4" fill="var(--accent)" fillOpacity="0.8" />
            <rect x="94" y="118" width="52" height="14" rx="4" stroke="var(--border-strong)" />

            {/* Right visual slot */}
            <rect
              x="192"
              y="56"
              width="84"
              height="78"
              rx="6"
              fill="var(--surface-elevated)"
              stroke="var(--accent-border)"
            />
            <line x1="204" y1="76" x2="264" y2="76" stroke="var(--border-strong)" />
            <line x1="204" y1="94" x2="252" y2="94" stroke="var(--border)" />
            <line x1="204" y1="112" x2="260" y2="112" stroke="var(--border)" />

            {/* Lower structured content grid */}
            <rect x="30" y="150" width="76" height="54" rx="5" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="115" y="150" width="76" height="54" rx="5" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="200" y="150" width="76" height="54" rx="5" fill="var(--surface-elevated)" stroke="var(--border)" />

            {/* Mobile viewport frame overlapping cleanly on right */}
            <rect
              x="310"
              y="44"
              width="96"
              height="190"
              rx="10"
              fill="var(--surface)"
              stroke="var(--accent-border)"
            />
            <line x1="310" y1="68" x2="406" y2="68" stroke="var(--border)" />
            <rect x="322" y="53" width="28" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="384" y="52" width="10" height="8" rx="2" stroke="var(--border-strong)" />
            <rect x="322" y="82" width="68" height="8" rx="3" fill="var(--foreground)" fillOpacity="0.8" />
            <rect x="322" y="95" width="54" height="8" rx="3" fill="var(--foreground)" fillOpacity="0.8" />
            <rect x="322" y="110" width="70" height="5" rx="2.5" fill="var(--muted)" fillOpacity="0.5" />
            <rect x="322" y="124" width="72" height="13" rx="4" fill="var(--accent)" fillOpacity="0.8" />
            <rect x="322" y="148" width="72" height="32" rx="5" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="322" y="188" width="72" height="32" rx="5" fill="var(--surface-elevated)" stroke="var(--border)" />
          </svg>
        </div>
        <figcaption className="mt-3 text-xs text-muted">
          Structured page hierarchy, clear inquiry paths, and responsive adaptation across screen widths.
        </figcaption>
      </figure>
    );
  }

  if (slug === "custom-software") {
    return (
      <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-muted">
          <span className="uppercase tracking-wider text-accent">
            Modular Application Structure
          </span>
          <span>Workflow-Scoped</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 250"
            fill="none"
            className="h-auto w-full"
          >
            {/* Central Core */}
            <rect
              x="136"
              y="78"
              width="148"
              height="94"
              rx="8"
              fill="var(--surface)"
              stroke="var(--accent-border)"
            />
            <rect x="154" y="96" width="52" height="7" rx="3.5" fill="var(--accent)" fillOpacity="0.8" />
            <rect x="154" y="112" width="112" height="8" rx="3" fill="var(--foreground)" fillOpacity="0.78" />
            <rect x="154" y="128" width="94" height="6" rx="3" fill="var(--muted)" fillOpacity="0.55" />
            <rect x="154" y="142" width="78" height="6" rx="3" fill="var(--muted)" fillOpacity="0.45" />

            {/* Left Module: Roles & Intake */}
            <rect
              x="16"
              y="32"
              width="94"
              height="72"
              rx="7"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <rect x="28" y="48" width="44" height="6" rx="3" fill="var(--accent)" fillOpacity="0.65" />
            <rect x="28" y="62" width="68" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="28" y="76" width="54" height="7" rx="3" fill="var(--border)" />

            {/* Bottom-Left Module: Inventory / Records */}
            <rect
              x="16"
              y="146"
              width="94"
              height="72"
              rx="7"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <rect x="28" y="162" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.65" />
            <rect x="28" y="176" width="68" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="28" y="190" width="58" height="7" rx="3" fill="var(--border)" />

            {/* Top-Right Module: Business Rules */}
            <rect
              x="310"
              y="32"
              width="94"
              height="72"
              rx="7"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <rect x="322" y="48" width="48" height="6" rx="3" fill="var(--accent)" fillOpacity="0.65" />
            <rect x="322" y="62" width="68" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="322" y="76" width="52" height="7" rx="3" fill="var(--border)" />

            {/* Bottom-Right Module: Reports & Exports */}
            <rect
              x="310"
              y="146"
              width="94"
              height="72"
              rx="7"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <rect x="322" y="162" width="50" height="6" rx="3" fill="var(--accent)" fillOpacity="0.65" />
            <rect x="322" y="176" width="68" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="322" y="190" width="60" height="7" rx="3" fill="var(--border)" />

            {/* Connectors */}
            <path
              d="M110 68 H124 V106 H136 M110 182 H124 V144 H136 M284 106 H296 V68 H310 M284 144 H296 V182 H310"
              stroke="var(--accent)"
              strokeOpacity="0.7"
              strokeWidth="1.25"
            />
          </svg>
        </div>
        <figcaption className="mt-3 text-xs text-muted">
          Cohesive domain modules—permissions, workflow rules, structured records, and operational reporting.
        </figcaption>
      </figure>
    );
  }

  if (slug === "automation-integrations") {
    return (
      <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-muted">
          <span className="uppercase tracking-wider text-accent">
            Event &amp; API Integration Flow
          </span>
          <span>Trigger → Sync</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 250"
            fill="none"
            className="h-auto w-full"
          >
            {/* Stage 1: Sources */}
            <rect x="16" y="42" width="102" height="68" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
            <rect x="28" y="58" width="44" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="28" y="72" width="76" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="28" y="85" width="58" height="6" rx="3" fill="var(--border)" />

            <rect x="16" y="140" width="102" height="68" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
            <rect x="28" y="156" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="28" y="170" width="74" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="28" y="183" width="60" height="6" rx="3" fill="var(--border)" />

            {/* Stage 2: Validation & API Router */}
            <rect x="158" y="68" width="104" height="114" rx="9" fill="var(--surface)" stroke="var(--accent-border)" />
            <circle cx="210" cy="106" r="15" stroke="var(--accent)" strokeWidth="1.25" />
            <circle cx="210" cy="106" r="4" fill="var(--accent)" />
            <rect x="176" y="134" width="68" height="7" rx="3.5" fill="var(--foreground)" fillOpacity="0.75" />
            <rect x="184" y="148" width="52" height="6" rx="3" fill="var(--muted)" fillOpacity="0.55" />

            {/* Stage 3: Synced Targets */}
            <rect x="302" y="42" width="102" height="68" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
            <rect x="314" y="58" width="48" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="314" y="72" width="76" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="314" y="85" width="62" height="6" rx="3" fill="var(--border)" />

            <rect x="302" y="140" width="102" height="68" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
            <rect x="314" y="156" width="56" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="314" y="170" width="72" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="314" y="183" width="54" height="6" rx="3" fill="var(--border)" />

            {/* Flow paths */}
            <path
              d="M118 76 H140 V110 H158 M118 174 H140 V140 H158 M262 110 H282 V76 H302 M262 140 H282 V174 H302"
              stroke="var(--accent)"
              strokeWidth="1.25"
              strokeDasharray="4 3"
            />
          </svg>
        </div>
        <figcaption className="mt-3 text-xs text-muted">
          Validated data flow connecting forms, internal tools, databases, and team notifications.
        </figcaption>
      </figure>
    );
  }

  if (slug === "business-systems-data") {
    return (
      <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-muted">
          <span className="uppercase tracking-wider text-accent">
            Structured Data &amp; Reporting View
          </span>
          <span>Schema → Clarity</span>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 250"
            fill="none"
            className="h-auto w-full"
          >
            {/* Outer reporting shell */}
            <rect
              x="18"
              y="20"
              width="384"
              height="210"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
            />
            <line x1="18" y1="50" x2="402" y2="50" stroke="var(--border)" />
            <rect x="34" y="31" width="78" height="8" rx="4" fill="var(--accent)" fillOpacity="0.75" />
            <rect x="318" y="29" width="68" height="12" rx="4" stroke="var(--border-strong)" />

            {/* Top 3 structured summary panels (abstract schematic bars only, zero fake numbers) */}
            <rect x="34" y="64" width="110" height="52" rx="6" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="46" y="76" width="44" height="6" rx="3" fill="var(--muted)" fillOpacity="0.6" />
            <rect x="46" y="92" width="76" height="10" rx="3" fill="var(--foreground)" fillOpacity="0.75" />

            <rect x="155" y="64" width="110" height="52" rx="6" fill="var(--surface-elevated)" stroke="var(--accent-border)" />
            <rect x="167" y="76" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.8" />
            <rect x="167" y="92" width="72" height="10" rx="3" fill="var(--foreground)" fillOpacity="0.75" />

            <rect x="276" y="64" width="110" height="52" rx="6" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="288" y="76" width="48" height="6" rx="3" fill="var(--muted)" fillOpacity="0.6" />
            <rect x="288" y="92" width="68" height="10" rx="3" fill="var(--foreground)" fillOpacity="0.75" />

            {/* Bottom left: Normalized table records */}
            <rect x="34" y="128" width="220" height="86" rx="6" fill="var(--surface-elevated)" stroke="var(--border)" />
            <line x1="34" y1="152" x2="254" y2="152" stroke="var(--border)" />
            <rect x="46" y="137" width="48" height="6" rx="3" fill="var(--accent)" fillOpacity="0.7" />
            <rect x="116" y="137" width="42" height="6" rx="3" fill="var(--muted)" fillOpacity="0.5" />
            <rect x="184" y="137" width="46" height="6" rx="3" fill="var(--muted)" fillOpacity="0.5" />

            <rect x="46" y="164" width="56" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="116" y="164" width="48" height="7" rx="3" fill="var(--border)" />
            <rect x="184" y="164" width="40" height="7" rx="3" stroke="var(--accent-border)" />

            <rect x="46" y="182" width="50" height="7" rx="3" fill="var(--border-strong)" />
            <rect x="116" y="182" width="54" height="7" rx="3" fill="var(--border)" />
            <rect x="184" y="182" width="40" height="7" rx="3" stroke="var(--border-strong)" />

            {/* Bottom right: Schematic comparative bars */}
            <rect x="266" y="128" width="120" height="86" rx="6" fill="var(--surface-elevated)" stroke="var(--border)" />
            <rect x="284" y="176" width="14" height="26" rx="2" fill="var(--border-strong)" />
            <rect x="308" y="160" width="14" height="42" rx="2" fill="var(--border-strong)" />
            <rect x="332" y="146" width="14" height="56" rx="2" fill="var(--accent)" fillOpacity="0.8" />
            <rect x="356" y="166" width="14" height="36" rx="2" fill="var(--border-strong)" />
          </svg>
        </div>
        <figcaption className="mt-3 text-xs text-muted">
          Consistent underlying records feeding filterable tables, tracking views, and clear summaries.
        </figcaption>
      </figure>
    );
  }

  // maintenance-support
  return (
    <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-muted">
        <span className="uppercase tracking-wider text-accent">
          Post-Launch Continuity Cycle
        </span>
        <span>Agreed Care</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated p-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 250"
          fill="none"
          className="h-auto w-full"
        >
          {/* Continuity ring */}
          <circle
            cx="210"
            cy="125"
            r="84"
            stroke="var(--border-strong)"
            strokeDasharray="5 4"
          />
          <circle
            cx="210"
            cy="125"
            r="46"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          {/* Shield check inside center */}
          <path
            d="M210 105 L224 111 V124 C224 134 218 141 210 145 C202 141 196 134 196 124 V111 L210 105 Z"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <path
            d="M204 124 L208 128 L217 119"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 4 Care Pillars at corners */}
          <rect x="20" y="28" width="112" height="54" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="32" y="42" width="46" height="6" rx="3" fill="var(--accent)" fillOpacity="0.75" />
          <rect x="32" y="56" width="82" height="7" rx="3" fill="var(--border-strong)" />

          <rect x="288" y="28" width="112" height="54" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="300" y="42" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.75" />
          <rect x="300" y="56" width="80" height="7" rx="3" fill="var(--border-strong)" />

          <rect x="20" y="168" width="112" height="54" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="32" y="182" width="56" height="6" rx="3" fill="var(--accent)" fillOpacity="0.75" />
          <rect x="32" y="196" width="76" height="7" rx="3" fill="var(--border-strong)" />

          <rect x="288" y="168" width="112" height="54" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
          <rect x="300" y="182" width="48" height="6" rx="3" fill="var(--accent)" fillOpacity="0.75" />
          <rect x="300" y="196" width="84" height="7" rx="3" fill="var(--border-strong)" />

          {/* Connecting lines to ring */}
          <line x1="132" y1="55" x2="162" y2="82" stroke="var(--accent-border)" />
          <line x1="288" y1="55" x2="258" y2="82" stroke="var(--accent-border)" />
          <line x1="132" y1="195" x2="162" y2="168" stroke="var(--accent-border)" />
          <line x1="288" y1="195" x2="258" y2="168" stroke="var(--accent-border)" />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-muted">
        Scheduled dependency upkeep, backup routines, security hygiene, and technical troubleshooting.
      </figcaption>
    </figure>
  );
}
