import { useState } from "react";
import { motion } from "framer-motion";
import contactStill from "@/assets/contact-still.jpg";
import { useLang } from "@/lib/i18n";
import { Label, SectionHead, starPath } from "@/lib/visuals";

const EMAIL = "mmdrzparhizkar@gmail.com";
const PHONE = "+98 937 770 7519";

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — mailto still works */
    }
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden px-5 py-20 md:px-10 md:py-28">
      {/* atmospheric turquoise lighting */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(46% 40% at 78% 30%, rgba(32,184,176,0.16), transparent 70%), radial-gradient(40% 36% at 10% 90%, rgba(197,161,91,0.08), transparent 72%)",
        }}
      />

      <SectionHead
        code={t.contact.code}
        label={t.contact.label}
        title={t.contact.title}
        intro={t.contact.intro}
      />

      <div className="grid items-end gap-12 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7"
        >
          <Label className="text-saffron">{t.contact.email}</Label>
          <button
            type="button"
            onClick={copy}
            title={t.contact.copyHint}
            className="mt-3 block w-full cursor-pointer text-start"
          >
            <span
              className="block text-[clamp(1.25rem,4.6vw,3rem)] font-black leading-tight text-ink transition-colors duration-300 hover:text-firuzeh"
              style={{ overflowWrap: "anywhere" }}
            >
              <span dir="ltr">{EMAIL}</span>
            </span>
          </button>
          <span
            className={`mt-2 inline-block font-mono text-[11px] tracking-[0.18em] transition-opacity duration-300 ${
              copied ? "text-firuzeh" : "text-ink/60"
            }`}
          >
            {copied ? t.contact.copied : t.contact.copyHint}
          </span>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a href="tel:+989377707519" className="group block">
              <Label className="text-saffron">{t.contact.phone}</Label>
              <div className="mt-2 text-lg font-bold text-ink transition-colors group-hover:text-firuzeh sm:text-xl">
                <span dir="ltr">{PHONE}</span>
              </div>
            </a>
            <div>
              <Label className="text-saffron">{t.contact.location}</Label>
              <div className="mt-2 text-lg font-bold text-ink sm:text-xl">{t.contact.city}</div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="border border-firuzeh bg-firuzeh px-6 py-3 text-sm font-black text-[#06171a] transition-all duration-300 hover:bg-transparent hover:text-firuzeh"
            >
              {t.contact.mailCta}
            </a>
            <a
              href="tel:+989377707519"
              className="border border-ink/35 px-6 py-3 text-sm font-black text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {t.contact.callCta}
            </a>
          </div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <div className="relative overflow-hidden ring-1 ring-gold/45">
            <img
              src={contactStill}
              alt={t.contact.caption}
              className="aspect-[4/3] w-full object-cover"
            />
            <svg
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -end-16 h-48 w-48 opacity-70"
            >
              <path d={starPath(200, 200, 190)} stroke="#c5a15b" strokeWidth="2" />
              <path d={starPath(200, 200, 130)} stroke="#20b8b0" strokeWidth="2" />
            </svg>
          </div>
          <figcaption className="mt-3 flex items-center justify-between">
            <Label className="text-ink/60">{t.contact.caption}</Label>
            <Label className="text-gold">◆</Label>
          </figcaption>
        </motion.figure>
      </div>

      <footer className="mt-16 flex flex-col gap-4 border-t border-ink/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Label className="text-ink/65">{t.contact.rights}</Label>
        <Label className="text-ink/65">{t.contact.stack}</Label>
        <a href="#top" className="text-ink/85 transition-colors hover:text-firuzeh">
          <Label>{t.contact.top} ↑</Label>
        </a>
      </footer>
    </section>
  );
}
