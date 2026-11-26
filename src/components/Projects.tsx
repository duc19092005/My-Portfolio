import { useState } from "react";
import {
  IconBrandGithub,
  IconExternalLink,
  IconShieldCheck,
  IconSparkles,
  IconCpu,
  IconStar,
  IconLayoutGrid,
  IconArrowsMaximize,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import {
  FLAGSHIP_PROFILES,
  SECONDARY_REPOS,
  type FlagshipProfile,
} from "../data/repoProfiles";

export default function Projects() {
  const { language, t } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState<FlagshipProfile | null>(null);

  return (
    <section
      id="projects"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-transparent"
    >
      {/* Section Header */}
      <ScrollReveal className="mb-12 text-left">
        <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
          {t.projects.eyebrow}
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-fg uppercase tracking-wide">
            {language === "vi"
              ? "2 Dự Án Trọng Tâm & Hệ Sinh Thái GitHub"
              : "2 Flagship Profiles & GitHub Ecosystem"}
          </h2>
          <a
            href="https://github.com/duc19092005?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-accent transition-colors"
          >
            <IconBrandGithub size={15} />
            <span>
              {language === "vi" ? "Xem tất cả 9 repositories" : "View all 9 repositories"}
            </span>
            <IconExternalLink size={13} />
          </a>
        </div>
      </ScrollReveal>

      {/* 2 Flagship Profiles (KLTN & Galaxiad Cinema Core) */}
      <div className="space-y-8 mb-14">
        {FLAGSHIP_PROFILES.map((profile, idx) => {
          const content = language === "vi" ? profile.vi : profile.en;
          const isCyan = profile.accentColor === "cyan";

          return (
            <ScrollReveal key={profile.id} delay={idx * 0.08}>
              <div className="relative border border-border/90 hover:border-border-strong bg-bg-elevated/75 backdrop-blur-xl transition-all duration-300 rounded-2xl p-7 md:p-9 shadow-md group overflow-hidden">
                {/* Subtle looping accent light sweep */}
                <motion.div
                  aria-hidden="true"
                  className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none -z-10 ${
                    isCyan ? "bg-accent/10" : "bg-emerald-500/10"
                  }`}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.85, 0.55] }}
                  transition={{ duration: 6 + idx * 1.5, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-accent tracking-wider font-bold px-2.5 py-1 rounded-md bg-accent-soft border border-accent/25">
                      {profile.code}
                    </span>
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] rounded-md border border-emerald-500/20 font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <IconSparkles size={13} />
                      {content.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                      <IconStar size={12} />
                      {profile.stars}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-fg-subtle">{profile.timeline}</span>
                </div>

                {/* Main 12-Col Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Details (Span 7) */}
                  <div className="lg:col-span-7">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-fg tracking-tight group-hover:text-accent transition-colors leading-tight mb-2">
                      {content.title}
                    </h3>
                    <span className="font-mono text-xs text-accent block mb-4 font-semibold">
                      {content.role} · {profile.repoName}
                    </span>

                    <p className="text-sm sm:text-base text-fg-muted leading-relaxed mb-5">
                      {content.summary}
                    </p>

                    {/* Metrics Row */}
                    <div className="grid grid-cols-3 gap-2.5 mb-5">
                      {content.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-border/80 bg-bg/65 px-3 py-2.5"
                        >
                          <div className="font-mono text-[10px] text-fg-subtle uppercase tracking-wider">
                            {m.label}
                          </div>
                          <div className="font-mono text-xs sm:text-sm font-bold text-fg mt-0.5 truncate">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {content.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <IconShieldCheck size={16} className="text-accent mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Side Stack & Actions (Span 5) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full bg-bg/70 border border-border rounded-xl p-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <IconCpu size={15} className="text-accent" />
                        <span className="font-mono text-xs text-fg font-bold uppercase tracking-wider">
                          Tech Stack Architecture
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {profile.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] text-fg bg-bg-elevated px-2.5 py-1 border border-border rounded-md uppercase tracking-wide"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-border/80">
                      <button
                        type="button"
                        onClick={() => setSelectedProfile(profile)}
                        className="inline-flex items-center justify-center gap-2 w-full font-mono text-xs bg-invert text-invert-fg hover:opacity-90 transition-opacity px-4 py-2.5 rounded-lg font-semibold cursor-pointer"
                      >
                        <IconArrowsMaximize size={15} />
                        <span>
                          {language === "vi"
                            ? "Xem Kiến Trúc & Case Study"
                            : "View Architecture & Case Study"}
                        </span>
                      </button>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={profile.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs text-fg hover:text-accent transition-colors border border-border hover:border-accent bg-bg-elevated px-3.5 py-2.5 rounded-lg font-semibold"
                        >
                          <IconBrandGithub size={15} />
                          <span>GitHub Repo</span>
                        </a>

                        {profile.liveDemoUrl && (
                          <a
                            href={profile.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs text-accent border border-accent/40 hover:border-accent bg-accent-soft px-3.5 py-2.5 rounded-lg font-semibold transition-colors"
                          >
                            <IconExternalLink size={15} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Secondary Repositories Grid (from GitHub) */}
      <ScrollReveal>
        <div className="flex items-center gap-2 mb-5">
          <IconLayoutGrid size={16} className="text-accent" />
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-fg">
            {language === "vi"
              ? "Các Repositories Khác Trên GitHub"
              : "More Repositories on GitHub"}
          </h3>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SECONDARY_REPOS.map((repo, idx) => {
          const repoCopy = language === "vi" ? repo.vi : repo.en;
          return (
            <ScrollReveal key={repo.name} delay={0.05 * (idx + 1)}>
              <div className="border border-border/90 bg-bg-elevated/70 backdrop-blur-md hover:border-border-strong transition-all duration-300 rounded-xl p-6 flex flex-col justify-between h-full group shadow-xs">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] text-accent font-bold px-2 py-0.5 rounded bg-accent-soft border border-accent/20">
                      [{repo.code}]
                    </span>
                    <div className="flex items-center gap-2">
                      {repo.badge && (
                        <span className="font-mono text-[10px] text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                          {language === "vi" ? repo.badge.vi : repo.badge.en}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-fg-subtle">{repo.language}</span>
                    </div>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-fg group-hover:text-accent transition-colors mb-2">
                    {repoCopy.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-fg-muted leading-relaxed mb-4">
                    {repoCopy.desc}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-border/70">
                    {repo.tech.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[10px] text-fg bg-bg/80 px-2 py-0.5 border border-border rounded"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-accent transition-colors"
                  >
                    <IconBrandGithub size={15} />
                    <span>{repo.name}</span>
                    <IconExternalLink size={12} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Interactive Architecture Modal */}
      <ProjectDetailModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />
    </section>
  );
}
