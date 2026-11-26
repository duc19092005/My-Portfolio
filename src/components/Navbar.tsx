import { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  ChevronDown,
  Menu,
  X,
  FileText,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

type LangCode = "vi" | "en" | "ru";

const LANG_META: Record<LangCode, { short: string; label: string }> = {
  vi: { short: "VI", label: "Tiếng Việt" },
  en: { short: "EN", label: "English" },
  ru: { short: "RU", label: "Русский" },
};

function FlagIcon({ lang }: { lang: LangCode }) {
  if (lang === "vi") {
    return (
      <svg width="18" height="13" viewBox="0 0 18 13" className="rounded-[2px] shrink-0 border border-black/15 dark:border-white/15" aria-hidden="true">
        <rect width="18" height="13" fill="#DA251D" />
        <polygon
          points="9,2.4 9.95,5.3 13,5.3 10.52,7.1 11.47,10 9,8.2 6.53,10 7.48,7.1 5,5.3 8.05,5.3"
          fill="#FFCD00"
        />
      </svg>
    );
  }
  if (lang === "en") {
    return (
      <svg width="18" height="13" viewBox="0 0 18 13" className="rounded-[2px] shrink-0 border border-black/15 dark:border-white/15" aria-hidden="true">
        <rect width="18" height="13" fill="#012169" />
        <path d="M0,0 L18,13 M18,0 L0,13" stroke="#FFFFFF" strokeWidth="2.4" />
        <path d="M0,0 L18,13 M18,0 L0,13" stroke="#C8102E" strokeWidth="1.2" />
        <path d="M9,0 V13 M0,6.5 H18" stroke="#FFFFFF" strokeWidth="3.6" />
        <path d="M9,0 V13 M0,6.5 H18" stroke="#C8102E" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" className="rounded-[2px] shrink-0 border border-black/15 dark:border-white/15" aria-hidden="true">
      <rect width="18" height="4.33" y="0" fill="#FFFFFF" />
      <rect width="18" height="4.34" y="4.33" fill="#0039A6" />
      <rect width="18" height="4.33" y="8.67" fill="#D52B1E" />
    </svg>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const links: { key: keyof typeof t.nav; href: string }[] = [
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
    { key: "projects", href: "#projects" },
    { key: "awards", href: "#achievements" },
    { key: "contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "achievements", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setIsDropdownOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="font-mono text-sm font-bold text-fg flex items-center gap-2 hover:text-accent transition-colors group"
        >
          <span className="text-accent group-hover:-translate-x-0.5 transition-transform">
            ~
          </span>
          <span className="tracking-wider">/dev</span>
        </a>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            const label = t.nav[link.key];
            return (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-xs font-semibold tracking-wider transition-colors uppercase ${
                  isActive ? "text-accent font-bold" : "text-fg-muted hover:text-fg"
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* CV Direct Button */}
          <a
            href="/cv/TranAnhDuc_Software_Engineer.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-fg-muted hover:text-accent px-3 py-2 border border-border rounded-md bg-bg-elevated/60 hover:border-accent/40 transition-all duration-200"
            aria-label="Download CV"
            download="TranAnhDuc_Software_Engineer.pdf"
          >
            <FileText size={14} className="text-accent" />
            <span>CV</span>
          </a>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="flex items-center justify-center w-9 h-9 border border-border bg-bg-elevated/50 text-fg-muted hover:text-accent hover:border-accent/40 rounded-md transition-colors active:scale-95 cursor-pointer"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Language Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 font-mono text-xs text-fg-muted hover:text-accent transition-colors uppercase border border-border bg-bg-elevated/50 px-3 py-2 rounded-md cursor-pointer select-none active:scale-95"
            >
              <FlagIcon lang={language} />
              <span>{LANG_META[language].short}</span>
              <ChevronDown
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
                  className="absolute right-0 mt-1.5 w-40 bg-bg-elevated/95 backdrop-blur-md border border-border rounded-md py-1 z-50 shadow-2xl origin-top-right"
                >
                  {(["vi", "en", "ru"] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left font-mono text-xs px-3 py-2 hover:bg-bg-muted transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        language === lang
                          ? "text-accent font-semibold"
                          : "text-fg-muted hover:text-fg"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <FlagIcon lang={lang} />
                        <span>{LANG_META[lang].label}</span>
                      </span>
                      {language === lang && (
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Get in touch */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="flex items-center gap-2 font-mono text-xs text-accent px-4 py-2 border border-accent/30 rounded-md bg-accent-soft hover:bg-accent hover:text-accent-fg transition-all duration-200 active:scale-95 font-semibold"
          >
            <MessageSquare size={13} />
            <span>{t.nav.btnContact}</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="text-fg-muted hover:text-accent transition-colors p-1"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-fg-muted hover:text-accent transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-bg-elevated border-b border-border overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-5">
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

              <div className="flex gap-2 pt-2">
                <a
                  href="/cv/TranAnhDuc_Software_Engineer.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download="TranAnhDuc_Software_Engineer.pdf"
                  className="flex-1 flex items-center justify-center gap-2 font-mono text-xs text-fg py-2.5 border border-border rounded-md bg-bg hover:border-accent/40"
                >
                  <FileText size={14} className="text-accent" />
                  <span>CV (PDF)</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  className="flex-1 flex items-center justify-center gap-2 font-mono text-xs text-accent py-2.5 border border-accent/30 rounded-md bg-accent-soft"
                >
                  <MessageSquare size={13} />
                  <span>{t.nav.btnContact}</span>
                </a>
              </div>

              <div className="flex flex-col gap-2 border-t border-border pt-4 mt-1">
                <button
                  onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                  className="flex items-center justify-between w-full font-mono text-[10px] text-fg-subtle uppercase tracking-widest cursor-pointer select-none"
                >
                  <span>locale</span>
                  <div className="flex items-center gap-2 text-accent">
                    <FlagIcon lang={language} />
                    <span>{LANG_META[language].short}</span>
                    <ChevronDown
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
                      {(["vi", "en", "ru"] as const).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            setLanguage(lang);
                            setIsMobileDropdownOpen(false);
                            setIsOpen(false);
                          }}
                          className={`flex items-center gap-2.5 text-left font-mono text-xs py-1.5 transition-all cursor-pointer ${
                            language === lang
                              ? "text-accent font-bold"
                              : "text-fg-subtle hover:text-fg"
                          }`}
                        >
                          <FlagIcon lang={lang} />
                          <span>{LANG_META[lang].label}</span>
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
