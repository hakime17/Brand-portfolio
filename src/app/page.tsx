import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import {
  HeroArchitecturePanel,
  HeroBackdrop,
} from "@/components/home/HeroVisual";
import { ProjectPreviewArt } from "@/components/home/ProjectPreviewArt";
import {
  FEATURED_INSIGHT_PLACEHOLDER,
  FEATURED_PROJECT_PLACEHOLDERS,
  HOME_SERVICES,
  HOW_WE_WORK_PREVIEW,
  type ServiceIconKey,
} from "@/lib/home-content";
import { SITE_PLACEHOLDERS } from "@/lib/site-config";

const SERVICE_ICONS: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  layers: Layers,
  workflow: Workflow,
  database: Database,
  shield: ShieldCheck,
};

const HERO_SCOPE_ITEMS = [
  "Web Development",
  "Custom Software",
  "Automation & APIs",
  "Data & Dashboards",
  "Maintenance & Support",
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-22 lg:py-28">
        <HeroBackdrop />

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 backdrop-blur-xs">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Software &amp; Technology Solutions
                </span>
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
                Practical software built to solve real operational problems.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                We design, build, and maintain dependable websites, tailored
                applications, automated workflows, and business data tools—helping
                businesses, startups, and founders turn ideas and bottlenecks
                into clear, working systems.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <ButtonLink href="/projects" variant="primary" size="lg">
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary" size="lg">
                  Start a Project
                </ButtonLink>
              </div>

              <div className="border-t border-border/80 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Core Service Scope
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {HERO_SCOPE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface/75 px-2.5 py-1 text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroArchitecturePanel />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Services Overview */}
      <Section id="services">
        <Container className="space-y-10 sm:space-y-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                01 · Services
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Software services structured around business needs
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Focused engineering for launching new digital products,
                streamlining internal operations, and keeping existing systems
                dependable.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View all services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.icon];
              const gridSpan =
                idx < 3
                  ? "lg:col-span-2"
                  : idx === 4
                    ? "md:col-span-2 lg:col-span-3"
                    : "lg:col-span-3";

              return (
                <article
                  key={service.slug}
                  className={`group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent-border hover:bg-surface-elevated ${gridSpan}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-accent">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-xs text-muted">
                        {service.index}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border pt-4">
                    <ul className="flex flex-wrap gap-1.5">
                      {service.focusAreas.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-border bg-background/70 px-2 py-0.5 text-[11px] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-colors group-hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-5 sm:flex-row sm:items-center sm:px-6">
            <p className="text-sm text-muted">
              <span className="font-medium text-foreground">
                Not sure which solution fits?
              </span>{" "}
              Tell us about the operational problem or idea you have in mind and
              we will help scope a practical direction.
            </p>
            <ButtonLink
              href="/contact"
              variant="secondary"
              size="sm"
              className="shrink-0"
            >
              Discuss Your Idea
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* 3. Featured Projects (Admin-Controlled Placeholders) */}
      <Section id="projects" bordered className="bg-surface-subtle/55">
        <Container className="space-y-10 sm:space-y-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                02 · Selected Work
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured projects &amp; case studies
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Selected slots controlled from the private dashboard. Entries
                below are clearly marked placeholders illustrating client work
                versus prototypes.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>View all projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECT_PLACEHOLDERS.map((project, idx) => (
              <article
                key={project.slug}
                className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-accent-border ${
                  idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <ProjectPreviewArt
                  variant={project.variant}
                  index={project.index}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-[11px] text-accent">
                        {project.workTypeBadge}
                      </span>
                      <span className="text-xs text-muted">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted">
                      {project.problemSummary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-muted">
                        {project.placeholderNotice}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium text-foreground transition-colors group-hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Case study</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. How We Work Preview */}
      <Section id="how-we-work" bordered>
        <Container className="space-y-10 sm:space-y-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                03 · Process
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                A transparent, straightforward way of working
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Clear stages from initial discussion through deployment and
                optional post-launch maintenance—structured around practical
                communication rather than unnecessary overhead.
              </p>
            </div>

            <Link
              href="/how-we-work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Full 7-step process</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK_PREVIEW.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
              >
                <div className="space-y-3">
                  <span className="inline-flex rounded border border-accent-border bg-accent-subtle px-2.5 py-1 font-mono text-xs text-accent">
                    {step.number}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 5. Featured Insight (Knowledge Library Preview) */}
      <Section id="insights" bordered className="bg-surface-subtle/55">
        <Container className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                04 · Insights
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Practical notes on software &amp; business problem-solving
              </h2>
            </div>

            <Link
              href="/insights"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore Insights library</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <article className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent-border sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-9">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded border border-accent-border bg-accent-subtle px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>{FEATURED_INSIGHT_PLACEHOLDER.placeholderNotice}</span>
                  </span>
                  <span className="text-xs text-muted">
                    {FEATURED_INSIGHT_PLACEHOLDER.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
                  {FEATURED_INSIGHT_PLACEHOLDER.title}
                </h3>

                <p className="max-w-3xl text-sm leading-relaxed text-muted">
                  {FEATURED_INSIGHT_PLACEHOLDER.excerpt}
                </p>
              </div>

              <div className="flex lg:col-span-3 lg:justify-end">
                <ButtonLink
                  href={`/insights/${FEATURED_INSIGHT_PLACEHOLDER.slug}`}
                  variant="secondary"
                  size="md"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </article>
        </Container>
      </Section>

      {/* 6. Closing Project Invitation / CTA */}
      <Section id="start-a-project" bordered>
        <Container>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "var(--hero-glow-primary)" }}
            />
            <span
              aria-hidden="true"
              className="absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-accent-border"
            />
            <span
              aria-hidden="true"
              className="absolute right-4 bottom-4 h-3.5 w-3.5 border-b border-r border-accent-border"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  05 · Start a Project
                </p>
                <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Have a business workflow to streamline, a website to launch,
                  or a software idea to build?
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  Share a short description of the problem or goal. Whether you
                  need a new system or ongoing maintenance for an existing
                  website, we will respond with clear next steps.
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-muted">
                  <span>Email: {SITE_PLACEHOLDERS.contactEmail}</span>
                  <span>WhatsApp: {SITE_PLACEHOLDERS.whatsappLabel}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/how-we-work" variant="secondary" size="lg">
                  How We Work
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
