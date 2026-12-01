import { PARTNER_MARKS } from "@/content/partner-marks";
import { cn } from "@/lib/utils";

/** A partner's logo mark in its brand colour, sized by the caller. */
export function PartnerMark({ name, mono, className }: { name: string; mono?: boolean; className?: string }) {
  if (name === "Microsoft") {
    return (
      <svg viewBox="0 0 24 24" className={cn("h-7 w-7", className)} aria-hidden>
        <rect x="1" y="1" width="10.5" height="10.5" fill={mono ? "currentColor" : "#F25022"} />
        <rect x="12.5" y="1" width="10.5" height="10.5" fill={mono ? "currentColor" : "#7FBA00"} />
        <rect x="1" y="12.5" width="10.5" height="10.5" fill={mono ? "currentColor" : "#00A4EF"} />
        <rect x="12.5" y="12.5" width="10.5" height="10.5" fill={mono ? "currentColor" : "#FFB900"} />
      </svg>
    );
  }
  const mark = PARTNER_MARKS[name];
  if (!mark) return null;
  return (
    <svg viewBox="0 0 24 24" className={cn("h-7 w-7", className)} aria-hidden>
      <path d={mark.path} fill={mono ? "currentColor" : mark.color} />
    </svg>
  );
}

/* Single-colour masks of the Amazon and Y Combinator wordmarks, so they take the text colour like the partner marks. */
const LOGOS = {
  Amazon: { src: "/logos/amazon-mono.png", alt: "Amazon", ratio: 212 / 64, className: "h-[1.25em] align-[-0.4em]" },
  "Y Combinator": { src: "/logos/y-combinator-mono.png", alt: "Y Combinator", ratio: 306 / 64, className: "h-[1.4em] align-[-0.36em]" },
} as const;

/** Text with "Amazon" and "YC" swapped for their logos, the names kept as alt text. */
export function WithMarks({ text }: { text: string }) {
  return text.split(/(Amazon|YC-backed)/).map((part, i) => {
    const logo = part === "Amazon" ? LOGOS.Amazon : part === "YC-backed" ? LOGOS["Y Combinator"] : null;
    if (!logo) return part;
    return (
      <span key={i} className="whitespace-nowrap">
        <span
          role="img"
          aria-label={logo.alt}
          className={cn("inline-block bg-ink-faint", logo.className)}
          style={{
            aspectRatio: logo.ratio,
            maskImage: `url(${logo.src})`,
            maskSize: "contain",
            maskRepeat: "no-repeat",
          }}
        />
        {part === "YC-backed" && "-backed"}
      </span>
    );
  });
}
