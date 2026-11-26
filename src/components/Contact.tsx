import { useState } from "react";
import { Mail, MapPin, Send, MessageSquare, CheckCircle2, AlertCircle, FileDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `[Portfolio] Tin nhắn mới từ ${name.trim()}`,
          from_name: name.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        console.error("Web3Forms error:", data);
        setStatus("error");
      }
    } catch (err) {
      console.error("Network error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-transparent transition-colors duration-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side (Span 5) */}
        <ScrollReveal className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
              {t.contact.eyebrow}
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-fg mb-4 uppercase tracking-wide">
              {t.contact.title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-fg-muted mb-8 leading-relaxed">
              {t.contact.subtext}
            </p>

            <div className="space-y-4 font-sans text-xs sm:text-sm text-fg-muted mb-8 bg-bg-elevated/70 border border-border rounded-lg p-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-accent-soft flex items-center justify-center text-accent shrink-0">
                  <Mail size={16} />
                </div>
                <a
                  href="mailto:duc19092005d@gmail.com"
                  className="font-mono text-fg hover:text-accent transition-colors font-medium"
                >
                  duc19092005d@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-accent-soft flex items-center justify-center text-accent shrink-0">
                  <MapPin size={16} />
                </div>
                <span className="font-mono text-fg-muted">{t.contact.address}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-4">
            <a
              href="mailto:duc19092005d@gmail.com"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-border rounded-md hover:border-accent hover:text-accent text-fg-muted transition-colors bg-bg-elevated text-xs font-mono"
              aria-label="Email"
            >
              <Mail size={14} />
              <span>Email</span>
            </a>
            <a
              href="https://github.com/duc19092005"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-border rounded-md hover:border-accent hover:text-accent text-fg-muted transition-colors bg-bg-elevated text-xs font-mono"
              aria-label="GitHub"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href="/cv/TranAnhDuc_Software_Engineer.pdf"
              target="_blank"
              rel="noreferrer"
              download="TranAnhDuc_Software_Engineer.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-accent/40 rounded-md hover:border-accent bg-accent-soft text-accent transition-colors text-xs font-mono font-semibold"
              aria-label="Download CV"
            >
              <FileDown size={14} />
              <span>{t.contact.btnDownloadCV || "Tải CV (PDF)"}</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Right Side Form (Span 7) */}
        <ScrollReveal delay={0.08} className="lg:col-span-7">
          <div className="bg-bg-elevated/90 p-7 md:p-8 border border-border rounded-lg shadow-xs">
            <div className="flex items-center gap-2 mb-6 border-b border-border pb-3">
              <MessageSquare size={16} className="text-accent" />
              <span className="font-mono text-xs text-fg font-bold uppercase tracking-wider">
                {t.contact.title}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[11px] text-fg-muted tracking-wider font-bold uppercase">
                    {t.contact.labelName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-bg border border-border focus:border-accent py-2.5 px-3.5 text-fg focus:outline-none font-sans text-sm rounded-md placeholder:text-fg-subtle transition-colors"
                    placeholder={t.contact.placeholderName}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[11px] text-fg-muted tracking-wider font-bold uppercase">
                    {t.contact.labelEmail}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-bg border border-border focus:border-accent py-2.5 px-3.5 text-fg focus:outline-none font-sans text-sm rounded-md placeholder:text-fg-subtle transition-colors"
                    placeholder={t.contact.placeholderEmail}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] text-fg-muted tracking-wider font-bold uppercase">
                  {t.contact.labelMessage}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full bg-bg border border-border focus:border-accent py-2.5 px-3.5 text-fg focus:outline-none font-sans text-sm rounded-md placeholder:text-fg-subtle resize-none transition-colors"
                  placeholder={t.contact.placeholderMessage}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 bg-invert text-invert-fg py-3 font-sans text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity cursor-pointer rounded-md disabled:opacity-50 disabled:cursor-not-allowed shadow-xs"
              >
                <Send size={15} />
                <span>
                  {status === "loading"
                    ? t.contact.btnSending
                    : status === "success"
                      ? t.contact.btnSuccess
                      : t.contact.btnSend}
                </span>
              </button>

              {status === "success" && (
                <div className="flex items-center justify-center gap-2 font-sans text-xs text-emerald-600 dark:text-emerald-400 text-center mt-2 p-2.5 bg-emerald-500/10 rounded-md border border-emerald-500/20">
                  <CheckCircle2 size={16} />
                  <span>{t.contact.msgSuccess}</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center justify-center gap-2 font-sans text-xs text-rose-600 dark:text-rose-400 text-center mt-2 p-2.5 bg-rose-500/10 rounded-md border border-rose-500/20">
                  <AlertCircle size={16} />
                  <span>{t.contact.msgError}</span>
                </div>
              )}
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
