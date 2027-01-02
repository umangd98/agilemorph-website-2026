import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Comparison, CtaBand, Stages } from "@/components/site/blocks";
import { PageShell } from "@/components/site/PageShell";
import { Section, TermList } from "@/components/site/Section";
import { pageMetadata } from "@/lib/page-metadata";
import { ADOPTION, CAPABILITIES, DISCOVERY_AUDIT, FDE_EXPLAINER } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "How we work: Forward Deployed Engineering",
  description:
    "Forward Deployed Engineering, explained. Our engineers embed with your teams, build AI into the systems you already run, and stay until it's used.",
  path: "/how-we-work",
  share: "how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <PageShell>
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <Container>
          <h1 className="type-display max-w-4xl">What forward deployed engineering looks like</h1>
          <p className="type-lede mt-8 max-w-3xl text-ink-muted">{FDE_EXPLAINER}</p>
        </Container>
      </section>

      {/* next.config.ts redirects old pricing and service URLs to #engagement-model and #what-we-build. */}
      <Section id="engagement-model" title="Five stages, five decisions">
        <Stages />
      </Section>

      <Section id="ai-audit" tone="panel" title="Inside the AI audit" intro="Free, with a fixed scope and no obligation to build.">
        <TermList items={DISCOVERY_AUDIT} className="lg:grid-cols-4" />
      </Section>

      <Section className="border-t-0" title="How we make sure it gets used">
        <TermList items={ADOPTION} className="lg:grid-cols-3" />
      </Section>

      <Section id="what-we-build" tone="panel" title="What we build" intro="No-code where it fits, code where it doesn't.">
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability) => (
            <li key={capability.name} className="border-t border-rule py-6">
              <h3 className="type-heading">{capability.name}</h3>
              <p className="mt-2">{capability.body}</p>
              <p className="mt-2 text-[0.9375rem] text-ink-muted">{capability.tools}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="comparison" className="border-t-0" title="How this differs from an IT vendor">
        <Comparison />
      </Section>

      <CtaBand />
    </PageShell>
  );
}
