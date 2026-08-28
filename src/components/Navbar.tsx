import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconMenu2,
  IconX,
  IconTerminal,
  IconChevronDown,
  IconGlobe,
  IconSun,
  IconMoon,
} from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

interface NavLink {
  key: "about" | "skills" | "projects" | "awards" | "contact";
  href: string;
}

const links: NavLink[] = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "awards", href: "#achievements" },
  { key: "contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      for (const link of links) {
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

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-nav backdrop-blur-md border-b border-border transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-7xl mx-auto h-[88px]">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="font-mono text-xl font-bold text-fg tracking-tight hover:text-accent transition-colors"
        >
          ~/<span className="text-accent">dev</span>
        </a>

        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            const label = t.nav[link.key];
            return (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-[13px] font-semibold tracking-wider transition-all relative py-1 uppercase ${
                  isActive
                    ? "text-fg font-bold"
                    : "text-fg-muted hover:text-fg hover:font-bold"
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="flex items-center justify-center w-10 h-10 border border-border bg-bg-elevated/50 text-fg-muted hover:text-accent hover:border-accent/40 rounded-sm transition-colors active:scale-95"
          >
            {theme === "dark" ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-accent transition-colors uppercase border border-border bg-bg-elevated/50 px-3.5 py-2.5 rounded-sm cursor-pointer select-none active:scale-95"
            >
              <IconGlobe size={14} className="text-accent" />
              <span>{language}</span>
              <IconChevronDown
                size={12}
                className={`text-fg-subtle transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 mt-1.5 w-28 bg-bg-elevated/95 backdrop-blur-md border border-border rounded-sm py-1 z-50 shadow-2xl origin-top-right"
                >
                  {(["en", "vi", "ru"] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left font-mono text-xs px-3.5 py-2 hover:bg-bg-muted transition-colors uppercase flex items-center justify-between ${
                        language === lang
                          ? "text-accent font-semibold"
                          : "text-fg-muted hover:text-fg"
                      }`}
                    >
                      <span>{lang}</span>
                      {language === lang && (
                        <div className="w-1 h-1 rounded-full bg-accent" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="flex items-center gap-2.5 font-mono text-xs text-accent px-5 py-3 border border-accent/30 rounded-sm bg-accent-soft hover:bg-accent hover:text-accent-fg transition-all duration-200 active:scale-95 font-semibold"
          >
            <IconTerminal size={14} />
            <span>{t.nav.btnContact}</span>
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="text-fg-muted hover:text-accent transition-colors p-1"
          >
            {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-fg-muted hover:text-accent transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-bg-elevated border-b border-border overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-6">
              {links.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                const label = t.nav[link.key];
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`font-sans text-xs font-medium tracking-wider uppercase ${
                      isActive ? "text-accent font-bold" : "text-fg-muted"
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="flex items-center justify-center gap-2 font-mono text-xs text-accent py-3 border border-accent/30 rounded bg-accent-soft hover:bg-accent hover:text-accent-fg transition-all active:scale-95"
              >
                <IconTerminal size={12} />
                <span>{t.nav.btnContact}</span>
              </a>

              <div className="flex flex-col gap-2 border-t border-border pt-4 mt-2">
                <button
                  onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                  className="flex items-center justify-between w-full font-mono text-[10px] text-fg-subtle uppercase tracking-widest cursor-pointer select-none"
                >
                  <span>locale</span>
                  <div className="flex items-center gap-1 text-accent">
                    <span>{language}</span>
                    <IconChevronDown
                      size={10}
                      className={`transition-transform duration-200 ${
                        isMobileDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                <AnimatePresence>
                  {isMobileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden flex flex-col gap-2 pl-2 mt-1"
                    >
                      {(["en", "vi", "ru"] as const).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            setLanguage(lang);
                            setIsMobileDropdownOpen(false);
                            setIsOpen(false);
                          }}
                          className={`text-left font-mono text-xs py-1.5 transition-all uppercase ${
                            language === lang
                              ? "text-accent font-bold"
                              : "text-fg-subtle hover:text-fg"
                          }`}
                        >
                          {lang === "en"
                            ? "english (en)"
                            : lang === "vi"
                              ? "tiếng việt (vi)"
                              : "русский (ru)"}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
