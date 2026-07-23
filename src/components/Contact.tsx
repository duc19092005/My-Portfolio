import { useState } from "react";
import { IconMail, IconMapPin, IconBrandGithub, IconSend } from "@tabler/icons-react";
import { useLanguage } from "../context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12 snap-start scroll-mt-[88px] bg-bg transition-colors duration-300"
    >
      <div className="grid md:grid-cols-2 gap-12">
        <ScrollReveal className="flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs text-accent tracking-widest block mb-2 uppercase font-bold">
              {t.contact.eyebrow}
            </span>
            <h2 className="font-sans text-4xl font-extrabold text-fg mb-6 uppercase tracking-wide">
              {t.contact.title}
            </h2>
            <p className="font-sans text-base text-fg-muted mb-10 max-w-md leading-relaxed">
              {t.contact.subtext}
            </p>

            <div className="space-y-4 font-sans text-sm text-fg-muted mb-8">
              <div className="flex items-center gap-3">
                <IconMail size={16} className="text-accent shrink-0" />
                <a
                  href="mailto:duc19092005d@gmail.com"
                  className="hover:text-fg transition-colors"
                >
                  duc19092005d@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <IconMapPin size={16} className="text-accent shrink-0 pt-0.5" />
                <span>{t.contact.address}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-6 md:mt-0">
            <a
              href="mailto:duc19092005d@gmail.com"
              className="w-10 h-10 flex items-center justify-center border border-border rounded-sm hover:border-accent hover:text-accent text-fg-muted transition-colors bg-bg-elevated"
              aria-label="Email"
            >
              <IconMail size={18} />
            </a>
            <a
              href="https://github.com/duc19092005"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-border rounded-sm hover:border-accent hover:text-accent text-fg-muted transition-colors bg-bg-elevated"
              aria-label="GitHub"
            >
              <IconBrandGithub size={18} />
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="bg-bg-elevated p-8 border border-border rounded-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] text-fg-muted tracking-widest font-bold uppercase">
                  {t.contact.labelName}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-bg border border-border focus:border-accent py-2.5 px-4 text-fg focus:outline-none font-sans text-sm rounded-sm placeholder:text-fg-subtle transition-colors"
                  placeholder={t.contact.placeholderName}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] text-fg-muted tracking-widest font-bold uppercase">
                  {t.contact.labelEmail}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg border border-border focus:border-accent py-2.5 px-4 text-fg focus:outline-none font-sans text-sm rounded-sm placeholder:text-fg-subtle transition-colors"
                  placeholder={t.contact.placeholderEmail}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[10px] text-fg-muted tracking-widest font-bold uppercase">
                  {t.contact.labelMessage}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full bg-bg border border-border focus:border-accent py-2.5 px-4 text-fg focus:outline-none font-sans text-sm rounded-sm placeholder:text-fg-subtle resize-none transition-colors"
                  placeholder={t.contact.placeholderMessage}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 bg-invert text-invert-fg py-3 font-sans text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity cursor-pointer rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <IconSend size={14} />
                <span>
                  {status === "loading"
                    ? t.contact.btnSending
                    : status === "success"
                      ? t.contact.btnSuccess
                      : t.contact.btnSend}
                </span>
              </button>

              {status === "success" && (
                <div className="font-sans text-xs text-emerald-600 dark:text-emerald-400 text-center mt-2">
                  {t.contact.msgSuccess}
                </div>
              )}
              {status === "error" && (
                <div className="font-sans text-xs text-rose-600 dark:text-rose-400 text-center mt-2">
                  {t.contact.msgError}
                </div>
              )}
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
