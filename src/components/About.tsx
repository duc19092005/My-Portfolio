import { IconBrain, IconCompass, IconHistory } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const CREDITS_COMPLETED = 141;
const CREDITS_TOTAL = 141;
const CREDITS_PERCENT = Number(((CREDITS_COMPLETED / CREDITS_TOTAL) * 100).toFixed(0));

const ABOUT_I18N = {
  vi: {
    progressLabel: "Tiến độ tín chỉ (HUFLIT)",
    completed: "Đã hoàn thành",
    creditsValue: "141 / 141 tín chỉ · GPA: 2.93 / 4.00",
    coursework: "CSDL Phân tán 9.9 · Kiểm định PM 9.3 · TMĐT 8.6",
  },
  en: {
    progressLabel: "Degree Credits Progress (HUFLIT)",
    completed: "Completed",
    creditsValue: "141 / 141 credits · GPA: 2.93 / 4.00",
    coursework: "Distributed DB 9.9 · SQA 9.3 · E-Commerce 8.6",
  },
  ru: {
    progressLabel: "Прогресс по кредитам (HUFLIT)",
    completed: "Завершено",
    creditsValue: "141 / 141 кредитов · GPA: 2.93 / 4.00",
    coursework: "Распр. БД 9.9 · Качество ПО 9.3 · E-Commerce 8.6",
  },
} as const;

export default function About() {
  const { t, language } = useLanguage();

  return (
    <section
      id="about"
      className="py-24 bg-bg-elevated/85 border-y border-border snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
      <SectionHeader index="02" eyebrow={t.about.eyebrow} title={t.about.title} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Bio Narrative + Engineering Mindset (Span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6 justify-between">
          {/* Card 1: Narrative Story (Tall) */}
          <ScrollReveal className="flex-1">
            <div className="border border-border bg-bg-elevated/90 hover:border-border-strong transition-all duration-300 rounded-lg p-7 md:p-8 flex flex-col justify-between h-full shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                    <IconBrain size={16} />
                  </div>
                  <span className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
                    Core Background
                  </span>
                </div>

                <div className="space-y-4 font-sans text-fg-muted leading-relaxed text-sm sm:text-base">
                  {t.about.bioParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Credits Progress Bar & Processing Indicator */}
              <div className="pt-6 mt-6 border-t border-border/80 space-y-4">
                <div className="rounded-xl border border-border bg-bg p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-fg">
                      {ABOUT_I18N[language].progressLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>{ABOUT_I18N[language].completed}</span>
                      </span>
                      <span className="font-mono text-xs font-extrabold text-fg tabular-nums">
                        {CREDITS_PERCENT}%
                      </span>
                    </div>
                  </div>

                  <div className="h-2.5 w-full rounded-full bg-bg-muted border border-border overflow-hidden mb-2">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${CREDITS_PERCENT}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-fg-subtle">
                    <span>{ABOUT_I18N[language].creditsValue}</span>
                    <span>HUFLIT (2023 - 2027)</span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-border/70 font-mono text-[10px] text-accent">
                    {ABOUT_I18N[language].coursework}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="font-mono text-[10px] text-fg bg-bg px-2.5 py-1 rounded-sm border border-border">
                    HUFLIT University (2023 - 2027)
                  </span>
                  <span className="font-mono text-[10px] text-fg bg-bg px-2.5 py-1 rounded-sm border border-border">
                    Backend Architecture & APIs
                  </span>
                  <span className="font-mono text-[10px] text-fg bg-bg px-2.5 py-1 rounded-sm border border-border">
                    Blockchain Verifiable Systems
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Engineering Mindset & Philosophy (Compact / Flex 0.5) */}
          <ScrollReveal delay={0.08}>
            <div className="border border-border bg-bg-elevated/90 hover:border-border-strong transition-all duration-300 rounded-lg p-6 shadow-xs">
              <div className="flex items-center gap-2 mb-2.5">
                <IconCompass size={16} className="text-accent" />
                <h3 className="font-mono text-xs text-accent font-bold tracking-wider uppercase">
                  {t.about.philosophyTitle}
                </h3>
              </div>
              <p className="font-sans text-xs sm:text-sm text-fg-muted leading-relaxed">
                {t.about.philosophyDesc}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Side: Experience Timeline (Span 5 - Full Height) */}
        <ScrollReveal delay={0.12} className="lg:col-span-5 flex">
          <div className="border border-border bg-bg-elevated/90 hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-8 flex flex-col justify-between w-full shadow-xs">
            <div>
              <div className="flex items-center gap-2 mb-6 border-b border-border pb-3">
                <IconHistory size={16} className="text-accent" />
                <h3 className="font-mono text-xs text-accent font-bold tracking-wider uppercase">
                  {t.about.timelineTitle}
                </h3>
              </div>

              <div className="relative pl-6 border-l border-border/80 space-y-7">
                {t.about.timelineItems.map((item, idx) => (
                  <div key={idx} className="relative group/item">
                    <div
                      className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border ${
                        idx === 0
                          ? "border-accent bg-accent/20"
                          : "border-border-strong bg-bg"
                      } flex items-center justify-center transition-transform group-hover/item:scale-125`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          idx === 0 ? "bg-accent" : "bg-fg-subtle"
                        }`}
                      />
                    </div>

                    <span className="font-mono text-[11px] text-accent font-semibold block mb-1">
                      {item.date}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-fg mb-1 group-hover/item:text-accent transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
      </div>
    </section>
  );
}

