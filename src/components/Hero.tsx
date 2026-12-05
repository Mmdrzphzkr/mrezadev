import { motion } from "framer-motion";
import atmosphere from "@/assets/hero-atmosphere.jpg";
import Gem from "./Gem";
import { useLang } from "@/lib/i18n";
import { Label, GirihField, starPath } from "@/lib/visuals";

const line = {
  hidden: { y: "112%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1.05, delay: 0.62 + i * 0.13, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.85 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function Rosette() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -inset-[7%]">
        <svg viewBox="0 0 400 400" fill="none" className="spin-slow h-full w-full opacity-35">
          <circle cx="200" cy="200" r="194" stroke="#20b8b0" strokeWidth="0.7" opacity="0.55" />
          <circle cx="200" cy="200" r="178" stroke="#f5f0e6" strokeWidth="0.5" strokeDasharray="1 9" opacity="0.35" />
        </svg>
      </div>
      <div className="absolute inset-[16%]">
        <svg viewBox="0 0 400 400" fill="none" className="spin-slow-rev h-full w-full opacity-45">
          <circle cx="200" cy="200" r="150" stroke="#c5a15b" strokeWidth="0.8" strokeDasharray="2 12" />
          <path d={starPath(200, 200, 82, 4, 0.5)} stroke="#c5a15b" strokeWidth="0.7" opacity="0.48" />
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const h1Size =
    lang === "fa"
      ? "text-[clamp(2.6rem,8vw,7rem)]"
      : "text-[clamp(2rem,5.4vw,4.8rem)]";

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-20 md:px-10 md:pt-20"
    >
      {/* ——— atmospheric plate ——— */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={atmosphere}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper/50 to-paper" />
        <GirihField id="hero-field" className="absolute inset-0" opacity={0.025} />
      </div>

      {/* ——— eyebrow ——— */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-3"
      >
        <Label className="text-sepia">{t.hero.eyebrow}</Label>
        <span className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-firuzeh opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-firuzeh" />
          </span>
          <Label className="text-ink/80">{t.hero.available}</Label>
        </span>
      </motion.div>

      {/* ——— signature row: type ∕ gemstone ——— */}
      <div className="relative flex flex-col-reverse items-center gap-3 py-5 md:flex-row md:justify-between md:gap-0 md:py-4">
        <div className="relative z-10 w-full md:w-[54%]">
          <h1>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                custom={0}
                variants={line}
                initial="hidden"
                animate="show"
                className={`block font-black leading-[0.98] tracking-tight text-ink ${h1Size}`}
              >
                {lang === "fa" ? "محمدرضا" : "Mohammad Reza"}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                custom={1}
                variants={line}
                initial="hidden"
                animate="show"
                className={`girih-text block font-black leading-[1.08] ${h1Size}`}
              >
                {lang === "fa" ? "پرهیزکار" : "Parhizkar"}
              </motion.span>
            </span>
          </h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className={`mt-3 text-sepia ${
              lang === "fa"
                ? "font-mono text-[11px] uppercase tracking-[0.34em] sm:text-xs"
                : "text-lg font-bold tracking-wide sm:text-xl"
            }`}
          >
            {lang === "fa" ? "Mohammad Reza Parhizkar" : "محمدرضا پرهیزکار"}
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="text-xl font-black text-firuzeh sm:text-3xl">{t.hero.role}</span>
            <span className="hidden h-px w-20 bg-gold sm:block" />
            <Label className="text-sepia">{t.hero.stack}</Label>
          </motion.div>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className={`mt-4 max-w-2xl leading-8 text-sepia ${
              lang === "en"
                ? "font-serif text-[clamp(1.05rem,2vw,1.5rem)] italic"
                : "text-[clamp(0.95rem,1.7vw,1.15rem)]"
            }`}
          >
            {t.hero.quote}
          </motion.p>
        </div>

        {/* ——— the Nishapur stone ——— */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[330px] w-full max-w-[460px] shrink-0 sm:h-[390px] md:-ms-6 md:h-[400px] md:w-[48%] md:max-w-none"
        >
          <Rosette />
          <Gem />
          <div className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-between px-3 sm:px-7">
            <Label className="text-ink/55">NISHAPUR · 01</Label>
            <span className="h-px w-12 bg-gradient-to-l from-gold/70 to-transparent" />
            <Label className="text-ink/55">TURQUOISE</Label>
          </div>
        </motion.div>
      </div>

      {/* ——— ledger ——— */}
      <motion.div
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/20 pt-4 md:grid-cols-4"
      >
        {t.hero.stats.map((s, i) => (
          <div
            key={s.label}
            className={i < t.hero.stats.length - 1 ? "md:border-e md:border-ink/15 md:pe-6" : "md:pe-6"}
          >
            <Label className="text-saffron">{s.label}</Label>
            <div className="mt-1.5 truncate text-lg font-black text-ink sm:text-2xl">
              {s.big[lang]}
            </div>
            <div className="mt-1 text-[13px] leading-6 text-sepia">{s.sub[lang]}</div>
          </div>
        ))}
      </motion.div>

      <div className="mt-4 flex items-center justify-between">
        <Label className="text-ink/55">{t.hero.scroll} ↓</Label>
        <Label className="text-ink/55">{t.hero.works}</Label>
      </div>
    </section>
  );
}
