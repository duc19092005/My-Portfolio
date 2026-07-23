import { IconAward } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function Achievements() {
  const { t } = useLanguage();

  return (
    <section
      id="achievements"
      className="py-20 bg-bg-elevated border-y border-border relative snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
        <ScrollReveal>
          <div className="relative p-8 text-center border border-border bg-bg max-w-xl rounded-sm group hover:border-border-strong transition-colors duration-300">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-accent bg-bg flex items-center justify-center">
              <IconAward size={20} className="text-accent" />
            </div>

            <div className="mt-4 font-mono text-[10px] text-accent tracking-[0.25em] block mb-2 uppercase font-bold">
              {t.achievements.eyebrow}
            </div>

            <h3 className="font-sans text-xl font-extrabold text-fg mb-3 uppercase tracking-wider">
              {t.achievements.title}
            </h3>

            <h4 className="font-mono text-sm text-accent font-bold mb-4 uppercase">
              {t.achievements.subtitle}
            </h4>

            <p className="font-sans text-sm text-fg-muted leading-relaxed max-w-md mx-auto">
              {t.achievements.desc}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
