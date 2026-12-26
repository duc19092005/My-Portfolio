import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  rightSlot?: ReactNode;
}

/** Restrained editorial section header with mono index and subtle bottom hairline */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <ScrollReveal className="pb-5 mb-10 border-b border-border/70">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent mb-2.5 font-medium">
            {index} / {eyebrow}
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold text-fg tracking-tight leading-[1.15]">
            {title}
          </h2>
        </div>
        {rightSlot}
      </div>
    </ScrollReveal>
  );
}
