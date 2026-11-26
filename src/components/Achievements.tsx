import { IconTrophy } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section
      id="achievements"
      className="py-24 bg-bg-elevated/30 backdrop-blur-[2px] border-y border-border/70 relative snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
        <ScrollReveal>
          <div className="relative p-8 md:p-10 text-center border border-border bg-bg max-w-2xl rounded-lg group hover:border-border-strong transition-all duration-300 shadow-xs">
            <div className="mx-auto mb-4 w-12 h-12 rounded-full border border-accent/30 bg-accent-soft flex items-center justify-center text-accent shadow-xs">
              <IconTrophy size={22} />
            </div>

            <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
              {t.achievements.eyebrow}
            </span>

            <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-fg mb-2 uppercase tracking-wide">
              {t.achievements.title}
            </h3>

            <h4 className="font-mono text-xs md:text-sm text-accent font-bold mb-4 uppercase tracking-wide">
              {t.achievements.subtitle}
            </h4>

            <p className="font-sans text-xs sm:text-sm text-fg-muted leading-relaxed max-w-lg mx-auto">
              {t.achievements.desc}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

