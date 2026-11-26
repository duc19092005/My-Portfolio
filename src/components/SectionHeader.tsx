import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  rightSlot?: ReactNode;
}

/**
 * Editorial section header with numbered index badge and horizontal architectural rule
 * to create unmistakable visual separation between sections.
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <ScrollReveal className="mb-12">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex items-center justify-center font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-accent-soft text-accent border border-accent/30">
          {index}
        </span>
        <span className="font-mono text-xs text-accent tracking-widest uppercase font-bold">
          {eyebrow}
        </span>
        <div className="h-px flex-1 bg-border-strong" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="font-sans text-3xl sm:text-4xl md:text-[2.6rem] font-black text-fg tracking-tight leading-[1.1]">
          {title}
        </h2>
        {rightSlot}
      </div>
    </ScrollReveal>
  );
}
