import { IconCode, IconCpu, IconDatabase, IconTerminal, IconLanguage } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

interface Skill {
  name: string;
  level: number;
}

interface SkillGroup {
  title: string;
  icon: React.ReactNode;
  items: Skill[];
}

export default function Skills() {
  const { t } = useLanguage();

  const skillGroups: SkillGroup[] = [
    {
      title: t.skills.groups.languages,
      icon: <IconCode size={16} className="text-accent" />,
      items: [
        { name: "C# (.NET)", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Solidity", level: 75 },
        { name: "Python", level: 70 },
      ],
    },
    {
      title: t.skills.groups.frameworks,
      icon: <IconCpu size={16} className="text-accent" />,
      items: [
        { name: "ASP.NET Core 8", level: 85 },
        { name: "React + Vite", level: 78 },
        { name: "Hardhat / Ethers.js", level: 78 },
        { name: "FastAPI / LangChain", level: 70 },
      ],
    },
    {
      title: t.skills.groups.databases,
      icon: <IconDatabase size={16} className="text-accent" />,
      items: [
        { name: "MS SQL Server", level: 80 },
        { name: "Redis", level: 75 },
        { name: "MongoDB", level: 75 },
        { name: "Qdrant (Vector)", level: 68 },
      ],
    },
    {
      title: t.skills.groups.tools,
      icon: <IconTerminal size={16} className="text-accent" />,
      items: [
        { name: "Docker / Compose", level: 78 },
        { name: "JWT / RBAC / WebSocket", level: 82 },
        { name: "gRPC / OpenZeppelin", level: 72 },
        { name: "OOP / SOLID / DDD", level: 75 },
      ],
    },
    {
      title: t.skills.groups.spoken,
      icon: <IconLanguage size={16} className="text-accent" />,
      items: t.skills.spokenItems,
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-bg-elevated border-y border-border snap-start scroll-mt-[88px] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="mb-12 text-left">
          <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
            {t.skills.eyebrow}
          </span>
          <h2 className="font-sans text-4xl font-extrabold text-fg uppercase tracking-wide">
            {t.skills.title}
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, groupIdx) => (
            <ScrollReveal key={group.title} delay={groupIdx * 0.05}>
              <div className="border border-border bg-bg p-5 rounded-sm h-full">
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  {group.icon}
                  <h3 className="font-mono text-xs text-fg font-bold uppercase tracking-wider">
                    {group.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-fg-muted">{skill.name}</span>
                        <span className="text-accent font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-[2px] bg-bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-[width] duration-700 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
