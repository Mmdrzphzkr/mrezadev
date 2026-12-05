import { useState } from "react";
import { motion } from "framer-motion";
import portrait from "@/assets/avatar-front.jpg";
import { useLang } from "@/lib/i18n";
import { Label, SectionHead } from "@/lib/visuals";

const EMAIL = "mmdrzparhizkar@gmail.com";
const PHONE = "+98 937 770 7519";

export default function Contact() {
  const { t, lang } = useLang();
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
    <section id="contact" className="relative isolate overflow-hidden px-5 py-12 md:px-10 md:py-16">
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

      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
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
              className="display block text-[clamp(1.15rem,3.3vw,2.2rem)] leading-tight text-ink transition-colors duration-300 hover:text-firuzeh"
              style={{ overflowWrap: "anywhere" }}
            >
              <span dir="ltr">{EMAIL}</span>
            </span>
          </button>
          <span
            className={`mono-label mt-2 inline-block text-[11px] transition-colors duration-300 ${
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

        {/* ——— illustrated contact card ——— */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-5"
        >
          <div
            className="relative mx-auto max-w-[280px] overflow-hidden rounded-[34px] border border-white/10 bg-[#111c31] text-white shadow-[0_28px_80px_rgba(17,28,49,0.22)] sm:max-w-[320px]"
            style={{ aspectRatio: "3 / 4" }}
          >
            <img
              src="/images/lapis-band.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#111c31]/30 via-[#111c31]/45 to-[#111c31]" />
            <div className="relative flex h-full flex-col items-center px-6 py-7 text-center sm:px-8 sm:py-9">
              <div className="flex w-full items-center justify-between">
                <span className="mono-label text-[9px] text-white/60">MRP · 2026</span>
                <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#69d6a5]" />
                  <span className="mono-label text-[8px] text-white/80">
                    {lang === "fa" ? "آماده‌ی همکاری" : "AVAILABLE"}
                  </span>
                </span>
              </div>

              <motion.div
                whileHover={{ y: -5, rotate: 2 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="mt-8 h-28 w-28 overflow-hidden rounded-[30px] border-4 border-white/90 bg-white shadow-[0_18px_38px_rgba(0,0,0,0.3)] sm:mt-10 sm:h-32 sm:w-32"
              >
                <img
                  src={portrait}
                  alt=""
                  className="h-full w-full scale-110 object-cover object-top"
                />
              </motion.div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {lang === "fa" ? "محمدرضا پرهیزکار" : "Mohammad Reza Parhizkar"}
              </h3>
              <p className="mt-1 text-sm text-white/65">
                {lang === "fa" ? "توسعه‌دهنده‌ی فول‌استک" : "Full-Stack Developer"}
              </p>

              <div className="mt-auto grid w-full grid-cols-2 gap-2 pt-6">
                <div className="rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-3 text-start backdrop-blur-sm">
                  <span className="mono-label text-[8px] text-white/45">
                    {lang === "fa" ? "پروژه‌های آنلاین" : "LIVE PROJECTS"}
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-white">
                    {lang === "fa" ? "۱۵" : "15"}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-3 text-start backdrop-blur-sm">
                  <span className="mono-label text-[8px] text-white/45">
                    {lang === "fa" ? "پایگاه" : "BASED IN"}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    {lang === "fa" ? "مشهد، ایران" : "Mashhad, Iran"}
                  </span>
                </div>
              </div>
            </div>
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

      <footer className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Label className="text-ink/55">{t.contact.rights}</Label>
        <Label className="text-ink/55">{t.contact.stack}</Label>
        <a href="#top" className="text-ink/75 transition-colors hover:text-firuzeh">
          <Label>{t.contact.top} ↑</Label>
        </a>
      </footer>
    </section>
  );
}
