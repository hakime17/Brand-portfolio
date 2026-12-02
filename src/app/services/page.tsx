import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import {
  ServicesOverviewVisual,
  ServicesSubtleBackdrop,
} from "@/components/services/ServiceVisuals";
import {
  SERVICE_ICON_MAP,
  ServiceBreadcrumbs,
  ServiceClosingCta,
} from "@/components/services/ServiceShared";
import {
  COMMON_PROBLEMS_SOLVED,
  SERVICE_DETAILS_BY_SLUG,
  SERVICES_OVERVIEW_ITEMS,
  SERVICES_PROCESS_PREVIEW,
} from "@/lib/services-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our software and technology services: web development, custom software, workflow automation, business data systems, and ongoing website maintenance.",
};

const SOLUTION_PRINCIPLES = [
  {
    number: "01",
    title: "Problem and workflow before technology",
    detail:
      "We start by clarifying what is slowing your business down, who uses the system, and what practical improvement looks like—before choosing frameworks or tools.",
  },
  {
    number: "02",
    title: "Right-sized scope and realistic boundaries",
    detail:
      "Not every challenge needs a complex custom platform. We recommend straightforward solutions where they fit, and stage larger requirements sensibly.",
  },
  {
    number: "03",
    title: "Built to remain understandable and maintainable",
    detail:
      "Clean structure, clear handover, and optional ongoing support ensure your website or internal tool remains usable long after initial delivery.",
  },
] as const;

export default function ServicesOverviewPage() {
  return (
    <>
      {/* Section A — Hero */}
      <section className="relative overflow-hidden border-b border-border py-14 sm:py-20 lg:py-24">
        <ServicesSubtleBackdrop />

        <Container className="relative z-10 space-y-8">
          <ServiceBreadcrumbs />

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Services &amp; Capabilities
              </p>

              <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
                Practical digital solutions for business, operational, and
                technical needs.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Whether you need a credible business website, software built
                around a specific internal workflow, connected tools that cut
                repetitive manual work, clearer operational data, or dependable
                website upkeep—each service is structured around real-world
                utility.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="#service-directory"
                  variant="secondary"
                  size="lg"
                >
                  Browse Service Directory
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ServicesOverviewVisual />
            </div>
          </div>
        </Container>
      </section>

      {/* Section B — Service Directory */}
      <Section id="service-directory">
        <Container className="space-y-10 sm:space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              01 · Service Directory
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Five focused service areas
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Select any service area below to review the specific problems it
              addresses, typical deliverables, how projects are approached, and
              who it is best suited for.
            </p>
          </div>

          <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
            {SERVICES_OVERVIEW_ITEMS.map((service) => {
              const Icon = SERVICE_ICON_MAP[service.icon];
              return (
                <article
                  key={service.slug}
                  className="group grid gap-6 p-6 transition-colors duration-200 hover:bg-surface-elevated/60 sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-accent">
                          <Icon
                            className="h-5 w-5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="font-mono text-xs uppercase tracking-wider text-accent">
                          Service {service.index}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        <Link
                          href={`/services/${service.slug}`}
                          className="rounded-sm transition-colors group-hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {service.title}
                        </Link>
                      </h3>

                      <p className="text-sm font-medium text-foreground/85">
                        {service.tagline}
                      </p>
                    </div>

                    <div className="pt-1">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>View {service.shortTitle} details</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-7">
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {service.overviewDescription}
                    </p>

                    <div className="border-l-2 border-accent-border pl-4">
                      <p className="text-xs leading-relaxed text-muted sm:text-sm">
                        <span className="font-medium text-foreground">
                          Problem focus:{" "}
                        </span>
                        {service.problemFocus}
                      </p>
                    </div>

                    <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-muted sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Section C — Problems We Help Solve */}
      <Section id="problems-we-solve" bordered className="bg-surface-subtle/55">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                02 · Operational Challenges
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Common problems we help address
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Clients rarely start by asking for a specific programming
                framework. Most engagements begin with a practical operational,
                communication, or maintenance problem that needs a dependable
                fix.
              </p>
            </div>

            <div className="divide-y divide-border border-t border-border lg:col-span-8">
              {COMMON_PROBLEMS_SOLVED.map((problem) => (
                <div
                  key={problem.code}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-accent">
                        {problem.code}
                      </span>
                      <h3 className="text-base font-semibold text-foreground">
                        {problem.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2.5 sm:col-span-7">
                    <p className="text-sm leading-relaxed text-muted">
                      {problem.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {problem.relevantServiceSlugs.map((slug) => {
                        const target = SERVICE_DETAILS_BY_SLUG[slug];
                        return (
                          <Link
                            key={slug}
                            href={`/services/${slug}`}
                            className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <span>{target.shortTitle}</span>
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Section D — Our Approach to Solutions */}
      <Section id="solution-approach" bordered>
        <Container className="space-y-10 sm:space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              03 · Solution Philosophy
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Technology chosen to serve the problem—not for its own sake
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Before recommending an architecture, toolset, or build scope, we
              focus on understanding your actual operational context, workflow,
              budget/timeline constraints, and business objectives.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {SOLUTION_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="space-y-3 border-t-2 border-border pt-5"
              >
                <span className="font-mono text-xs text-accent">
                  Principle {item.number}
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section E — How We Work Preview */}
      <Section id="how-we-work-preview" bordered className="bg-surface-subtle/55">
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                04 · Working Progression
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                How engagements progress from discussion to delivery
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                A concise preview of how projects move forward cleanly, keeping
                scope and expectations clear at each step.
              </p>
            </div>

            <Link
              href="/how-we-work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>How We Work page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES_PROCESS_PREVIEW.map((item) => (
              <li
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex rounded border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-xs text-accent">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Section F — Closing CTA */}
      <ServiceClosingCta
        eyebrow="05 · Discuss Your Requirements"
        heading="Not sure which service category fits your idea or problem yet?"
        description="You do not need a finished technical specification to start a conversation. Explain what you are trying to build, fix, or streamline, and we will help identify the most practical direction."
        showOverviewBackLink={false}
      />
    </>
  );
}
