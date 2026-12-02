import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import type { ServiceIconKey } from "@/lib/home-content";
import {
  SERVICES_OVERVIEW_ITEMS,
  type ServiceSlug,
} from "@/lib/services-content";
import { SITE_PLACEHOLDERS } from "@/lib/site-config";

export const SERVICE_ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  layers: Layers,
  workflow: Workflow,
  database: Database,
  shield: ShieldCheck,
};

interface ServiceBreadcrumbsProps {
  currentLabel?: string;
}

export function ServiceBreadcrumbs({ currentLabel }: ServiceBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            href="/"
            className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-muted/70" />
        </li>
        {currentLabel ? (
          <>
            <li>
              <Link
                href="/services"
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-muted/70" />
            </li>
            <li aria-current="page" className="font-medium text-foreground">
              {currentLabel}
            </li>
          </>
        ) : (
          <li aria-current="page" className="font-medium text-foreground">
            Services
          </li>
        )}
      </ol>
    </nav>
  );
}

interface RelatedServicesSectionProps {
  relatedSlugs: readonly [ServiceSlug, ServiceSlug];
}

export function RelatedServicesSection({
  relatedSlugs,
}: RelatedServicesSectionProps) {
  const relatedItems = relatedSlugs
    .map((slug) => SERVICES_OVERVIEW_ITEMS.find((item) => item.slug === slug))
    .filter((item): item is (typeof SERVICES_OVERVIEW_ITEMS)[number] =>
      Boolean(item)
    );

  return (
    <Section bordered className="bg-surface-subtle/55">
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Connected Capabilities
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Related services
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All services overview</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {relatedItems.map((item) => {
            const Icon = SERVICE_ICON_MAP[item.icon];
            return (
              <article
                key={item.slug}
                className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent-border hover:bg-surface-elevated"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-accent">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-mono text-xs text-muted">
                      Service {item.index}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.overviewDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-foreground transition-colors group-hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>Explore {item.shortTitle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

interface ServiceClosingCtaProps {
  eyebrow?: string;
  heading: string;
  description: string;
  showOverviewBackLink?: boolean;
}

export function ServiceClosingCta({
  eyebrow = "Start a Conversation",
  heading,
  description,
  showOverviewBackLink = true,
}: ServiceClosingCtaProps) {
  return (
    <Section bordered>
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
            style={{ background: "var(--hero-glow-primary)" }}
          />
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-accent-border"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 h-3.5 w-3.5 border-b border-r border-accent-border"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {eyebrow}
              </p>
              <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {heading}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {description}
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
              {showOverviewBackLink && (
                <ButtonLink href="/services" variant="secondary" size="lg">
                  All Services
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
