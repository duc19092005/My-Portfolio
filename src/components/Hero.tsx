import { useState } from "react";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import { FLAGSHIP_PROFILES } from "../data/repoProfiles";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const { t, language } = useLanguage();
  const [activeRepoIdx, setActiveRepoIdx] = useState<0 | 1>(0);

  const activeProfile = FLAGSHIP_PROFILES[activeRepoIdx];
  const activeCopy = activeProfile[language];

  const heroUi = {
    vi: {
      featured: "Dự án tiêu biểu",
      inspect: "Xem chi tiết",
      tab1: "KLTN · Blockchain AI",
      tab2: "Galaxiad · Cinema",
    },
    en: {
      featured: "Featured Work",
      inspect: "View case study",
      tab1: "KLTN · Blockchain AI",
      tab2: "Galaxiad · Cinema",
    },
    ru: {
      featured: "Избранные проекты",
      inspect: "Подробнее",
      tab1: "KLTN · Blockchain AI",
      tab2: "Galaxiad · Cinema",
    },
  }[language];

  const handleScrollClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetElement = document.getElementById(href.substring(1));
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-transparent text-fg-muted px-6 md:px-12 pt-28 pb-16 md:pt-32 md:pb-20 border-b border-border/70 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 cols: Clean editorial intro directly on background */}
          <ScrollReveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border bg-bg-elevated/80 mb-6">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-fg-muted tracking-wide">
                {t.hero.statusPill}
              </span>
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-fg mb-3">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg font-medium text-accent mb-5">
              {t.hero.subtitle}
            </p>

            <p className="text-sm sm:text-base text-fg-muted leading-relaxed max-w-xl mb-8">
              {t.hero.subtext}
            </p>

            {/* Primary CTAs: single clean row */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <a
                href="#projects"
                onClick={(e) => handleScrollClick(e, "#projects")}
                className="inline-flex items-center gap-2 bg-accent text-accent-fg hover:opacity-90 transition-opacity px-5 py-3 rounded-lg font-semibold text-sm cursor-pointer"
              >
                <span>{t.hero.btnProjects}</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="/cv/TranAnhDuc_Software_Engineer.pdf"
                target="_blank"
                rel="noreferrer"
                download="TranAnhDuc_Software_Engineer.pdf"
                className="inline-flex items-center gap-2 border border-border-strong hover:border-accent bg-bg-elevated/60 text-fg hover:text-accent transition-colors px-5 py-3 rounded-lg font-medium text-sm"
              >
                <FileDown size={16} className="text-accent" />
                <span>{t.hero.btnDownloadCV || "Download CV (PDF)"}</span>
              </a>
            </div>

            {/* Quiet inline links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-fg-subtle">
              <a
                href="https://github.com/duc19092005"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-fg transition-colors"
              >
                <IconBrandGithub size={15} className="text-fg-muted" />
                <span>github.com/duc19092005</span>
              </a>
              <a
                href="mailto:duc19092005d@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-fg transition-colors"
              >
                <Mail size={14} className="text-fg-muted" />
                <span>duc19092005d@gmail.com</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right 5 cols: Clean interactive featured project switcher */}
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-2xl opacity-20 blur-2xl"
                style={{
                  background: "radial-gradient(circle, var(--accent), transparent 70%)",
                }}
              />
              <div className="surface-card relative rounded-xl border border-border bg-bg-elevated/95 p-6">
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-border/80">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle font-medium">
                  {heroUi.featured}
                </span>
                <span className="font-mono text-[11px] text-fg-subtle">
                  {activeProfile.timeline}
                </span>
              </div>

              {/* Segmented Repo Switcher */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-bg border border-border mb-5">
                <button
                  type="button"
                  onClick={() => setActiveRepoIdx(0)}
                  className={`font-mono text-[11px] py-2 px-2.5 rounded-md transition-colors cursor-pointer font-medium truncate ${
                    activeRepoIdx === 0
                      ? "bg-accent text-accent-fg font-semibold"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {heroUi.tab1}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRepoIdx(1)}
                  className={`font-mono text-[11px] py-2 px-2.5 rounded-md transition-colors cursor-pointer font-medium truncate ${
                    activeRepoIdx === 1
                      ? "bg-accent text-accent-fg font-semibold"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {heroUi.tab2}
                </button>
              </div>

              {/* Project Summary */}
              <div className="mb-5">
                <p className="font-mono text-[11px] text-accent mb-1">
                  {activeProfile.repoName}
                </p>
                <h2 className="font-sans text-lg font-bold text-fg leading-snug mb-2">
                  {activeCopy.title}
                </h2>
                <p className="text-xs sm:text-sm text-fg-muted leading-relaxed line-clamp-3">
                  {activeCopy.summary}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {activeCopy.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border bg-bg px-2.5 py-2"
                  >
                    <div className="font-mono text-[9px] uppercase tracking-wider text-fg-subtle truncate">
                      {m.label}
                    </div>
                    <div className="font-mono text-xs font-semibold text-fg mt-0.5 truncate">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architecture Layers */}
              <div className="space-y-1.5 mb-5">
                {activeCopy.architectureFlow.slice(0, 3).map((step) => (
                  <div
                    key={step.layer}
                    className="flex items-center justify-between gap-3 rounded-md bg-bg/70 border border-border/70 px-3 py-1.5"
                  >
                    <span className="font-mono text-[10px] text-accent font-medium shrink-0">
                      {step.layer}
                    </span>
                    <span className="font-mono text-[11px] text-fg-muted truncate">
                      {step.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2.5 pt-4 border-t border-border/80">
                <a
                  href="#projects"
                  onClick={(e) => handleScrollClick(e, "#projects")}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium py-2 px-3 rounded-md bg-bg border border-border hover:border-accent text-fg hover:text-accent transition-colors cursor-pointer"
                >
                  <span>{heroUi.inspect}</span>
                  <ArrowRight size={13} />
                </a>
                <a
                  href={activeProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium py-2 px-3 rounded-md border border-border hover:border-border-strong bg-bg text-fg-muted hover:text-fg transition-colors"
                >
                  <IconBrandGithub size={14} />
                  <span>Repo</span>
                </a>
              </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
