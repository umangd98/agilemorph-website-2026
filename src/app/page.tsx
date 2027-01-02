import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { StructuredData } from "@/components/StructuredData";
import { Adoption } from "@/components/site/Adoption";
import {
  Comparison,
  CtaBand,
  FaqList,
  FunctionExplorer,
  GapStatement,
  LoopPipeline,
} from "@/components/site/blocks";
import { ClientTypes } from "@/components/site/ClientTypes";
import { Hero } from "@/components/site/Hero";
import { LogoWall } from "@/components/site/LogoWall";
import { PageShell } from "@/components/site/PageShell";
import { Section, TermList } from "@/components/site/Section";
import { Faces, PartnerStrip, TeamStrip } from "@/components/site/Trust";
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
      <PartnerStrip />

      <Section className="border-t-0">
        <GapStatement />
      </Section>

      {LOGO_WALL.length >= LOGO_WALL_MIN ? (
        <section className="bg-panel py-20 sm:py-28">
          <Container>
            <h2 className="type-title mb-12 text-center sm:mb-14">Trusted by companies across the globe</h2>
            <LogoWall cards={LOGO_WALL} />
          </Container>
        </section>
      ) : null}

      <Section
        title="Find, build, ship, adopt, iterate"
        intro="One loop, run with your team. Each stage ends with a decision, and you continue only if the last one delivered."
      >
        <LoopPipeline />
        <p className="mt-10">
          <Link href="/how-we-work" className={textLink}>
            The full engagement model
          </Link>
        </p>
      </Section>

      <Section
        tone="panel"
        title="Where AI usually fits"
        intro="Every business is different, so we start by watching the work. Sometimes AI goes into a system you already run, sometimes we build something new. These are the places we find it most often."
      >
        <FunctionExplorer />
      </Section>

      <Section title="What changes when the engineers sit with you">
        <Comparison />
        <TeamStrip />
      </Section>

      <Section
        tone="panel"
        title="Adoption is our job"
        intro="Shipping is half the work. We measure who uses it, listen to what they tell us, and keep improving it until the numbers prove it works."
      >
        <Adoption />
      </Section>

      <Section title={OWNERSHIP.heading}>
        <TermList items={OWNERSHIP.items} />
      </Section>

      <Section title="Who we work with">
        <ClientTypes />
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
