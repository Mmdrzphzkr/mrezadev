import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { Label, SectionHead } from "@/lib/visuals";
import CharacterScene from "./CharacterScene";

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
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden px-5 py-20 md:px-10 md:py-28">
      {/* soft ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(55% 45% at 72% 20%, rgba(249,92,75,0.1), transparent 68%), radial-gradient(42% 38% at 12% 85%, rgba(249,92,75,0.06), transparent 70%)",
        }}
      />

      <SectionHead
        code={t.contact.code}
        label={t.contact.label}
        title={t.contact.title}
        intro={t.contact.intro}
      />

      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
        {/* ——— contact info ——— */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <Label className="text-firuzeh">{t.contact.email}</Label>
          <button
            type="button"
            onClick={copy}
            title={t.contact.copyHint}
            className="mt-3 block w-full cursor-pointer text-start"
          >
            <span
              className="display block text-[clamp(1.2rem,4vw,2.6rem)] leading-tight text-ink transition-colors duration-300 hover:text-firuzeh"
              style={{ overflowWrap: "anywhere" }}
            >
              <span dir="ltr">{EMAIL}</span>
            </span>
          </button>
          <span
            className={`mt-2 inline-block font-mono text-[11px] tracking-[0.18em] transition-colors duration-300 ${
              copied ? "text-firuzeh" : "text-ink/50"
            }`}
          >
            {copied ? t.contact.copied : t.contact.copyHint}
          </span>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a href="tel:+989377707519" className="group block">
              <Label className="text-firuzeh">{t.contact.phone}</Label>
              <div className="mt-2 text-lg font-bold text-ink transition-colors group-hover:text-firuzeh sm:text-xl">
                <span dir="ltr">{PHONE}</span>
              </div>
            </a>
            <div>
              <Label className="text-firuzeh">{t.contact.location}</Label>
              <div className="mt-2 text-lg font-bold text-ink sm:text-xl">{t.contact.city}</div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="mono-label inline-flex h-12 items-center rounded-full bg-ink px-6 text-paper no-underline transition-colors hover:bg-ink/80"
            >
              {t.contact.mailCta}
            </a>
            <a
              href="tel:+989377707519"
              className="dashed mono-label inline-flex h-12 items-center rounded-full px-6 text-ink no-underline transition-colors hover:bg-ink/5"
            >
              {t.contact.callCta}
            </a>
          </div>
        </motion.div>

        {/* ——— 3D character (compact, head tracks mouse) ——— */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-5"
        >
          <div
            className="dashed-soft relative mx-auto max-w-[280px] overflow-hidden rounded-[40px] bg-gradient-to-b from-slate-50/60 to-white/80 sm:max-w-[320px]"
            style={{ aspectRatio: "3 / 4" }}
          >
            <CharacterScene compact />

            {/* label */}
            <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-black/25">
              ← سر را دنبال موس می‌کند →
            </p>
          </div>

          {/* decorative ring */}
          <svg
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -end-10 h-36 w-36 opacity-40"
          >
            <circle cx="100" cy="100" r="90" stroke="#f95c4b" strokeWidth="1.5" strokeDasharray="4 8" />
            <circle cx="100" cy="100" r="62" stroke="#1d1d1f" strokeWidth="1" opacity="0.3" />
          </svg>
        </motion.div>
      </div>

      <footer className="mt-16 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Label className="text-ink/55">{t.contact.rights}</Label>
        <Label className="text-ink/55">{t.contact.stack}</Label>
        <a href="#top" className="text-ink/75 transition-colors hover:text-firuzeh">
          <Label>{t.contact.top} ↑</Label>
        </a>
      </footer>
    </section>
  );
}
