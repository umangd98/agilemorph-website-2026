import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { StructuredData } from "@/components/StructuredData";
import { Adoption } from "@/components/site/Adoption";
import { CtaBand, FaqList, GapStatement, LoopPipeline, StartPath, Uses } from "@/components/site/blocks";
import { Hero } from "@/components/site/Hero";
import { LogoWall } from "@/components/site/LogoWall";
import { PageShell } from "@/components/site/PageShell";
import { Section, TermList } from "@/components/site/Section";
import { Faces, PartnerStrip } from "@/components/site/Trust";
import { LOGO_WALL, LOGO_WALL_MIN } from "@/content/clients";
import { FAQ, OWNERSHIP, SITE_DESCRIPTION, SITE_TITLE, TRUST } from "@/content/site";
import { faqPageSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  path: "/",
  share: "home",
});

const textLink =
  "font-medium text-green underline decoration-green/30 underline-offset-4 hover:decoration-green";

export default function HomePage() {
  const faqSchema = faqPageSchema(FAQ.map(([question, answer]) => ({ question, answer })));

  return (
    <PageShell>
      {faqSchema ? <StructuredData data={faqSchema} /> : null}

      <Hero />

      {LOGO_WALL.length >= LOGO_WALL_MIN ? (
        <section className="bg-panel py-14 sm:py-20">
          <Container>
            <h2 className="type-title mb-10 text-center sm:mb-12">Trusted by companies across the globe</h2>
            <LogoWall cards={LOGO_WALL} />
          </Container>
        </section>
      ) : null}
      <PartnerStrip />

      <Section className="border-t-0">
        <GapStatement />
      </Section>

      <Section
        tone="panel"
        title="What AI can do in your business"
        intro="A few ways we've put it to work, each with a client we built it for."
      >
        <Uses />
      </Section>

      <Section
        className="border-t-0"
        title="How forward deployed engineering works"
        intro="Five stages, run with your team. Each ends with a decision, and you continue only if the last one delivered."
      >
        <LoopPipeline />
        <p className="mt-10">
          <Link href="/how-we-work" className={textLink}>
            What happens at each stage
          </Link>
        </p>
      </Section>

      <Section
        title="Adoption is our job"
        intro="Shipping is half the work. We measure who uses it, and keep improving it until the numbers prove it works."
      >
        <Adoption />
      </Section>

      <Section tone="panel" title={OWNERSHIP.heading}>
        <TermList items={OWNERSHIP.items} className="lg:grid-cols-4" />
      </Section>

      <Section className="border-t-0">
        <StartPath />
      </Section>

      <Section title="Questions buyers ask us">
        <FaqList />
      </Section>

      <CtaBand
        faces={
          <p className="flex flex-wrap items-center gap-4 text-white/90">
            <Faces size="sm" ring="border-green" />
            {TRUST.cta}
          </p>
        }
      />
    </PageShell>
  );
}
