import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import {
  ServiceHeroVisual,
  ServicesSubtleBackdrop,
} from "@/components/services/ServiceVisuals";
import {
  RelatedServicesSection,
  SERVICE_ICON_MAP,
  ServiceBreadcrumbs,
  ServiceClosingCta,
} from "@/components/services/ServiceShared";
import type { ServiceDetailContent } from "@/lib/services-content";

interface ServiceDetailViewProps {
  service: ServiceDetailContent;
}

function ServiceDetailHero({ service }: ServiceDetailViewProps) {
  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <section className="relative overflow-hidden border-b border-border py-14 sm:py-20 lg:py-24">
      <ServicesSubtleBackdrop />

      <Container className="relative z-10 space-y-8">
        <ServiceBreadcrumbs currentLabel={service.title} />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/85 px-3.5 py-1.5">
              <Icon
                className="h-3.5 w-3.5 text-accent"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                {service.eyebrow}
              </span>
            </div>

            <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
              {service.heroHeading}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {service.heroLead}
            </p>

            <div className="border-l-2 border-accent-border pl-4">
              <p className="max-w-lg text-xs leading-relaxed text-muted sm:text-sm">
                {service.scopeNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ButtonLink href="/contact" variant="primary" size="lg">
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">
                All Services
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceHeroVisual slug={service.slug} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function AudienceAndBenefitsSection({ service }: ServiceDetailViewProps) {
  return (
    <Section bordered>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Suitable For
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Who this service fits best
              </h2>
            </div>

            <ul className="divide-y divide-border border-t border-border">
              {service.suitableFor.map((item) => (
                <li key={item.group} className="space-y-1 py-4">
                  <p className="text-sm font-semibold text-foreground sm:text-base">
                    {item.group}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.context}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Practical Value
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                What a well-scoped engagement improves
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {service.practicalBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {benefit.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Web Development Body                                                    */
/* -------------------------------------------------------------------------- */
function WebDevelopmentBody({ service }: ServiceDetailViewProps) {
  return (
    <>
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              The Problem &amp; Purpose
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.problemHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {service.problemIntro}
            </p>
            <div className="rounded-xl border border-border bg-surface-subtle p-5">
              <h3 className="text-sm font-semibold text-foreground">
                {service.provisionHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.provisionBody}
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {service.problemPoints.map((point, i) => (
              <div
                key={point.title}
                className="space-y-2.5 border-t-2 border-border pt-5"
              >
                <span className="font-mono text-xs text-accent">
                  0{i + 1}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capability Tracks */}
      <Section bordered className="bg-surface-subtle/55">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Capabilities &amp; Deliverables
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Web development capabilities across project types
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {service.capabilitiesNote}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {service.capabilityGroups?.map((group) => (
              <div
                key={group.groupTitle}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
              >
                <div className="space-y-4">
                  <div className="space-y-1.5 border-b border-border pb-4">
                    <h3 className="text-base font-semibold text-foreground">
                      {group.groupTitle}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      {group.groupNote}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Approach */}
      <Section bordered>
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Delivery Approach
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.approachHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {service.approachIntro}
            </p>
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.approachSteps.map((step) => (
              <li
                key={step.step}
                className="space-y-2.5 border-t border-border pt-5"
              >
                <span className="font-mono text-xs text-accent">
                  Step {step.step}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <AudienceAndBenefitsSection service={service} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Custom Software Body                                                    */
/* -------------------------------------------------------------------------- */
function CustomSoftwareBody({ service }: ServiceDetailViewProps) {
  return (
    <>
      {/* Side-by-side operational friction vs purpose-built software */}
      <Section>
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Operational Context
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.problemHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {service.problemIntro}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Common Operational Bottlenecks
              </p>
              <div className="mt-5 divide-y divide-border">
                {service.problemPoints.map((point) => (
                  <div key={point.title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-accent-border bg-surface-subtle p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {service.provisionHeading}
                </p>
                <h3 className="text-xl font-semibold text-foreground">
                  Purpose-built tools shaped around real requirements
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.provisionBody}
                </p>
              </div>

              <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted">
                {service.capabilitiesNote}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Capabilities Ledger */}
      <Section bordered className="bg-surface-subtle/55">
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Capabilities &amp; Deliverables
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Types of custom software and operational tools we build
            </h2>
          </div>

          <ul className="grid gap-x-10 gap-y-0 divide-y divide-border border-y border-border md:grid-cols-2">
            {service.capabilities.map((cap, idx) => (
              <li
                key={cap}
                className="flex items-center gap-3.5 py-4 text-sm text-foreground sm:text-base"
              >
                <span className="font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Staged Engineering Approach */}
      <Section bordered>
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Scoped Delivery
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.approachHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {service.approachIntro}
            </p>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {service.approachSteps.map((step) => (
              <li
                key={step.step}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <span className="inline-flex rounded border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-xs text-accent">
                  Stage {step.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <AudienceAndBenefitsSection service={service} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Automation & Integrations Body                                          */
/* -------------------------------------------------------------------------- */
function AutomationIntegrationsBody({ service }: ServiceDetailViewProps) {
  return (
    <>
      <Section>
        <Container className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-2.5 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Manual Friction
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {service.problemHeading}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted sm:text-base lg:col-span-6">
              {service.problemIntro}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.problemPoints.map((point, idx) => (
              <div
                key={point.title}
                className="space-y-2 border-t border-border pt-5"
              >
                <span className="font-mono text-xs text-accent">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Representative Workflow Patterns */}
          <div className="space-y-6 pt-4">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Illustrative Workflow Structures
              </p>
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {service.provisionHeading}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {service.provisionBody}
              </p>
            </div>

            <div className="space-y-4">
              {service.workflowPatterns?.map((pattern) => (
                <div
                  key={pattern.label}
                  className="rounded-xl border border-border bg-surface p-5 sm:p-6"
                >
                  <p className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
                    {pattern.label}
                  </p>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border border-border bg-background/65 p-3.5">
                      <span className="font-mono text-[11px] uppercase text-muted">
                        1. Trigger / Source
                      </span>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {pattern.trigger}
                      </p>
                    </div>
                    <div className="rounded-lg border border-accent-border bg-background/65 p-3.5">
                      <span className="font-mono text-[11px] uppercase text-accent">
                        2. Validation &amp; Logic
                      </span>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {pattern.process}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-background/65 p-3.5">
                      <span className="font-mono text-[11px] uppercase text-muted">
                        3. Connected Result
                      </span>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        {pattern.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Capabilities & Evaluation Process */}
      <Section bordered className="bg-surface-subtle/55">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Technical Scope
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Automation &amp; integration capabilities
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {service.capabilitiesNote}
            </p>
            <ul className="grid gap-2.5 pt-1">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Implementation Method
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {service.approachHeading}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {service.approachIntro}
              </p>
            </div>

            <ol className="divide-y divide-border rounded-xl border border-border bg-surface px-6">
              {service.approachSteps.map((step) => (
                <li key={step.step} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">
                      {step.step}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <AudienceAndBenefitsSection service={service} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Business Systems & Data Solutions Body                                  */
/* -------------------------------------------------------------------------- */
function BusinessSystemsDataBody({ service }: ServiceDetailViewProps) {
  const dataLayers = [
    {
      stage: "Layer 01",
      name: "Structure & Organize",
      summary:
        "Replace ad-hoc sheets and inconsistent naming with a clear schema for sales, stock, customers, or operations.",
    },
    {
      stage: "Layer 02",
      name: "Capture & Process",
      summary:
        "Use validated input tools, clean imports, and automated calculations so records stay accurate as teams work.",
    },
    {
      stage: "Layer 03",
      name: "Surface & Review",
      summary:
        "Build readable reporting views, filterable tables, and operational dashboards focused on real management questions.",
    },
  ] as const;

  return (
    <>
      <Section>
        <Container className="space-y-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Information Challenges
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {service.problemHeading}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {service.problemIntro}
              </p>
            </div>

            <div className="divide-y divide-border border-t border-border lg:col-span-7">
              {service.problemPoints.map((point, idx) => (
                <div key={point.title} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {point.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-sm leading-relaxed text-muted">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Layer Data Progression */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                What We Provide
              </p>
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {service.provisionHeading}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {service.provisionBody}
              </p>
            </div>

            <div className="mt-8 grid gap-6 border-t border-border pt-6 md:grid-cols-3">
              {dataLayers.map((layer) => (
                <div key={layer.stage} className="space-y-2">
                  <span className="font-mono text-xs text-accent">
                    {layer.stage}
                  </span>
                  <h4 className="text-base font-semibold text-foreground">
                    {layer.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">
                    {layer.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Capabilities & Approach */}
      <Section bordered className="bg-surface-subtle/55">
        <Container className="space-y-12">
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Capabilities &amp; Deliverables
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Data organization, tracking, and reporting capabilities
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {service.capabilitiesNote}
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground"
                >
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 border-t border-border pt-10">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Process
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {service.approachHeading}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {service.approachIntro}
              </p>
            </div>

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.approachSteps.map((step) => (
                <li
                  key={step.step}
                  className="space-y-2 border-t-2 border-border pt-4"
                >
                  <span className="font-mono text-xs text-accent">
                    Step {step.step}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <AudienceAndBenefitsSection service={service} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Website Maintenance & Technical Support Body                            */
/* -------------------------------------------------------------------------- */
function MaintenanceSupportBody({ service }: ServiceDetailViewProps) {
  return (
    <>
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Post-Launch Reality
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.problemHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {service.problemIntro}
            </p>
            <p className="pt-2 text-sm leading-relaxed text-muted">
              {service.provisionBody}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {service.problemPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capabilities + Agreed Maintenance Tiers & Scope Boundary */}
      <Section bordered className="bg-surface-subtle/55">
        <Container className="space-y-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Upkeep &amp; Assistance
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Maintenance &amp; support capabilities
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {service.capabilitiesNote}
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-7">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 border-b border-border pb-3 text-sm text-foreground"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.maintenanceArrangements && (
            <div className="space-y-6 border-t border-border pt-10">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Support Structures
                </p>
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                  Maintenance arrangements tailored by agreement
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Ongoing care can be structured around three general levels,
                  with exact frequency, included allowance, response windows,
                  and fees defined per website.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                {service.maintenanceArrangements.map((tier, idx) => (
                  <div
                    key={tier.tier}
                    className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
                  >
                    <div className="space-y-2.5">
                      <span className="font-mono text-xs text-accent">
                        Tier 0{idx + 1}
                      </span>
                      <h4 className="text-base font-semibold text-foreground">
                        {tier.tier}
                      </h4>
                      <p className="text-xs font-medium text-foreground/80">
                        {tier.focus}
                      </p>
                      <p className="pt-1 text-sm leading-relaxed text-muted">
                        {tier.typicalInclusion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {service.scopeBoundaryNote && (
                <div className="rounded-xl border border-accent-border bg-surface p-5 text-xs leading-relaxed text-muted sm:text-sm">
                  {service.scopeBoundaryNote}
                </div>
              )}
            </div>
          )}
        </Container>
      </Section>

      {/* Onboarding & Care Approach */}
      <Section bordered>
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Onboarding &amp; Routine Care
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {service.approachHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {service.approachIntro}
            </p>
          </div>

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.approachSteps.map((step) => (
              <li
                key={step.step}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <span className="font-mono text-xs text-accent">
                  {step.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <AudienceAndBenefitsSection service={service} />
    </>
  );
}

export function ServiceDetailPageView({ service }: ServiceDetailViewProps) {
  return (
    <>
      <ServiceDetailHero service={service} />

      {service.slug === "web-development" && (
        <WebDevelopmentBody service={service} />
      )}
      {service.slug === "custom-software" && (
        <CustomSoftwareBody service={service} />
      )}
      {service.slug === "automation-integrations" && (
        <AutomationIntegrationsBody service={service} />
      )}
      {service.slug === "business-systems-data" && (
        <BusinessSystemsDataBody service={service} />
      )}
      {service.slug === "maintenance-support" && (
        <MaintenanceSupportBody service={service} />
      )}

      <RelatedServicesSection relatedSlugs={service.relatedSlugs} />

      <ServiceClosingCta
        heading={service.ctaHeading}
        description={service.ctaDescription}
        showOverviewBackLink
      />
    </>
  );
}
