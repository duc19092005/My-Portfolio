import {
  Cpu,
  Database,
  Terminal,
  ShieldCheck,
  Languages,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

interface SkillTag {
  name: string;
  primary?: boolean;
}

const SKILL_META_I18N = {
  vi: {
    legendCore: "Cốt lõi / Dự án chính",
    legendSupport: "Đã thực hành",
    vietnamese: "Tiếng Việt (Bản ngữ)",
    certified: "Đã chứng nhận",
    strengths: "Thế mạnh:",
  },
  en: {
    legendCore: "Core / Main projects",
    legendSupport: "Hands-on experience",
    vietnamese: "Vietnamese (Native)",
    certified: "Certified",
    strengths: "Strengths:",
  },
  ru: {
    legendCore: "Основные / Главные проекты",
    legendSupport: "Практический опыт",
    vietnamese: "Вьетнамский (Родной)",
    certified: "Подтверждено",
    strengths: "Сильные стороны:",
  },
} as const;

export default function Skills() {
  const { t, language } = useLanguage();
  const meta = SKILL_META_I18N[language];

  const groups: {
    id: string;
    icon: typeof Cpu;
    title: string;
    desc: string;
    tags: SkillTag[];
  }[] = [
    {
      id: "backend",
      icon: Cpu,
      title: t.skills.cardBackendTitle,
      desc: t.skills.cardBackendDesc,
      tags: [
        { name: "C# (.NET)", primary: true },
        { name: "ASP.NET Core 8", primary: true },
        { name: "TypeScript", primary: true },
        { name: "NestJS 10 / Node.js", primary: true },
        { name: "FastAPI / LangChain" },
        { name: "React + Vite" },
      ],
    },
    {
      id: "databases",
      icon: Database,
      title: t.skills.cardDatabaseTitle,
      desc: t.skills.cardDatabaseDesc,
      tags: [
        { name: "MS SQL Server", primary: true },
        { name: "PostgreSQL / Prisma", primary: true },
        { name: "Redis", primary: true },
        { name: "MongoDB" },
        { name: "Qdrant Vector DB" },
      ],
    },
    {
      id: "architecture",
      icon: Terminal,
      title: t.skills.cardToolsTitle,
      desc: t.skills.cardToolsDesc,
      tags: [
        { name: "JWT / RBAC / WebSocket", primary: true },
        { name: "Docker / Compose", primary: true },
        { name: "Git & Unit Testing", primary: true },
        { name: "OOP / SOLID / DDD" },
        { name: "gRPC" },
      ],
    },
    {
      id: "blockchain",
      icon: ShieldCheck,
      title: t.skills.cardBlockchainTitle,
      desc: t.skills.cardBlockchainDesc,
      tags: [
        { name: "Solidity 0.8" },
        { name: "Hardhat / Ethers.js" },
        { name: "Merkle Trees" },
        { name: "IPFS" },
        { name: "ERC-1155" },
        { name: "Zero-PII On-Chain" },
        { name: "Python" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-16 md:py-20 bg-transparent border-b border-border/70 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          index="03"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          rightSlot={
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-fg-subtle shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>{meta.legendCore}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-border-strong bg-bg" />
                <span>{meta.legendSupport}</span>
              </span>
            </div>
          }
        />

        {/* Balanced 2x2 Grid — No arbitrary percentage bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {groups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <ScrollReveal key={group.id} delay={idx * 0.04} className="flex">
                <div className="surface-card w-full rounded-xl border border-border bg-bg-elevated/75 p-6 flex flex-col gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon size={17} className="text-accent shrink-0" />
                      <h3 className="font-sans text-base font-bold text-fg">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                      {group.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                    {group.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className={
                          tag.primary
                            ? "font-mono text-xs px-3 py-1 rounded-md border border-accent/35 bg-accent-soft/60 text-fg font-medium"
                            : "font-mono text-xs px-3 py-1 rounded-md border border-border bg-bg text-fg-muted"
                        }
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Clean Single-Level Languages & IELTS Strip */}
        <ScrollReveal delay={0.14}>
          <div className="surface-card mt-5 rounded-xl border border-border bg-bg-elevated/75 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 md:pr-6 md:border-r md:border-border/70">
              <div className="flex items-center gap-2 text-fg-subtle font-mono text-[11px] uppercase tracking-wider mb-2">
                <Languages size={14} className="text-accent" />
                <span>{t.skills.certificateTitle || "Languages & Certificate"}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-3 mb-2.5">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-fg tracking-tight">
                  IELTS <span className="text-accent">5.5</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={13} />
                  <span>{meta.certified}</span>
                </span>
              </div>
              <p className="text-xs text-fg-muted mb-2">
                {meta.strengths}{" "}
                <span className="text-fg font-medium">
                  Listening · Reading · Speaking
                </span>
              </p>
              <p className="font-mono text-[11px] text-fg-subtle">
                {meta.vietnamese}
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h4 className="font-sans text-sm font-semibold text-fg">
                  {t.skills.ieltsTargetTitle}
                </h4>
                <span className="font-mono text-[11px] text-accent font-medium">
                  Target: 05/2027
                </span>
              </div>
              <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
                {t.skills.ieltsTargetNote}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
