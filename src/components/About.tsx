import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const ABOUT_I18N = {
  vi: {
    educationTitle: "Học vấn",
    school: "Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)",
    degree: "Kỹ thuật Phần mềm · 2023 – 2027",
    credits: "141 / 141 tín chỉ",
  },
  en: {
    educationTitle: "Education",
    school: "HUFLIT University (Ho Chi Minh City)",
    degree: "Software Engineering · 2023 – 2027",
    credits: "141 / 141 credits",
  },
  ru: {
    educationTitle: "Образование",
    school: "Университет HUFLIT (Хошимин)",
    degree: "Программная инженерия · 2023 – 2027",
    credits: "141 / 141 кредитов",
  },
} as const;

export default function About() {
  const { t, language } = useLanguage();
  const edu = ABOUT_I18N[language];

  return (
    <section
      id="about"
      className="py-16 md:py-20 bg-bg-elevated/55 border-b border-border/70 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader index="02" eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 6 cols: Bio directly on canvas + concise Education & Approach */}
          <ScrollReveal className="lg:col-span-6">
            <div className="space-y-4 font-sans text-fg-muted leading-relaxed text-sm sm:text-base">
              {t.about.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border/80 space-y-6">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent font-medium mb-2">
                  {edu.educationTitle}
                </h3>
                <p className="font-sans text-sm sm:text-base font-semibold text-fg">
                  {edu.school}
                </p>
                <p className="font-mono text-xs text-fg-muted mt-1">
                  {edu.degree}
                </p>
                <p className="font-mono text-xs text-fg mt-2">
                  {edu.credits}
                </p>
              </div>

              <div className="pt-5 border-t border-border/60">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent font-medium mb-2">
                  {t.about.philosophyTitle}
                </h3>
                <p className="font-sans text-sm text-fg-muted leading-relaxed">
                  {t.about.philosophyDesc}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right 6 cols: Clean vertical timeline directly on canvas */}
          <ScrollReveal delay={0.08} className="lg:col-span-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle font-medium mb-6">
              {t.about.timelineTitle}
            </h3>

            <div className="relative pl-6 border-l border-border space-y-7">
              {t.about.timelineItems.map((item, idx) => (
                <div key={idx} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                      idx === 0
                        ? "border-accent bg-accent"
                        : "border-border-strong bg-bg"
                    }`}
                    aria-hidden="true"
                  />

                  <span className="font-mono text-[11px] text-accent font-medium block mb-1">
                    {item.date}
                  </span>
                  <h4 className="text-sm sm:text-base font-semibold text-fg mb-1 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
