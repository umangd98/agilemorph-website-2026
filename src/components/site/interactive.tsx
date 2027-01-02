"use client";

import {
  AnimatePresence,
  motion,
  MotionConfig,
} from "motion/react";
import { Plus } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useState } from "react";

import { Container } from "@/components/Container";
import FlowField from "@/components/kokonutui/flow-field";
import { COMPANY, FAQ } from "@/content/site";

import { BookButton } from "./Button";

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* FAQ with animated height                                                    */
/* -------------------------------------------------------------------------- */

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="border-b border-rule">
        {FAQ.map(([question, answer, link], i) => {
          const isOpen = open === i;
          return (
            <div key={question} className="border-t border-rule">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-baseline justify-between gap-6 py-5 text-left text-lg font-medium"
                >
                  {question}
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                    className="shrink-0 text-green"
                  >
                    <Plus size={22} />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={`faq-${i}`}
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 text-ink-muted">
                      {answer}
                      {link ? (
                        <>
                          {" "}
                          <Link
                            href={link.href}
                            className="font-medium text-green underline decoration-green/30 underline-offset-4 hover:decoration-green"
                          >
                            {link.label}
                          </Link>
                        </>
                      ) : null}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing call to action over wind that parts around the cursor               */
/* -------------------------------------------------------------------------- */

export function CtaBand({
  heading = "Let's find where AI fits in your business.",
  body = "Book a discovery call. We'll tell you where AI would pay off in your systems, and what the first build would take. The AI audit that follows is free.",
  faces,
}: {
  heading?: string;
  body?: string;
  /** Shows the team's faces and a line under the body. */
  faces?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-green text-white">
      <FlowField
        className="absolute inset-0 -z-10 min-h-0 bg-transparent text-white/35"
        density={0.9}
        speed={0.6}
      >
        {null}
      </FlowField>
      <Container className="grid gap-10 py-24 sm:py-32 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <h2 className="type-title max-w-2xl">{heading}</h2>
          <p className="type-lede mt-5 max-w-xl text-white/85">{body}</p>
          {faces ? <div className="mt-8">{faces}</div> : null}
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <BookButton variant="inverse" />
          <a
            href={`mailto:${COMPANY.email}`}
            className="text-[0.9375rem] text-white/90 underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            or email {COMPANY.email}
          </a>
        </div>
      </Container>
    </section>
  );
}
