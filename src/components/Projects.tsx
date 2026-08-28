import {
  IconBrandGithub,
  IconExternalLink,
  IconShieldCheck,
  IconVideo,
  IconFileCode,
  IconSparkles,
  IconCpu,
} from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

interface ProjectMeta {
  id: "kltn" | "cinema" | "traceability";
  code: string;
  timeline: string;
  technologies: string[];
  links: {
    github?: string;
    githubContract?: string;
    liveDemo?: string;
    demoVideo?: string;
  };
}

const projectsMeta: ProjectMeta[] = [
  {
    id: "kltn",
    code: "SYS-BC-03",
    timeline: "05/2026 - 08/2026",
    technologies: [
      "NestJS 10",
      "TypeScript",
      "Solidity 0.8",
      "Hardhat",
      "PostgreSQL",
      "Prisma",
      "Merkle Tree",
      "IPFS",
      "React",
      "Expo Mobile",
      "Docker",
      "Multi-AI Gateway",
    ],
    links: {
      github: "https://github.com/duc19092005/KLTN",
    },
  },
  {
    id: "cinema",
    code: "SYS-NET-01",
    timeline: "01/2026 - 04/2026",
    technologies: [
      "C#",
      "ASP.NET Core 8",
      "React",
      "TypeScript",
      "Vite",
      "SQL Server",
      "Redis",
      "Qdrant",
      "FastAPI",
      "LangChain",
      "DeepSeek",
      "gRPC",
      "WebSocket",
      "Docker",
      "VNPay",
    ],
    links: {
      github: "https://github.com/duc19092005/galaxiad-cinema-core",
      liveDemo: "https://galaxiad-cinema-core-gamma.vercel.app/",
    },
  },
  {
    id: "traceability",
    code: "SYS-DAPP-02",
    timeline: "10/2025 - 12/2025",
    technologies: [
      "Solidity 0.8",
      "Hardhat",
      "TypeScript",
      "Ethers.js",
      "OpenZeppelin",
      "ERC-1155",
      "Hardhat Ignition",
      "Mocha/Chai",
      "TypeChain",
      "Pione Chain",
      "Sepolia",
    ],
    links: {
      githubContract: "https://github.com/thuphamfintechtai/drug-traceability-contracts",
    },
  },
];

export default function Projects() {
  const { t } = useLanguage();

  const getBadgeText = (id: ProjectMeta["id"]) => {
    if (id === "kltn") return t.projects.badgeThesis;
    if (id === "traceability") return t.projects.badgeHackathon;
    return t.projects.badgeSolo;
  };

  const flagship = projectsMeta[0]; // KLTN
  const flagshipTrans = t.projects.items[flagship.id];
  const secondaryProjects = projectsMeta.slice(1);

  return (
    <section
      id="projects"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-bg"
    >
      <ScrollReveal className="mb-10 text-left">
        <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
          {t.projects.eyebrow}
        </span>
        <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-fg uppercase tracking-wide">
          {t.projects.title}
        </h2>
      </ScrollReveal>

      <div className="space-y-8">
        {/* Featured Flagship Card (KLTN) */}
        <ScrollReveal>
          <div className="border border-border hover:border-border-strong bg-bg-elevated/90 transition-all duration-300 rounded-lg p-7 md:p-9 shadow-xs group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent tracking-wider font-bold px-2.5 py-1 rounded-sm bg-accent-soft border border-accent/20">
                  [{flagship.code}]
                </span>
                <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] rounded-sm border border-emerald-500/20 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <IconSparkles size={12} />
                  {t.projects.badgeFeatured}
                </span>
              </div>
              <span className="font-mono text-xs text-fg-subtle">{flagship.timeline}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Details (Span 7) */}
              <div className="lg:col-span-7">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-fg tracking-wide uppercase group-hover:text-accent transition-colors leading-tight mb-2">
                  {flagshipTrans.title}
                </h3>
                <span className="font-mono text-xs text-accent block mb-5 font-semibold">
                  {flagshipTrans.role}
                </span>

                <ul className="space-y-3 mb-6 text-xs sm:text-sm text-fg-muted leading-relaxed">
                  {flagshipTrans.desc.map((desc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <IconShieldCheck size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side Matrix & Actions (Span 5) */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full bg-bg border border-border rounded-lg p-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <IconCpu size={15} className="text-accent" />
                    <span className="font-mono text-xs text-fg font-bold uppercase tracking-wider">
                      Tech Stack Architecture
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {flagship.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] text-fg bg-bg-elevated px-2.5 py-1 border border-border rounded-sm uppercase tracking-wide"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border/80">
                  {flagship.links.github && (
                    <a
                      href={flagship.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full font-mono text-xs text-fg hover:text-accent transition-colors border border-border hover:border-accent bg-bg-elevated px-4 py-2.5 rounded-md font-semibold"
                    >
                      <IconBrandGithub size={15} />
                      <span>{t.projects.repoLink} (duc19092005/KLTN)</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Secondary Projects (2-Column Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project, idx) => {
            const trans = t.projects.items[project.id];
            const badgeText = getBadgeText(project.id);

            return (
              <ScrollReveal key={project.id} delay={0.08 * (idx + 1)}>
                <div className="border border-border bg-bg-elevated/90 hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-7 flex flex-col justify-between h-full group shadow-xs">
                  <div>
                    <div className="flex justify-between items-center mb-5">
                      <span className="font-mono text-[11px] text-accent tracking-wider font-bold px-2 py-0.5 rounded-sm bg-accent-soft border border-accent/20">
                        [{project.code}]
                      </span>
                      <span className="font-mono text-[11px] text-fg-subtle">
                        {project.timeline}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <h3 className="text-lg sm:text-xl font-bold text-fg tracking-wide uppercase group-hover:text-accent transition-colors leading-snug">
                        {trans.title}
                      </h3>
                      {badgeText && (
                        <span className="px-2 py-0.5 bg-accent-soft text-accent font-mono text-[9px] rounded-sm border border-accent/20 uppercase tracking-wider shrink-0 self-start">
                          {badgeText}
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-xs text-fg-muted block mb-4 italic">
                      {trans.role}
                    </span>

                    <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {trans.desc.map((desc, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <IconShieldCheck size={14} className="text-accent mt-0.5 shrink-0" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5 border-t border-border/80 pt-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] text-fg bg-bg px-2 py-0.5 border border-border rounded-sm uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted hover:text-fg transition-colors border border-border hover:border-border-strong px-3 py-2 rounded-md bg-bg"
                        >
                          <IconBrandGithub size={13} />
                          <span>{t.projects.repoLink}</span>
                        </a>
                      )}
                      {project.links.githubContract && (
                        <a
                          href={project.links.githubContract}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted hover:text-fg transition-colors border border-border hover:border-border-strong px-3 py-2 rounded-md bg-bg"
                        >
                          <IconFileCode size={13} />
                          <span>{t.projects.contractLink}</span>
                        </a>
                      )}
                      {project.links.liveDemo && (
                        <a
                          href={project.links.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-invert-fg bg-invert hover:opacity-90 transition-opacity px-3 py-2 rounded-md font-semibold"
                        >
                          <IconExternalLink size={13} />
                          <span>{t.projects.liveLink}</span>
                        </a>
                      )}
                      {project.links.demoVideo && (
                        <a
                          href={project.links.demoVideo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-fg bg-accent hover:opacity-90 transition-opacity px-3 py-2 rounded-md font-semibold"
                        >
                          <IconVideo size={13} />
                          <span>{t.projects.videoLink}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

