import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

interface SideLink {
  key: "hero" | "about" | "skills" | "projects" | "awards" | "contact";
  href: string;
}

const sideLinks: SideLink[] = [
  { key: "hero", href: "#hero" },
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "awards", href: "#achievements" },
  { key: "contact", href: "#contact" },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (const link of sideLinks) {
        const id = link.href.substring(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 86,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-6 select-none">
      <div className="absolute top-2 bottom-2 w-[1px] bg-border z-0 pointer-events-none" />

      {sideLinks.map((link) => {
        const targetId = link.href.substring(1);
        const isActive = activeSection === targetId;
        const label = t.sidenav[link.key];

        return (
          <a
            key={link.key}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            className="relative flex items-center justify-center p-2 group z-10"
            aria-label={`Scroll to ${label}`}
          >
            <span className="absolute right-8 font-mono text-[9px] text-fg-subtle tracking-widest bg-bg-elevated border border-border px-2 py-0.5 rounded-sm opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent transition-all duration-200 shadow-lg">
              {label}
            </span>

            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? "bg-accent scale-125 ring-4 ring-accent/20"
                  : "bg-fg-subtle/50 group-hover:bg-fg-muted group-hover:scale-110"
              }`}
            />
          </a>
        );
      })}
    </div>
  );
}
