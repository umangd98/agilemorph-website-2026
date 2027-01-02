import { Container } from "@/components/Container";
import TopoBackground from "@/components/kokonutui/topo-background";
import { HERO, PROOF } from "@/content/site";

import { BookButton, ButtonLink } from "./Button";
import { ConsoleDemo } from "./ConsoleDemo";
import { WithMarks } from "./PartnerMark";

// The entrance runs in CSS (.hero-up in globals.css), so the copy is readable
// before any script loads.
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* A contour map behind the hero: the cursor raises the ground, a click sends a ripple. */}
      <TopoBackground
        className="absolute inset-0 -z-10 min-h-0 bg-transparent text-[#cfd1c7] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        labels={false}
        interval={0.085}
        speed={0.5}
        seed={41}
      >
        {null}
      </TopoBackground>

      <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="hero-up">
          <p className="font-semibold text-green">{HERO.label}</p>
          <h1 className="type-display mt-4 lg:text-[3.75rem] lg:leading-[1.02]">{HERO.heading}</h1>
          <p className="type-lede mt-7 max-w-xl text-ink-muted">{HERO.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton />
            <ButtonLink href="/case-studies">See our work</ButtonLink>
          </div>
        </div>

        <figure className="hero-up m-0" style={{ animationDelay: "0.15s" }}>
          <ConsoleDemo />
          <figcaption className="mt-4 text-[0.9375rem] text-ink-muted">{HERO.demo}</figcaption>
        </figure>
      </Container>

      <Container>
        <ul className="flex flex-wrap gap-x-10 gap-y-2 border-t border-rule/80 py-5 text-[0.9375rem] text-ink-muted">
          {PROOF.map((item) => (
            <li key={item}>
              <WithMarks text={item} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
