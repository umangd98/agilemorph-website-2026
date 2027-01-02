import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { StructuredData } from "@/components/StructuredData";
import { CtaBand } from "@/components/site/blocks";
import { ClientMark } from "@/components/site/ClientMark";
import { PageShell } from "@/components/site/PageShell";
import { CASE_STUDIES, getCaseStudy } from "@/content/case-studies";
import { clientLabel, getClient } from "@/content/clients";
import { pageMetadata } from "@/lib/page-metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.title}: case study`,
    description: clip(`${clientLabel(study.client)}. ${[study.does ?? []].flat().join(" ")}`, 158),
    path: `/case-studies/${study.slug}`,
    share: study.tier === "flagship" ? `case-${study.slug}` : "case-studies",
  });
}

/** Trims to the last whole word that fits, so descriptions never end mid-word. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-rule py-9 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
      <h2 className="type-heading">{label}</h2>
      <div className="max-w-2xl text-lg">{children}</div>
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const client = getClient(study.client);
  const label = clientLabel(study.client);
  const founders = study.tier === "founders";
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(study) + 1) % CASE_STUDIES.length]!;
  const glance = [
    [founders ? "Built at" : "Client", client.name ? `${client.name}. ${client.description}.` : client.description],
    [founders ? "Role" : "Engagement", study.engagement],
    [founders ? "What was built" : "What we built", study.built],
    ["Built with", study.stack?.join(", ")],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <PageShell>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Case studies", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />
      <section className="pt-14 pb-14 sm:pt-20">
        <Container>
          <Link href="/case-studies" className="text-[0.9375rem] text-ink-muted hover:text-ink">
            Case studies
          </Link>
          <p className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-muted">
            <ClientMark label={label} logo={client.logo} scale={1.25} />
            {study.status ? (
              <span className="rounded-pill bg-amber-soft px-3 py-1 text-sm font-medium text-amber">{study.status}</span>
            ) : null}
            {founders ? (
              <span className="rounded-pill bg-panel px-3 py-1 text-sm font-medium text-ink-muted">
                Founders&apos; own work, not an Agilemorph client project
              </span>
            ) : null}
          </p>
          <h1 className="type-display mt-7 max-w-5xl">{study.title}</h1>

          <ul className="mt-14 grid gap-x-12 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {study.results.map((result) => (
              <li key={result.line} className="border-b border-rule py-7 sm:border-b-0">
                {result.figure ? (
                  <>
                    <p className="font-display text-[3.5rem] leading-none font-semibold tracking-[-0.035em] text-green">
                      {result.figure.value}
                    </p>
                    <p className="mt-3 leading-snug">{result.figure.caption}</p>
                  </>
                ) : (
                  <p className="type-heading text-green">{result.line}</p>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-rule py-9">
        <Container>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {glance.map(([term, detail]) => (
              <div key={term}>
                <dt className="text-sm text-ink-muted">{term}</dt>
                <dd className="mt-1 leading-snug font-medium">{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {study.embedded ? (
        <section className="bg-panel py-16 sm:py-20">
          <Container>
            <h2 className="font-medium text-ink-muted">How we embedded</h2>
            <p className="font-display mt-5 max-w-4xl text-[clamp(1.5rem,2.7vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.02em]">
              {study.embedded}
            </p>
          </Container>
        </section>
      ) : null}

      <Container className={study.embedded ? "pt-16 pb-20" : "pb-20"}>
        <Row label="The problem">{study.problem}</Row>
        <Row label="What it does">
          {Array.isArray(study.does) ? (
            <ul className="flex flex-col gap-3">
              {study.does.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            study.does
          )}
        </Row>
        {study.solved ? <Row label={founders ? "How it was solved" : "How we solved it"}>{study.solved}</Row> : null}
        {study.guardrails ? <Row label="Guardrails">{study.guardrails}</Row> : null}
      </Container>

      <section className="border-t border-rule py-14">
        <Container>
          <p className="text-[0.9375rem] text-ink-muted">Next case study</p>
          <Link
            href={`/case-studies/${next.slug}`}
            className="type-heading mt-2 inline-block underline decoration-rule underline-offset-4 hover:text-green hover:decoration-green"
          >
            {next.title}
          </Link>
        </Container>
      </section>

      <CtaBand />
    </PageShell>
  );
}
