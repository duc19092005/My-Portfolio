import {
  Cpu,
  Database,
  Terminal,
  ShieldCheck,
  Award,
  Target,
  Headphones,
  BookOpen,
  Speech,
  CheckCircle2,
  Languages,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="py-24 bg-bg-elevated/30 backdrop-blur-[2px] border-y border-border/70 snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="mb-10 text-left">
          <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
            {t.skills.eyebrow}
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-fg uppercase tracking-wide">
            {t.skills.title}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Core Backend & Languages (Span 7) */}
          <ScrollReveal className="lg:col-span-7 flex">
            <div className="border border-border bg-bg hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-7 flex flex-col justify-between w-full shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                      <Cpu size={16} />
                    </div>
                    <h3 className="font-sans text-base font-bold text-fg">
                      {t.skills.cardBackendTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-accent font-bold px-2 py-0.5 rounded-sm bg-accent-soft border border-accent/20">
                    PRIMARY
                  </span>
                </div>
                <p className="text-xs text-fg-muted mb-5 leading-relaxed">
                  {t.skills.cardBackendDesc}
                </p>

                <div className="space-y-3.5">
                  {[
                    { name: "C# (.NET)", level: 85, highlight: true },
                    { name: "ASP.NET Core 8", level: 85, highlight: true },
                    { name: "TypeScript", level: 80, highlight: false },
                    { name: "NestJS 10 / Node.js", level: 50, highlight: false },
                    { name: "FastAPI / LangChain", level: 50, highlight: false },
                    { name: "React + Vite", level: 50, highlight: false },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className={skill.highlight ? "text-fg font-bold" : "text-fg-muted"}>
                          {skill.name}
                        </span>
                        <span className="text-accent font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-[width] duration-700 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Databases & Storage (Span 5) */}
          <ScrollReveal delay={0.06} className="lg:col-span-5 flex">
            <div className="border border-border bg-bg hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-7 flex flex-col justify-between w-full shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-3 border-b border-border pb-3">
                  <div className="w-7 h-7 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                    <Database size={16} />
                  </div>
                  <h3 className="font-sans text-base font-bold text-fg">
                    {t.skills.cardDatabaseTitle}
                  </h3>
                </div>
                <p className="text-xs text-fg-muted mb-5 leading-relaxed">
                  {t.skills.cardDatabaseDesc}
                </p>

                <div className="space-y-3.5">
                  {[
                    { name: "MS SQL Server", level: 80, highlight: true },
                    { name: "PostgreSQL / Prisma", level: 60, highlight: false },
                    { name: "Redis (Cache & Locks)", level: 60, highlight: false },
                    { name: "MongoDB", level: 60, highlight: false },
                    { name: "Qdrant (Vector DB)", level: 50, highlight: false },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className={skill.highlight ? "text-fg font-bold" : "text-fg-muted"}>
                          {skill.name}
                        </span>
                        <span className="text-accent font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-[width] duration-700 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Blockchain & Smart Contracts (Span 6) */}
          <ScrollReveal delay={0.1} className="lg:col-span-6 flex">
            <div className="border border-border bg-bg hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-7 flex flex-col justify-between w-full shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-3 border-b border-border pb-3">
                  <div className="w-7 h-7 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                    <ShieldCheck size={16} />
                  </div>
                  <h3 className="font-sans text-base font-bold text-fg">
                    {t.skills.cardBlockchainTitle}
                  </h3>
                </div>
                <p className="text-xs text-fg-muted mb-5 leading-relaxed">
                  {t.skills.cardBlockchainDesc}
                </p>

                <div className="space-y-3.5 mb-5">
                  {[
                    { name: "Solidity 0.8 / Smart Contracts", level: 50 },
                    { name: "Hardhat / Ethers.js", level: 50 },
                    { name: "Python", level: 50 },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-fg-muted">{skill.name}</span>
                        <span className="text-accent font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-[width] duration-700 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/80">
                  {["Merkle Trees", "IPFS", "ERC-1155", "Zero-PII On-Chain", "Hardhat Ignition"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] text-fg-muted bg-bg-elevated px-2 py-0.5 rounded-sm border border-border"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4: Architecture, Protocols & Tools (Span 6) */}
          <ScrollReveal delay={0.14} className="lg:col-span-6 flex">
            <div className="border border-border bg-bg hover:border-border-strong transition-all duration-300 rounded-lg p-6 md:p-7 flex flex-col justify-between w-full shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-3 border-b border-border pb-3">
                  <div className="w-7 h-7 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                    <Terminal size={16} />
                  </div>
                  <h3 className="font-sans text-base font-bold text-fg">
                    {t.skills.cardToolsTitle}
                  </h3>
                </div>
                <p className="text-xs text-fg-muted mb-5 leading-relaxed">
                  {t.skills.cardToolsDesc}
                </p>

                <div className="space-y-3.5">
                  {[
                    { name: "JWT / RBAC / WebSocket", level: 82 },
                    { name: "Docker / Compose", level: 78 },
                    { name: "OOP / SOLID / DDD", level: 65 },
                    { name: "gRPC / OpenZeppelin", level: 50 },
                  ].map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span
                          className={
                            skill.name === "JWT / RBAC / WebSocket" || skill.name === "Docker / Compose"
                              ? "text-fg font-bold"
                              : "text-fg-muted"
                          }
                        >
                          {skill.name}
                        </span>
                        <span className="text-accent font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-[width] duration-700 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 5: Prominent Featured Language & IELTS Certificate Card (Span 12) */}
          <ScrollReveal delay={0.18} className="lg:col-span-12">
            <div className="border border-border hover:border-border-strong bg-bg transition-all duration-300 rounded-lg p-6 md:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-accent-soft flex items-center justify-center text-accent">
                    <Award size={18} />
                  </div>
                  <div>
                    <h3 className="font-sans text-base sm:text-lg font-bold text-fg">
                      {t.skills.certificateTitle || "Chứng Chỉ & Ngoại Ngữ"}
                    </h3>
                    <span className="font-mono text-xs text-fg-muted">
                      {t.skills.certificateSubtitle || "Trình độ ngoại ngữ và lộ trình nâng cao band điểm"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-fg bg-bg-elevated px-3 py-1 rounded-full border border-border flex items-center gap-1.5">
                    <Languages size={13} className="text-accent" />
                    <span>Tiếng Việt (Bản ngữ)</span>
                  </span>
                  <span className="font-mono text-xs text-accent font-bold px-3 py-1 rounded-full bg-accent-soft border border-accent/20">
                    ENGLISH PROFICIENCY
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                {/* IELTS Big Card (Span 5) */}
                <div className="md:col-span-5 bg-bg-elevated/90 border border-accent/30 rounded-lg p-6 flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="font-mono text-xs text-fg-muted uppercase tracking-wider block mb-1.5 font-semibold">
                          English Certificate
                        </span>
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-4xl sm:text-5xl font-black text-accent font-mono tracking-tight">
                            IELTS 5.5
                          </span>
                        </div>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-accent-soft flex items-center justify-center text-accent shadow-xs border border-accent/20">
                        <Award size={22} />
                      </div>
                    </div>

                    {/* Strengths badges using Lucide Icons */}
                    <div className="space-y-2 mb-4">
                      <span className="font-mono text-[11px] text-fg-muted font-semibold uppercase tracking-wider block">
                        {t.skills.ieltsStrengthsTitle || "Kỹ Năng Thế Mạnh"}:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="font-mono text-xs font-bold text-accent bg-accent-soft px-2.5 py-1 rounded border border-accent/20 flex items-center gap-1.5">
                          <Headphones size={14} />
                          <span>Listening</span>
                        </span>
                        <span className="font-mono text-xs font-bold text-accent bg-accent-soft px-2.5 py-1 rounded border border-accent/20 flex items-center gap-1.5">
                          <BookOpen size={14} />
                          <span>Reading</span>
                        </span>
                        <span className="font-mono text-xs font-bold text-accent bg-accent-soft px-2.5 py-1 rounded border border-accent/20 flex items-center gap-1.5">
                          <Speech size={14} />
                          <span>Speaking</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-xs font-sans text-fg-muted leading-relaxed mb-4">
                      {t.skills.ieltsStrengthsNote}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/80 flex items-center justify-between text-xs font-mono">
                    <span className="text-fg-muted">{t.skills.ieltsCurrentLabel || "Điểm hiện tại"}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 size={13} />
                      <span>Certified</span>
                    </span>
                  </div>
                </div>

                {/* Target & Roadmap (Span 7) */}
                <div className="md:col-span-7 bg-bg-elevated/90 border border-border rounded-lg p-6 flex flex-col justify-between space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs sm:text-sm font-bold text-fg flex items-center gap-2">
                      <Target size={18} className="text-accent" />
                      <span>{t.skills.ieltsTargetTitle || "Mục Tiêu Học Tập: IELTS 7.0"}</span>
                    </span>
                    <span className="font-mono text-xs text-accent font-bold px-2.5 py-1 rounded bg-accent-soft border border-accent/20">
                      TARGET: 7.0
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-fg-muted">
                        {t.skills.ieltsProgressLabel || "Lộ trình ôn luyện (Dự kiến thi: Tháng 05/2027)"}
                      </span>
                      <span className="text-accent font-bold">Band 5.5 ➔ 7.0</span>
                    </div>
                    <div className="w-full h-2.5 bg-bg rounded-full overflow-hidden border border-border">
                      <div className="h-full bg-accent rounded-full transition-all duration-700 w-[78%]" />
                    </div>
                  </div>

                  <p className="text-xs font-sans text-fg-muted leading-relaxed bg-bg p-3.5 rounded-md border border-border">
                    {t.skills.ieltsTargetNote}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
