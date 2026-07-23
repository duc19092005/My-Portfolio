import {
  IconBrandGithub,
  IconExternalLink,
  IconShieldCheck,
  IconVideo,
  IconFileCode,
} from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

interface ProjectMeta {
  id: "cinema" | "traceability";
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

  return (
    <section
      id="projects"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-bg"
    >
      <ScrollReveal className="mb-12 text-left">
        <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
          {t.projects.eyebrow}
        </span>
        <h2 className="font-sans text-4xl font-extrabold text-fg uppercase tracking-wide">
          {t.projects.title}
        </h2>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-8">
        {projectsMeta.map((project, idx) => {
          const trans = t.projects.items[project.id];
          const badgeText =
            project.id === "cinema" ? t.projects.badgeSolo : t.projects.badgeHackathon;

          return (
            <ScrollReveal key={project.id} delay={idx * 0.08}>
              <div className="border border-border bg-bg-elevated hover:border-border-strong transition-colors duration-300 rounded-sm p-6 md:p-8 flex flex-col justify-between h-full group">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-[10px] text-accent tracking-widest font-bold">
                    [{project.code}]
                  </span>
                  <span className="font-mono text-[10px] text-fg-subtle">{project.timeline}</span>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-fg tracking-wide uppercase group-hover:text-accent transition-colors leading-tight">
                      {trans.title}
                    </h3>
                    {badgeText && (
                      <span className="px-2 py-0.5 bg-accent-soft text-accent font-mono text-[8px] rounded-sm border border-accent/20 uppercase tracking-widest sm:shrink-0 self-start mt-1">
                        {badgeText}
                      </span>
                    )}
                  </div>

                  <span className="font-mono text-xs text-fg-muted block mb-4 italic">
                    {trans.role}
                  </span>

                  <ul className="space-y-3 mb-6 text-sm text-fg-muted leading-relaxed">
                    {trans.desc.map((desc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <IconShieldCheck size={14} className="text-accent mt-1 shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6 border-t border-border pt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[9px] text-fg bg-bg-muted px-2 py-0.5 border border-border rounded-sm uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-fg transition-colors border border-border hover:border-border-strong px-3 py-2 rounded-sm bg-bg"
                      >
                        <IconBrandGithub size={12} />
                        <span>{t.projects.repoLink}</span>
                      </a>
                    )}
                    {project.links.githubContract && (
                      <a
                        href={project.links.githubContract}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-fg transition-colors border border-border hover:border-border-strong px-3 py-2 rounded-sm bg-bg"
                      >
                        <IconFileCode size={12} />
                        <span>{t.projects.contractLink}</span>
                      </a>
                    )}
                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-invert-fg bg-invert hover:opacity-90 transition-opacity px-3 py-2 rounded-sm font-semibold"
                      >
                        <IconExternalLink size={12} />
                        <span>{t.projects.liveLink}</span>
                      </a>
                    )}
                    {project.links.demoVideo && (
                      <a
                        href={project.links.demoVideo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-accent-fg bg-accent hover:opacity-90 transition-opacity px-3 py-2 rounded-sm font-semibold"
                      >
                        <IconVideo size={12} />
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
    </section>
  );
}
