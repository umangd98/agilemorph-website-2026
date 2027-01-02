import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { CtaBand, Founders } from "@/components/site/blocks";
import { PageShell } from "@/components/site/PageShell";
import { PartnerMark } from "@/components/site/PartnerMark";
import { Section } from "@/components/site/Section";
import { CERTIFICATIONS } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Our Forward Deployed Engineering Team",
  description:
    "Agilemorph is a forward deployed engineering firm. We work with clients wherever they are.",
  path: "/about",
  share: "about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <Container>
          <h1 className="type-display max-w-4xl">A forward deployed engineering firm.</h1>
          <p className="type-lede mt-8 max-w-2xl text-ink-muted">
            Led by its founders. The engineers you meet are the ones who build it.
          </p>
        </Container>
      </section>

      <Section>
        <h2 className="sr-only">The founders</h2>
        <Founders />
      </Section>

      <Section tone="panel">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <h2 className="type-title">Where we work</h2>
          <p className="type-lede max-w-2xl text-ink-muted">
            Inside client businesses, on site or remote, wherever they are. We&apos;re based in Nagpur, India. We also
            run an R&amp;D arm, and what we learn there about new models and tools goes straight into client work.
          </p>
        </div>
      </Section>

      <Section className="border-t-0" title="Certified across the stack">
        <dl className="grid grid-cols-2 border-b border-rule sm:grid-cols-4">
          {CERTIFICATIONS.map(([name, level]) => (
            <div key={name} className="border-t border-rule py-6 pr-4">
              <PartnerMark name={name} className="mb-4" />
              <dt className="type-heading">{name}</dt>
              <dd className="mt-1 text-sm text-ink-muted">{level}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand heading="Talk to the people who'll build it." />
    </PageShell>
  );
}
