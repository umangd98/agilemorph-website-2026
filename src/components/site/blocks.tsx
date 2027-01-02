import Image from "next/image";

import { FOUNDERS, GAP } from "@/content/site";

import { WithMarks } from "./PartnerMark";

export { Explainer } from "./Explainer";
export {
  ComparisonSwitch as Comparison,
  CtaBand,
  FaqAccordion as FaqList,
  FunctionExplorer,
} from "./interactive";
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
