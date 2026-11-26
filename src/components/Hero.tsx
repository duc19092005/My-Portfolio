import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Cpu,
  ShieldCheck,
  Mail,
  Layers,
  FileDown,
  ExternalLink,
  Terminal,
  ChevronDown,
} from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { FLAGSHIP_PROFILES } from "../data/repoProfiles";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

const TECH_MARQUEE_ITEMS = [
  "NestJS 10",
  "ASP.NET Core 8",
  "React 19",
  "TypeScript",
  "Solidity 0.8",
  "Hardhat",
  "LangChain Agent",
  "DeepSeek LLM",
  "PostgreSQL",
  "SQL Server",
  "Redis",
  "Qdrant Vector DB",
  "gRPC",
  "WebSocket",
  "Merkle Tree",
  "IPFS",
  "Docker",
];

export default function Hero() {
  const { t, language } = useLanguage();
  const [activeRepoIdx, setActiveRepoIdx] = useState<0 | 1>(0);

  const activeProfile = FLAGSHIP_PROFILES[activeRepoIdx];
  const activeCopy = activeProfile[language];

  const heroUi = {
    vi: { inspect: "Chi tiết Profile", scroll: "Cuộn xuống" },
    en: { inspect: "Inspect Profile", scroll: "Scroll" },
    ru: { inspect: "Подробнее", scroll: "Вниз" },
  }[language];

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
      className="relative min-h-[100dvh] flex flex-col justify-center bg-transparent text-fg-muted px-6 md:px-12 pt-24 pb-16 border-b border-border/70 snap-start scroll-mt-[88px] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Top Status Bar */}
        <ScrollReveal className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-accent-soft text-accent border border-accent/30">
              01
            </span>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-bg-elevated/75 backdrop-blur-md shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-fg-muted tracking-wide">
                {t.hero.statusPill}
              </span>
            </div>
          </div>

          <a
            href="https://github.com/duc19092005"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-bg-elevated/75 backdrop-blur-md hover:border-accent/60 hover:text-accent transition-all font-mono text-xs text-fg-muted"
          >
            <IconBrandGithub size={14} className="text-accent" />
            <span>github.com/duc19092005</span>
            <ExternalLink size={12} className="opacity-70" />
          </a>
        </ScrollReveal>

        {/* Asymmetric 12-Col Bento Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Editorial Identity & CTAs */}
          <ScrollReveal delay={0.04} className="lg:col-span-7 flex">
            <SpotlightCard className="w-full border border-border/90 bg-bg-elevated/75 backdrop-blur-xl hover:border-border-strong transition-all duration-300 rounded-2xl p-8 sm:p-10 md:p-12 shadow-lg flex flex-col justify-between">
              {/* Looping solid accent bar */}
              <motion.div
                aria-hidden="true"
                className="absolute top-0 left-0 w-36 h-[2px] bg-accent"
                animate={{ x: ["-150%", "650%"] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={17} className="text-accent" />
                  <span className="font-mono text-xs text-accent font-bold tracking-widest uppercase">
                    {t.hero.subtitle}
                  </span>
                </div>

                <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.04] mb-5 text-fg">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg text-fg-muted leading-relaxed mb-8 max-w-2xl font-sans">
                  {t.hero.subtext}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 mb-8">
                  <a
                    href="#projects"
                    onClick={(e) => handleScrollClick(e, "#projects")}
                    className="inline-flex items-center gap-2.5 bg-invert text-invert-fg hover:opacity-90 transition-all px-6 py-3.5 rounded-xl font-semibold text-sm shadow-sm group cursor-pointer"
                  >
                    <span>{t.hero.btnProjects}</span>
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    href="/cv/TranAnhDuc_Software_Engineer.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download="TranAnhDuc_Software_Engineer.pdf"
                    className="inline-flex items-center gap-2 border border-accent/40 hover:border-accent bg-accent-soft text-accent transition-all px-5 py-3.5 rounded-xl font-semibold text-sm shadow-xs"
                  >
                    <FileDown size={17} />
                    <span>{t.hero.btnDownloadCV || "Tải CV (PDF)"}</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => handleScrollClick(e, "#contact")}
                    className="inline-flex items-center gap-2 border border-border hover:border-border-strong bg-bg/70 text-fg transition-colors px-5 py-3.5 rounded-xl font-medium text-sm cursor-pointer"
                  >
                    <Mail size={16} className="text-accent" />
                    <span>{t.hero.btnContact}</span>
                  </a>
                </div>
              </div>

              {/* Core Pillars */}
              <div className="relative z-10 flex flex-wrap gap-2.5 pt-6 border-t border-border/80">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-lg border border-border">
                  <Layers size={14} className="text-accent" />
                  {t.hero.badgeArchitecture}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-lg border border-border">
                  <Cpu size={14} className="text-accent" />
                  {t.hero.badgePerformance}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-lg border border-border">
                  <ShieldCheck size={14} className="text-accent" />
                  {t.hero.badgeSecurity}
                </span>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Right 5 Cols: Interactive Flagship Telemetry Console */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 flex">
            <SpotlightCard className="w-full border border-border/90 bg-bg-elevated/80 backdrop-blur-xl hover:border-border-strong transition-all duration-300 rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between">
              <div className="relative z-10">
                {/* Console Header */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-border/80">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-fg">
                    <Terminal size={15} className="text-accent" />
                    <span>FLAGSHIP_CONSOLE</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>LIVE REPOS</span>
                  </div>
                </div>

                {/* Interactive Repo Switcher Tabs */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-bg/80 border border-border mb-5">
                  <button
                    type="button"
                    onClick={() => setActiveRepoIdx(0)}
                    className={`font-mono text-xs py-2 px-3 rounded-lg transition-all cursor-pointer font-semibold ${
                      activeRepoIdx === 0
                        ? "bg-accent text-accent-fg shadow-xs"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    01 · KLTN
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveRepoIdx(1)}
                    className={`font-mono text-xs py-2 px-3 rounded-lg transition-all cursor-pointer font-semibold ${
                      activeRepoIdx === 1
                        ? "bg-accent text-accent-fg shadow-xs"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    02 · Galaxiad
                  </button>
                </div>

                {/* Active Profile Preview */}
                <div className="mb-5">
                  <div className="font-mono text-[11px] text-accent uppercase tracking-wider mb-1">
                    {activeProfile.repoName}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-fg leading-snug mb-2">
                    {activeCopy.title}
                  </h3>
                  <p className="text-xs text-fg-muted leading-relaxed line-clamp-3">
                    {activeCopy.summary}
                  </p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {activeCopy.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-border bg-bg/70 px-2.5 py-2.5"
                    >
                      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-subtle truncate">
                        {m.label}
                      </div>
                      <div className="font-mono text-xs font-bold text-fg mt-0.5 truncate">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Architecture Layers Mini-List */}
                <div className="space-y-2 mb-5">
                  {activeCopy.architectureFlow.slice(0, 3).map((step) => (
                    <div
                      key={step.layer}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-bg/50 px-3 py-2"
                    >
                      <span className="font-mono text-[10px] text-accent font-semibold">
                        {step.layer}
                      </span>
                      <span className="font-mono text-[11px] text-fg truncate">
                        {step.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Console Footer Actions */}
              <div className="relative z-10 flex items-center gap-2.5 pt-4 border-t border-border/80">
                <a
                  href="#projects"
                  onClick={(e) => handleScrollClick(e, "#projects")}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 font-mono text-xs font-semibold py-2.5 px-3 rounded-lg bg-bg border border-border hover:border-accent text-fg hover:text-accent transition-colors cursor-pointer"
                >
                  <span>{heroUi.inspect}</span>
                  <ArrowRight size={13} />
                </a>
                <a
                  href={activeProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-semibold py-2.5 px-3 rounded-lg border border-border hover:border-accent bg-bg-elevated text-fg-muted hover:text-accent transition-colors"
                >
                  <IconBrandGithub size={14} />
                  <span>Repo</span>
                </a>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>

        {/* Infinite Looping Tech Stack Marquee */}
        <ScrollReveal delay={0.14} className="mt-6">
          <div className="relative overflow-hidden rounded-xl border border-border bg-bg-elevated/85 py-3">
            <div className="animate-marquee flex items-center gap-3">
              {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs text-fg-muted px-3.5 py-1 rounded-full border border-border/70 bg-bg/60"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Subtle Scroll Indicator */}
        <div className="mt-6 flex justify-center">
          <a
            href="#about"
            onClick={(e) => handleScrollClick(e, "#about")}
            aria-label="Scroll to About"
            className="inline-flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-fg-subtle hover:text-accent transition-colors cursor-pointer"
          >
            <span>{heroUi.scroll}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={15} />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
