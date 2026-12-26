import { useState } from "react";
import {
  IconBrandGithub,
  IconExternalLink,
  IconShieldCheck,
  IconStar,
  IconArrowsMaximize,
} from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";
import ProjectDetailModal from "./ProjectDetailModal";
import {
  FLAGSHIP_PROFILES,
  SECONDARY_REPOS,
  type FlagshipProfile,
} from "../data/repoProfiles";

const PROJECTS_UI = {
  vi: {
    sectionTitle: "Dự Án Trọng Tâm & Repositories",
    viewAllRepos: "Xem tất cả 9 repositories",
    viewArchitecture: "Xem kiến trúc & Case Study",
    moreReposTitle: "Các dự án khác trên GitHub",
    stackLabel: "Công nghệ sử dụng",
  },
  en: {
    sectionTitle: "Featured Projects & Repositories",
    viewAllRepos: "View all 9 repositories",
    viewArchitecture: "View Architecture & Case Study",
    moreReposTitle: "More repositories on GitHub",
    stackLabel: "Tech Stack",
  },
  ru: {
    sectionTitle: "Ключевые проекты и репозитории",
    viewAllRepos: "Смотреть все 9 репозиториев",
    viewArchitecture: "Архитектура и Case Study",
    moreReposTitle: "Другие репозитории на GitHub",
    stackLabel: "Стек технологий",
  },
} as const;

export default function Projects() {
  const { language, t } = useLanguage();
  const [selectedProfile, setSelectedProfile] =
    useState<FlagshipProfile | null>(null);
  const ui = PROJECTS_UI[language];

  return (
    <section
      id="projects"
      className="py-16 md:py-20 bg-bg-elevated/55 border-b border-border/70 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          index="04"
          eyebrow={t.projects.eyebrow}
          title={ui.sectionTitle}
          rightSlot={
            <a
              href="https://github.com/duc19092005?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-accent transition-colors shrink-0"
            >
              <IconBrandGithub size={15} />
              <span>{ui.viewAllRepos}</span>
              <IconExternalLink size={13} />
            </a>
          }
        />

        {/* Flagship Projects */}
        <div className="space-y-6 mb-12">
          {FLAGSHIP_PROFILES.map((profile, idx) => {
            const content = profile[language];

            return (
              <ScrollReveal key={profile.id} delay={idx * 0.06}>
                <article className="surface-card rounded-xl border border-border bg-bg-elevated/95 hover:border-border-strong transition-colors duration-300 p-6 md:p-8">
                  {/* Top meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-0.5 bg-accent-soft text-accent font-mono text-[11px] rounded-md border border-accent/25 font-medium">
                        {content.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle">
                        <IconStar size={13} className="text-amber-500" />
                        {profile.stars}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-fg-subtle">
                      {profile.timeline}
                    </span>
                  </div>

                  {/* Header */}
                  <h3 className="text-xl sm:text-2xl font-bold text-fg tracking-tight leading-snug mb-1.5">
                    {content.title}
                  </h3>
                  <p className="font-mono text-xs text-accent mb-3">
                    {content.role} · {profile.repoName}
                  </p>
                  <p className="text-sm sm:text-base text-fg-muted leading-relaxed max-w-3xl">
                    {content.summary}
                  </p>

                  {/* Unified metrics strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border rounded-lg border border-border bg-bg/70 my-6 overflow-hidden">
                    {content.metrics.map((m) => (
                      <div key={m.label} className="px-4 py-3.5">
                        <div className="font-mono text-base sm:text-lg font-bold text-fg truncate">
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] text-fg-subtle uppercase tracking-wider mt-0.5 truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Balanced 2-col body (no h-full justify-between voids) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-5 border-t border-border/70">
                    <ul className="lg:col-span-7 space-y-2.5 text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {content.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <IconShieldCheck
                            size={16}
                            className="text-accent mt-0.5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="lg:col-span-5 rounded-lg border border-border/80 bg-bg/70 p-5 space-y-5">
                      <div>
                        <h4 className="font-mono text-[11px] text-fg-subtle uppercase tracking-wider mb-3">
                          {ui.stackLabel}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {profile.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] text-fg-muted bg-bg-elevated px-2.5 py-1 border border-border rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 pt-4 border-t border-border/70">
                        <button
                          type="button"
                          onClick={() => setSelectedProfile(profile)}
                          className="inline-flex items-center justify-center gap-2 w-full font-mono text-xs bg-accent text-accent-fg hover:opacity-90 transition-opacity px-4 py-2.5 rounded-lg font-semibold cursor-pointer"
                        >
                          <IconArrowsMaximize size={15} />
                          <span>{ui.viewArchitecture}</span>
                        </button>

                        <div className="flex flex-wrap gap-2">
                          <a
                            href={profile.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs text-fg hover:text-accent transition-colors border border-border hover:border-accent bg-bg-elevated px-3.5 py-2 rounded-lg font-medium"
                          >
                            <IconBrandGithub size={15} />
                            <span>GitHub</span>
                          </a>

                          {profile.liveDemoUrl && (
                            <a
                              href={profile.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-2 font-mono text-xs text-accent border border-accent/40 hover:border-accent bg-accent-soft px-3.5 py-2 rounded-lg font-medium transition-colors"
                            >
                              <IconExternalLink size={15} />
                              <span>Live Demo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Secondary Repositories Grid */}
        <ScrollReveal>
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fg-subtle mb-4">
            {ui.moreReposTitle}
          </h3>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECONDARY_REPOS.map((repo, idx) => {
            const repoCopy = repo[language];
            return (
              <ScrollReveal key={repo.name} delay={0.04 * (idx + 1)}>
                <div className="rounded-xl border border-border bg-bg-elevated/60 hover:border-border-strong transition-colors duration-300 p-6 flex flex-col gap-4 h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] text-fg-subtle">
                        {repo.language}
                      </span>
                      {repo.badge && (
                        <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                          {repo.badge[language]}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-fg mb-1.5">
                      {repoCopy.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {repoCopy.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                    {repo.tech.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] text-fg-muted bg-bg px-2 py-0.5 border border-border rounded"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-fg hover:text-accent transition-colors mt-auto w-fit"
                  >
                    <IconBrandGithub size={15} />
                    <span>{repo.name}</span>
                    <IconExternalLink size={12} />
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ProjectDetailModal
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
        />
      </div>
    </section>
  );
}
