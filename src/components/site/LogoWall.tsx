"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { type WallCard } from "@/content/clients";

import { ClientMark } from "./ClientMark";

/*
 * Client logos on the homepage. Hover, keyboard focus or a tap turns a card
 * over to show what we built, and the card opens that client's case study. Both faces are always in the page, so crawlers
 * and screen readers get the back without turning anything. Styles are under
 * .flip-card in globals.css.
 */
export function LogoWall({ cards }: { cards: WallCard[] }) {
  const [turned, setTurned] = useState<string | null>(null);
  const pointer = useRef<string | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-panel bg-rule ring-1 ring-rule sm:grid-cols-3 lg:grid-cols-6">
        {cards.map((card) => (
          <li
            key={card.name}
            className="bg-white first:rounded-tl-panel last:rounded-br-panel"
          >
            <Link
              href={`/case-studies/${card.slug}`}
              className="flip-card block h-44 rounded-[inherit] text-center lg:h-48"
              data-turned={turned === card.name}
              onPointerDown={(event) => {
                pointer.current = event.pointerType;
              }}
              // There is no hover on a touch screen, so the first tap turns the
              // card over and the second opens the case study.
              onClick={(event) => {
                if (pointer.current === "touch" && turned !== card.name) {
                  event.preventDefault();
                  setTurned(card.name);
                }
                pointer.current = null;
              }}
              onBlur={() => setTurned(null)}
            >
              <span className="flip-card-inner">
                <span className="flip-card-face grid place-items-center px-4">
                  <ClientMark label={card.name} logo={card.logo} />
                </span>
                <span className="flip-card-face flip-card-back flex flex-col items-center justify-center gap-1.5 px-3">
                  <span className="text-[0.8125rem] leading-tight text-ink-muted">{card.name}</span>
                  {card.figure ? (
                    <>
                      <span className="font-display text-[1.625rem] leading-none font-semibold tracking-[-0.03em] text-green">
                        {card.figure.value}
                      </span>
                      <span className="text-[0.8125rem] leading-snug font-medium">{card.figure.caption}</span>
                      <span className="text-[0.8125rem] leading-snug text-ink-muted">{card.line}</span>
                    </>
                  ) : (
                    <span className="font-display text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-balance text-green">
                      {card.line}
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <Link
          href="/case-studies"
          aria-label="View all case studies"
          className="font-medium text-green underline decoration-green/30 underline-offset-4 hover:decoration-green"
        >
          View all
        </Link>
      </p>
    </>
  );
}
