import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Section>
      <Container className="flex flex-col items-center py-8 text-center sm:py-16">
        <p
          aria-hidden="true"
          className="bg-gradient-to-b from-foreground to-border bg-clip-text text-7xl font-semibold tracking-tight text-transparent sm:text-9xl"
        >
          404
        </p>
        <div className="mt-6 w-full max-w-md rounded-xl border border-border bg-surface/90 p-6 sm:p-8">
          <h1 className="text-xl font-semibold text-foreground sm:text-2xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The page you requested doesn&apos;t exist or hasn&apos;t been built yet.
          </p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/" variant="secondary" size="md">
              Back to homepage
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
