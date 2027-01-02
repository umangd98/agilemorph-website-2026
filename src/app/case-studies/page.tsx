import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { CtaBand } from "@/components/site/blocks";
import { PageShell } from "@/components/site/PageShell";
import { type BoardCard, WorkBoard } from "@/components/site/WorkBoard";
import { type CaseStudy, FLAGSHIPS, hasPage, WORK_TYPES } from "@/content/case-studies";
import { clientLabel, getClient } from "@/content/clients";
import { FOUNDERS_WORK, MORE_WORK } from "@/content/more-case-studies";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Forward Deployed Engineering Case Studies",
  description:
    "AI agents, search, operations platforms and automations Agilemorph's engineers built with the teams who use them, and what changed once they were live.",
  path: "/case-studies",
  share: "case-studies",
});

const toCard = (study: CaseStudy): BoardCard => ({
  key: study.slug,
  href: hasPage(study) ? `/case-studies/${study.slug}` : undefined,
  title: study.title,
  type: study.type,
  label: clientLabel(study.client),
  logo: getClient(study.client).logo,
  result: study.results[0]!,
  inProgress: study.status === "In progress",
});

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <section className="pt-14 pb-12 sm:pt-20">
        <Container>
          <h1 className="type-display max-w-4xl">Some of our work</h1>
          <p className="type-lede mt-8 max-w-2xl text-ink-muted">
            Our engineers embedded with these teams and built alongside the people who do the work.
          </p>
        </Container>
      </section>

      <WorkBoard
        types={WORK_TYPES}
        cards={[...FLAGSHIPS, ...MORE_WORK].map(toCard)}
        founders={FOUNDERS_WORK.map(toCard)}
      />

      <CtaBand />
    </PageShell>
  );
}
