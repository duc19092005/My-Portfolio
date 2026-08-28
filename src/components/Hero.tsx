import {
  ArrowRight,
  Sparkles,
  Cpu,
  ShieldCheck,
  Mail,
  Layers,
  FileDown,
} from "lucide-react";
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
      className="relative min-h-[100dvh] flex flex-col justify-center bg-bg text-fg-muted px-6 md:px-12 py-24 md:py-32 border-b border-border snap-start scroll-mt-[88px] transition-colors duration-300 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto w-full">
        {/* Top Status Pill */}
        <ScrollReveal className="mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-bg-elevated/80 backdrop-blur-sm shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-fg-muted tracking-wide">
              {t.hero.statusPill}
            </span>
          </div>
        </ScrollReveal>

        {/* Main Hero Card */}
        <ScrollReveal delay={0.05}>
          <div className="border border-border bg-bg-elevated/90 hover:border-border-strong transition-all duration-300 rounded-xl p-8 sm:p-12 md:p-14 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-accent" />
              <span className="font-mono text-xs text-accent font-bold tracking-widest uppercase">
                {t.hero.subtitle}
              </span>
            </div>

            <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-fg leading-[1.05] mb-6">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-xl text-fg-muted leading-relaxed mb-10 max-w-2xl font-sans">
              {t.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                onClick={(e) => handleScrollClick(e, "#projects")}
                className="inline-flex items-center gap-2.5 bg-invert text-invert-fg hover:opacity-90 transition-all px-7 py-3.5 rounded-lg font-semibold text-sm shadow-sm group cursor-pointer"
              >
                <span>{t.hero.btnProjects}</span>
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/cv/TranAnhDuc_Software_Engineer.pdf"
                target="_blank"
                rel="noreferrer"
                download="TranAnhDuc_Software_Engineer.pdf"
                className="inline-flex items-center gap-2 border border-accent/40 hover:border-accent bg-accent-soft text-accent transition-all px-6 py-3.5 rounded-lg font-semibold text-sm shadow-xs"
              >
                <FileDown size={17} />
                <span>{t.hero.btnDownloadCV || "Tải CV (PDF)"}</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollClick(e, "#contact")}
                className="inline-flex items-center gap-2 border border-border hover:border-border-strong bg-bg text-fg transition-colors px-6 py-3.5 rounded-lg font-medium text-sm cursor-pointer"
              >
                <Mail size={16} className="text-accent" />
                <span>{t.hero.btnContact}</span>
              </a>
            </div>

            {/* Core Pillars */}
            <div className="flex flex-wrap gap-2.5 pt-8 border-t border-border/80">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg px-3 py-1.5 rounded-md border border-border">
                <Layers size={14} className="text-accent" />
                {t.hero.badgeArchitecture}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg px-3 py-1.5 rounded-md border border-border">
                <Cpu size={14} className="text-accent" />
                {t.hero.badgePerformance}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg px-3 py-1.5 rounded-md border border-border">
                <ShieldCheck size={14} className="text-accent" />
                {t.hero.badgeSecurity}
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
