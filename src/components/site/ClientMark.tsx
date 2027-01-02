import Image from "next/image";

import type { ClientLogo } from "@/content/clients";
import { cn } from "@/lib/utils";

/** A client's logo if they've approved it, otherwise the words we use for them. */
export function ClientMark({
  label,
  logo,
  scale = 1,
  white = false,
  className,
}: {
  label: string;
  logo?: ClientLogo;
  scale?: number;
  /** For coloured backgrounds. */
  white?: boolean;
  className?: string;
}) {
  if (!logo) {
    return (
      <span className={cn("font-display text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-balance", className)}>
        {label}
      </span>
    );
  }
  return (
    <Image
      src={logo.src}
      alt={label}
      width={logo.width}
      height={logo.height}
      style={{ height: Math.round(logo.display * scale), width: "auto" }}
      className={cn("max-w-full object-contain", white && "brightness-0 invert", className)}
    />
  );
}
