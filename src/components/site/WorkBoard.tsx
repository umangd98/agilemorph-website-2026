"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/Container";
import type { Result, WorkType } from "@/content/case-studies";
import type { ClientLogo } from "@/content/clients";
import { cn } from "@/lib/utils";

import { ClientMark } from "./ClientMark";

/*
 * The case studies page: every project as the same kind of card, filtered by
 * type of work, with the founders' own work under its own heading. The page passes in text that is ready to show, so nothing
 * about a client reaches the browser beyond what is on screen.
 */

export type BoardCard = {
  key: string;
  /** Missing when there isn't enough to say for a page yet. */
  href?: string;
  title: string;
  type: WorkType;
  label: string;
  logo?: ClientLogo;
  result: Result;
  inProgress: boolean;
};

function Featured({ card }: { card: BoardCard }) {
  return (
    <Link
      href={card.href ?? "/case-studies"}
      className="group mb-4 grid gap-10 rounded-panel bg-green p-7 text-white transition-colors hover:bg-green-deep sm:p-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-end lg:gap-16 lg:p-13"
    >
      <span>
        <ClientMark label={card.label} logo={card.logo} white scale={1.15} />
        <h2 className="type-title mt-10 max-w-2xl sm:mt-14">{card.title}</h2>
      </span>
      <span className="block">
        {card.result.figure ? (
          <>
            <span className="font-display block text-7xl leading-none font-semibold tracking-[-0.035em]">
              {card.result.figure.value}
            </span>
            <span className="mt-3 block text-lg leading-snug">{card.result.figure.caption}</span>
          </>
        ) : (
          <span className="type-lede block">{card.result.line}</span>
        )}
        <span className="mt-6 inline-block font-medium underline decoration-white/40 underline-offset-4 group-hover:decoration-white">
          Read the case study
        </span>
      </span>
    </Link>
  );
}

function Card({ card }: { card: BoardCard }) {
  const shape = "flex h-full min-h-72 flex-col rounded-panel bg-white p-6 ring-1 ring-rule sm:p-7";
  const content = (
    <>
      <span className="flex min-h-12 items-center text-ink-muted">
        <ClientMark label={card.label} logo={card.logo} />
      </span>
      <h3 className="type-heading mt-5">{card.title}</h3>
      <span className="mt-auto block pt-8">
        {card.result.figure ? (
          <>
            <span className="font-display block text-[2.5rem] leading-none font-semibold tracking-[-0.035em] text-green">
              {card.result.figure.value}
            </span>
            <span className="mt-2 block text-[0.9375rem] leading-snug text-ink-muted">{card.result.figure.caption}</span>
          </>
        ) : (
          <span className="block leading-snug text-green">{card.result.line}</span>
        )}
      </span>
      <span className="mt-5 flex justify-between gap-4 border-t border-rule pt-3.5 text-sm text-ink-muted">
        {card.type}
        {card.inProgress ? <span className="text-amber">In progress</span> : null}
      </span>
    </>
  );
  return card.href ? (
    <Link href={card.href} className={cn(shape, "transition-shadow duration-200 hover:ring-2 hover:ring-green")}>
      {content}
    </Link>
  ) : (
    <div className={shape}>{content}</div>
  );
}

function Grid({ cards }: { cards: BoardCard[] }) {
  // Three cards to a row. When that leaves one or two over, the first rows
  // hold two wider cards instead, so the last row is always full.
  const wide = cards.length === 1 ? 0 : [0, 4, 2][cards.length % 3]!;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {cards.map((card, i) => (
        <li key={card.key} className={i < wide ? "lg:col-span-3" : "lg:col-span-2"}>
          <Card card={card} />
        </li>
      ))}
    </ul>
  );
}

export function WorkBoard({
  types,
  cards,
  founders,
}: {
  types: readonly WorkType[];
  /** Client work. The first card is the featured one. */
  cards: BoardCard[];
  founders: BoardCard[];
}) {
  const [filter, setFilter] = useState<WorkType | null>(null);
  const matches = (card: BoardCard) => !filter || card.type === filter;
  const shown = cards.filter(matches);
  const shownFounders = founders.filter(matches);
  const [featured, ...rest] = shown;
  const grid = filter ? shown : rest;

  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div role="group" aria-label="Filter by type of work" className="mb-8 flex flex-wrap gap-2.5">
          {[null, ...types].map((type) => (
            <button
              key={type ?? "all"}
              type="button"
              aria-pressed={filter === type}
              onClick={() => setFilter(type)}
              className={cn(
                "min-h-11 rounded-pill px-5 text-[0.9375rem] font-medium ring-1 transition-colors",
                filter === type ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-rule hover:ring-ink",
              )}
            >
              {type ?? "All work"}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {filter ? `${shown.length + shownFounders.length} projects in ${filter}` : ""}
        </p>

        {!filter && featured ? <Featured card={featured} /> : null}
        {grid.length ? <Grid cards={grid} /> : null}

        {shownFounders.length ? (
          <div className={filter ? "pt-6" : "pt-20 sm:pt-28"}>
            <div className="mb-12 max-w-3xl">
              <h2 className="type-title">What our founders have built</h2>
              <p className="type-lede mt-5 max-w-2xl text-ink-muted">
                Before and alongside Agilemorph. Our founders&apos; own experience, not Agilemorph client work.
              </p>
            </div>
            <Grid cards={shownFounders} />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
