import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ExternalLink,
  Layers,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import type { FlagshipProfile } from "../data/repoProfiles";
import { useLanguage } from "../context/LanguageContext";

interface ProjectDetailModalProps {
  profile: FlagshipProfile | null;
  onClose: () => void;
}

const MODAL_UI = {
  vi: {
    problem: "Bài toán đặt ra",
    solution: "Giải pháp kiến trúc",
    flow: "Luồng Kiến Trúc Hệ Thống (End-to-End Flow)",
    highlights: "Điểm nhấn kỹ thuật",
    liveDemo: "Mở Live Demo",
  },
  en: {
    problem: "The Problem",
    solution: "Architectural Solution",
    flow: "System Architecture Flow",
    highlights: "Engineering Highlights",
    liveDemo: "Open Live Demo",
  },
  ru: {
    problem: "Постановка задачи",
    solution: "Архитектурное решение",
    flow: "Поток архитектуры системы (End-to-End)",
    highlights: "Ключевые технические решения",
    liveDemo: "Открыть Live Demo",
  },
} as const;

export default function ProjectDetailModal({ profile, onClose }: ProjectDetailModalProps) {
  const { language } = useLanguage();
  const ui = MODAL_UI[language];

  useEffect(() => {
    if (!profile) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [profile, onClose]);

  const content = profile ? profile[language] : null;

  return (
    <AnimatePresence>
      {profile && content && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={content.title}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88dvh] overflow-y-auto rounded-2xl border border-border-strong bg-bg-elevated text-fg-muted shadow-2xl p-6 sm:p-8 md:p-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-0 float-right z-10 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-bg/90 text-fg-muted hover:text-fg hover:border-accent transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div className="mb-6 pr-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-accent font-bold px-2.5 py-1 rounded-md bg-accent-soft border border-accent/25">
                  {profile.code}
                </span>
                <span className="font-mono text-xs text-fg-subtle">{profile.repoName}</span>
                <span className="font-mono text-xs text-fg-subtle">· {profile.timeline}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-2">
                {content.title}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-accent">{content.subtitle}</p>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              {content.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border bg-bg/80 px-4 py-3"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                    {metric.label}
                  </div>
                  <div className="font-mono text-base sm:text-lg font-bold text-fg mt-0.5">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="rounded-xl border border-border bg-bg/60 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">
                  <ShieldAlert size={15} />
                  <span>{ui.problem}</span>
                </div>
                <p className="text-sm leading-relaxed text-fg-muted">{content.problem}</p>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent-soft/40 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent mb-2">
                  <Sparkles size={15} />
                  <span>{ui.solution}</span>
                </div>
                <p className="text-sm leading-relaxed text-fg">{content.solution}</p>
              </div>
            </div>

            {/* System Architecture Pipeline */}
            <div className="mb-8">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-fg mb-4">
                <Layers size={15} className="text-accent" />
                <span>{ui.flow}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {content.architectureFlow.map((step, idx) => (
                  <div
                    key={step.layer}
                    className="relative rounded-xl border border-border bg-bg/80 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] font-bold text-accent uppercase tracking-wider">
                          {step.layer}
                        </span>
                        {idx < content.architectureFlow.length - 1 && (
                          <ArrowRight size={13} className="text-fg-subtle hidden lg:block" />
                        )}
                      </div>
                      <h4 className="font-sans text-sm font-bold text-fg mb-1.5">{step.title}</h4>
                      <p className="text-xs text-fg-muted leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Highlights */}
            <div className="mb-8">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-fg mb-3">
                {ui.highlights}
              </h4>
              <ul className="space-y-2.5">
                {content.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <CheckCircle2 size={16} className="text-accent mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Layers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {content.techLayers.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-border bg-bg/60 p-4"
                >
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent mb-2.5">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-fg bg-bg-elevated px-2.5 py-1 rounded-md border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-5 border-t border-border">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2.5 rounded-lg border border-border hover:border-accent bg-bg text-fg hover:text-accent transition-colors"
              >
                <IconBrandGithub size={15} />
                <span>{profile.repoName}</span>
              </a>

              {profile.liveDemoUrl && (
                <a
                  href={profile.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2.5 rounded-lg bg-accent text-accent-fg hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={15} />
                  <span>{ui.liveDemo}</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
