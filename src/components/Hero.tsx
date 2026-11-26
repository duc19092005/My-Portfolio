import {
  ArrowRight,
  Sparkles,
  Cpu,
  ShieldCheck,
  Mail,
  Layers,
  FileDown,
  ExternalLink,
} from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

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
      className="relative min-h-[100dvh] flex flex-col justify-center bg-transparent text-fg-muted px-6 md:px-12 py-24 md:py-28 border-b border-border/60 snap-start scroll-mt-[88px] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Top Status Pill + GitHub Profile Badge */}
        <ScrollReveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-bg-elevated/75 backdrop-blur-md shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-fg-muted tracking-wide">
              {t.hero.statusPill}
            </span>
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

        {/* Main Hero Card */}
        <ScrollReveal delay={0.05}>
          <div className="relative border border-border/90 bg-bg-elevated/75 backdrop-blur-xl hover:border-border-strong transition-all duration-300 rounded-2xl p-8 sm:p-12 md:p-14 shadow-lg overflow-hidden">
            {/* Subtle looping shimmer bar along top edge */}
            <motion.div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-70"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            />

            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-accent" />
              <span className="font-mono text-xs text-accent font-bold tracking-widest uppercase">
                {t.hero.subtitle}
              </span>
            </div>

            <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-fg leading-[1.05] mb-6">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-xl text-fg-muted leading-relaxed mb-8 max-w-2xl font-sans">
              {t.hero.subtext}
            </p>

            {/* Flagship Repo Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div className="rounded-xl border border-border/80 bg-bg/60 backdrop-blur-sm px-4 py-3">
                <div className="font-mono text-xl font-extrabold text-fg">{t.hero.stat1Value}</div>
                <div className="font-mono text-[11px] text-fg-subtle uppercase tracking-wider mt-0.5">
                  {t.hero.stat1Label}
                </div>
              </div>
              <div className="rounded-xl border border-border/80 bg-bg/60 backdrop-blur-sm px-4 py-3">
                <div className="font-mono text-xl font-extrabold text-accent">
                  2 Flagship Systems
                </div>
                <div className="font-mono text-[11px] text-fg-subtle uppercase tracking-wider mt-0.5">
                  {language === "vi" ? "KLTN & Galaxiad Cinema" : "KLTN & Galaxiad Cinema"}
                </div>
              </div>
              <div className="rounded-xl border border-border/80 bg-bg/60 backdrop-blur-sm px-4 py-3">
                <div className="font-mono text-xl font-extrabold text-emerald-500">
                  {t.hero.stat3Value}
                </div>
                <div className="font-mono text-[11px] text-fg-subtle uppercase tracking-wider mt-0.5">
                  {t.hero.stat3Label}
                </div>
              </div>
            </div>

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
                className="inline-flex items-center gap-2 border border-border hover:border-border-strong bg-bg/70 text-fg transition-colors px-6 py-3.5 rounded-lg font-medium text-sm cursor-pointer"
              >
                <Mail size={16} className="text-accent" />
                <span>{t.hero.btnContact}</span>
              </a>
            </div>

            {/* Core Pillars */}
            <div className="flex flex-wrap gap-2.5 pt-6 border-t border-border/80">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-md border border-border">
                <Layers size={14} className="text-accent" />
                {t.hero.badgeArchitecture}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-md border border-border">
                <Cpu size={14} className="text-accent" />
                {t.hero.badgePerformance}
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-fg bg-bg/70 px-3 py-1.5 rounded-md border border-border">
                <ShieldCheck size={14} className="text-accent" />
                {t.hero.badgeSecurity}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Infinite Looping Tech Stack Marquee */}
        <ScrollReveal delay={0.12} className="mt-6">
          <div className="relative overflow-hidden rounded-xl border border-border/70 bg-bg-elevated/60 backdrop-blur-md py-3">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-bg to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-bg to-transparent z-10" />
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
      </div>
    </section>
  );
}
