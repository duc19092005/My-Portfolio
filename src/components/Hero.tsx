import { IconArrowRight, IconTerminal } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const { t } = useLanguage();

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center bg-bg text-fg-muted px-6 md:px-12 pt-20 border-b border-border snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-12 gap-12 items-center">
        <ScrollReveal className="md:col-span-8 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-bg-elevated mb-6">
            <IconTerminal size={12} className="text-accent" />
            <span className="font-mono text-[10px] tracking-widest text-fg-muted uppercase">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-sans text-5xl md:text-7xl font-extrabold tracking-tight text-fg leading-none mb-6">
            {t.hero.title}
          </h1>

          <h2 className="text-lg md:text-xl font-mono text-accent mb-6 font-semibold tracking-wide uppercase">
            {t.hero.subtitle}
          </h2>

          <p className="text-base md:text-lg text-fg-muted max-w-2xl mb-8 leading-relaxed">
            {t.hero.subtext}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => handleScrollClick(e, "#projects")}
              className="inline-flex items-center gap-2 bg-invert text-invert-fg hover:opacity-90 transition-opacity px-6 py-3 rounded-sm font-semibold text-sm"
            >
              <span>{t.hero.btnProjects}</span>
              <IconArrowRight size={16} />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollClick(e, "#contact")}
              className="inline-flex items-center gap-2 border border-border hover:border-border-strong bg-bg-elevated text-fg transition-colors px-6 py-3 rounded-sm font-medium text-sm"
            >
              <span>{t.hero.btnContact}</span>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal className="md:col-span-4 hidden md:flex justify-center" delay={0.1}>
          <div className="border border-border bg-bg-elevated p-8 rounded-sm w-72 flex flex-col gap-6 shadow-sm">
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-accent font-bold">
                {t.hero.monitorTitle}
              </span>
              <div className="w-2 h-2 rounded-full bg-accent" />
            </div>

            <div className="space-y-2 font-mono text-xs text-fg-muted">
              <div className="flex justify-between border-b border-border pb-2">
                <span>{t.hero.portBind}</span>
                <span className="text-fg">8080</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>{t.hero.database}</span>
                <span className="text-fg">SQL Server</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>{t.hero.env}</span>
                <span className="text-teal-600 dark:text-teal-400">{t.hero.envValue}</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
