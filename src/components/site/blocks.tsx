import Image from "next/image";
import Link from "next/link";

import { clientLabel, getClient } from "@/content/clients";
import { COMPARISON, FOUNDERS, GAP, PHASES, START, USES } from "@/content/site";
import { cn } from "@/lib/utils";

import { BookButton } from "./Button";
import { ClientMark } from "./ClientMark";
import { WithMarks } from "./PartnerMark";

export { CtaBand, FaqAccordion as FaqList } from "./interactive";
export { LoopPipeline } from "./LoopPipeline";

export function GapStatement() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <h2 className="type-title max-w-xl">{GAP.heading}</h2>
        <p className="type-lede mt-6 max-w-xl text-ink-muted">{GAP.body}</p>
      </div>
      <div>
        <ul className="border-b border-rule">
          {GAP.symptoms.map((symptom) => (
            <li key={symptom} className="flex items-baseline gap-4 border-t border-rule py-5">
              <span aria-hidden className="relative flex h-2 w-2 shrink-0 translate-y-[-2px]">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-50 [animation-duration:2.4s] motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
              </span>
              <span className="text-lg">{symptom}</span>
            </li>
          ))}
        </ul>
        <p className="type-heading mt-10">{GAP.closing}</p>
      </div>
    </div>
  );
}

export function Founders() {
  return (
    <div className="grid gap-16 md:grid-cols-2 md:gap-12">
      {FOUNDERS.map((founder) => (
        <article key={founder.name}>
          <p className="font-display text-5xl font-semibold tracking-[-0.035em] sm:text-6xl">{founder.trait}.</p>
          <div className="mt-8 flex items-center gap-4">
            <Image
              src={founder.photo}
              alt={founder.name}
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-full bg-panel object-cover object-top"
            />
            <div>
              <h3 className="type-heading">{founder.name}</h3>
              <p className="text-[0.9375rem] text-ink-muted">{founder.role}</p>
            </div>
          </div>
          <p className="mt-6 max-w-lg"><WithMarks text={founder.bio} />
          </p>
          <p className="mt-4 max-w-lg text-[0.9375rem] text-ink-muted">{founder.stack}</p>
        </article>
      ))}
    </div>
  );
}

/** What AI can do, each card backed by a client's case study. */
export function Uses() {
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {USES.map((use) => (
        <li key={use.title}>
          <Link
            href={`/case-studies/${use.slug}`}
            className="flex h-full flex-col rounded-panel bg-white p-6 ring-1 ring-rule transition-shadow duration-200 hover:ring-2 hover:ring-green sm:p-8"
          >
            <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-[1.75rem]">{use.title}</h3>
            <p className="mt-3 mb-7 text-ink-muted">{use.body}</p>
            <span className="mt-auto grid items-center gap-x-5 gap-y-3 border-t border-rule pt-5 text-[0.9375rem] leading-snug sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <ClientMark label={clientLabel(use.client)} logo={getClient(use.client).logo} scale={0.8} />
              {use.proof}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The one way to start: a first call, the audit, and the client's decision. */
export function StartPath() {
  return (
    <div className="grid gap-10 rounded-panel bg-white p-6 ring-1 ring-rule sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:p-14">
      <div className="flex flex-col items-start">
        <h2 className="type-title">{START.heading}</h2>
        <p className="type-lede mt-5 max-w-md text-ink-muted">{START.intro}</p>
        <BookButton className="mt-8" />
        <p className="mt-8 max-w-md text-[0.9375rem] text-ink-muted lg:mt-auto lg:pt-10">
          Building an AI product of your own? Our engineers can join your team.{" "}
          <Link
            href="/contact"
            className="font-medium text-green underline decoration-green/30 underline-offset-4 hover:decoration-green"
          >
            Talk to us
          </Link>
        </p>
      </div>
      <ol>
        {START.steps.map(([name, detail], i) => {
          const decision = i === START.steps.length - 1;
          return (
            <li
              key={name}
              className={cn(
                "grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-5",
                decision ? "-mx-4 rounded-2xl bg-amber-soft px-4 sm:-mx-5 sm:px-5" : i > 0 && "border-t border-rule",
              )}
            >
              <span className={cn("font-display text-xl font-semibold tabular-nums", decision ? "text-amber" : "text-green")}>
                {i + 1}
              </span>
              <div>
                <h3 className="type-heading">{name}</h3>
                <p className="mt-1.5 text-ink-muted">{detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Each stage in full: the work, what the client gets, and the decision that ends it. */
export function Stages() {
  return (
    <ol className="border-b border-rule">
      {PHASES.map((phase) => (
        <li
          key={phase.name}
          className="grid gap-x-9 gap-y-4 border-t border-rule py-7 md:grid-cols-2 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center"
        >
          <div>
            <h3 className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em]">{phase.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-green">{phase.part}</p>
          </div>
          <p>{phase.work}</p>
          <p>
            <span className="block text-sm text-ink-muted">You get</span>
            {phase.get}
          </p>
          <p className="rounded-xl bg-amber-soft px-5 py-3.5">
            <span className="block text-sm font-medium text-amber">You decide</span>
            <span className="font-semibold">{phase.decision}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Comparison() {
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[38rem] border-collapse text-left">
        <thead>
          <tr className="align-bottom">
            <td className="w-[22%]" />
            <th scope="col" className="w-[36%] pr-6 pb-4 font-medium text-ink-muted">
              {COMPARISON.before}
            </th>
            <th scope="col" className="pb-4 font-semibold text-green">
              {COMPARISON.after}
            </th>
          </tr>
        </thead>
        <tbody className="border-b border-rule">
          {COMPARISON.rows.map(([label, before, after]) => (
            <tr key={label} className="border-t border-rule align-baseline">
              <th scope="row" className="py-5 pr-6 font-medium">
                {label}
              </th>
              <td className="py-5 pr-6 text-ink-muted">{before}</td>
              <td className="py-5 font-semibold">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
