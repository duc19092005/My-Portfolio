import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-bg transition-colors duration-300"
    >
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <ScrollReveal>
          <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
            {t.about.eyebrow}
          </span>
          <h2 className="font-sans text-4xl font-extrabold text-fg mb-8 uppercase tracking-wide">
            {t.about.title}
          </h2>

          <div className="space-y-6 font-sans text-fg-muted leading-relaxed mb-10 text-base">
            {t.about.bioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="border border-border bg-bg-elevated p-6 rounded-sm">
            <h3 className="font-mono text-xs text-accent font-bold tracking-widest uppercase mb-3">
              {t.about.interestsTitle}
            </h3>
            <p className="font-sans text-sm text-fg-muted leading-relaxed">
              {t.about.interestsDesc}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="border border-border bg-bg-elevated p-6 md:p-8 rounded-sm">
            <h3 className="font-mono text-sm text-accent font-bold tracking-widest uppercase mb-6 border-b border-border pb-3">
              {t.about.timelineTitle}
            </h3>

            <div className="relative pl-6 border-l border-border space-y-8">
              {t.about.timelineItems.map((item, idx) => (
                <div key={idx} className="relative">
                  <div
                    className={`absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border ${
                      idx === 0 ? "border-accent" : "border-border-strong"
                    } bg-bg-elevated flex items-center justify-center`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === 0 ? "bg-accent" : "bg-fg-subtle"
                      }`}
                    />
                  </div>
                  <span className="font-mono text-xs text-fg-subtle block mb-1">
                    {item.date}
                  </span>
                  <h4 className="text-base font-bold text-fg mb-1">{item.title}</h4>
                  <p className="text-sm text-fg-muted leading-normal">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
