import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative z-10 bg-bg/70 backdrop-blur-md border-t border-border py-12 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 gap-6 max-w-7xl mx-auto font-mono text-xs text-fg-subtle">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <a
            href="#hero"
            onClick={handleScrollTop}
            className="hover:text-accent transition-colors uppercase tracking-widest font-bold text-fg"
          >
            © 2026 TRAN ANH DUC
          </a>
          {t.footer.rights && (
            <>
              <span className="hidden sm:inline text-border-strong">•</span>
              <span className="text-fg-muted text-[11px]">{t.footer.rights}</span>
            </>
          )}
        </div>

        <div className="flex gap-6 text-[11px]">
          <a
            href="#about"
            className="hover:text-accent transition-colors tracking-widest uppercase"
          >
            {t.footer.about}
          </a>
          <a
            href="#projects"
            className="hover:text-accent transition-colors tracking-widest uppercase"
          >
            {t.footer.projects}
          </a>
          <a
            href="https://github.com/duc19092005"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors tracking-widest uppercase"
          >
            {t.footer.github}
          </a>
        </div>
      </div>
    </footer>
  );
}

