import Link from "next/link";
import { PRIMARY_NAV_LINKS, SITE_PLACEHOLDERS } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-subtle">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-surface font-mono text-xs text-accent">
                {SITE_PLACEHOLDERS.brandMonogram}
              </span>
              <span>{SITE_PLACEHOLDERS.brandName}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {SITE_PLACEHOLDERS.tagline}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {PRIMARY_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Direct Contact
            </h2>
            <ul className="space-y-2 text-sm text-muted">
              <li>Email: {SITE_PLACEHOLDERS.contactEmail}</li>
              <li>WhatsApp: {SITE_PLACEHOLDERS.whatsappLabel}</li>
              <li>Location: {SITE_PLACEHOLDERS.locationLabel}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_PLACEHOLDERS.brandName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-muted">
            Web Systems · Custom Software · Automation
          </p>
        </div>
      </Container>
    </footer>
  );
}
