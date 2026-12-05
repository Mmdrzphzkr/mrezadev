import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { LangProvider, useLang } from "@/lib/i18n";
import Hero from "@/components/Hero";
import WorkIndex from "@/components/WorkIndex";
import Showcase from "@/components/Showcase";
import Profile from "@/components/Profile";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import { Divider, Label, Mark, Marquee, starPath } from "@/lib/visuals";
import { skillGroups } from "@/data";

const navKeys = ["work", "focus", "profile", "experience", "contact"] as const;
const navHrefs: Record<(typeof navKeys)[number], string> = {
  work: "#work",
  focus: "#showcase",
  profile: "#profile",
  experience: "#experience",
  contact: "#contact",
};

const marqueeItems = skillGroups.flatMap((g) => g.items);

/* ————————————————— loader ————————————————— */
function Loader() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), reduce ? 100 : 950);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] grid place-items-center bg-paper"
        >
          <div className="flex flex-col items-center gap-7">
            <svg viewBox="0 0 120 120" className="spin-slow h-24 w-24" fill="none" aria-hidden="true">
              <path d={starPath(60, 60, 56)} stroke="#20b8b0" strokeWidth="1.4" />
              <path d={starPath(60, 60, 38)} stroke="#c5a15b" strokeWidth="1.2" />
              <path d={starPath(60, 60, 20, 4, 0.5)} stroke="#2fd3c7" strokeWidth="1.4" />
            </svg>
            <Label className="text-sepia">{t.loading}</Label>
            <div className="h-px w-44 overflow-hidden bg-ink/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-firuzeh to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ————————————————— magnetic wrapper ————————————————— */
function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 230, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 230, damping: 14, mass: 0.4 });

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className={className}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.32);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.42);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ————————————————— language switch ————————————————— */
function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div
      className="flex items-center border border-ink/30 p-[3px]"
      role="group"
      aria-label="Language / زبان"
    >
      {(["fa", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 text-[12px] font-black leading-none transition-colors duration-300 ${
            lang === l
              ? "bg-firuzeh text-[#06171a]"
              : "text-ink/70 hover:text-firuzeh focus-visible:text-firuzeh"
          }`}
        >
          {l === "fa" ? "فا" : "EN"}
        </button>
      ))}
    </div>
  );
}

/* ————————————————— header ————————————————— */
function Header() {
  const { t, lang, dir } = useLang();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-ink/15 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX: progress, transformOrigin: dir === "rtl" ? "right" : "left" }}
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-firuzeh via-firuzeh-2 to-gold"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between gap-3 px-5 py-3 md:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <Mark />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[15px] font-black text-ink sm:text-base">
              {lang === "fa" ? "محمدرضا پرهیزکار" : "Mohammad Reza Parhizkar"}
            </span>
            <span className="mt-1 hidden font-mono text-[9.5px] uppercase tracking-[0.24em] text-sepia sm:block">
              FULL-STACK DEVELOPER
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navKeys.map((k) => (
            <a
              key={k}
              href={navHrefs[k]}
              className="group flex items-baseline gap-2 text-[15px] font-bold text-ink/80 transition-colors duration-300 hover:text-firuzeh"
            >
              {t.nav[k]}
              <span className="h-px w-0 bg-firuzeh transition-all duration-500 group-hover:w-5" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitch />
          <Magnetic>
            <a
              href="#contact"
              className="block border border-firuzeh px-4 py-2 text-[13px] font-black text-firuzeh transition-colors duration-300 hover:bg-firuzeh hover:text-[#06171a] sm:px-5"
            >
              {t.cta}
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}

/* ————————————————— page shell ————————————————— */
function Shell() {
  const { t } = useLang();

  return (
    <div className="min-h-screen bg-paper">
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Loader />

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:bg-firuzeh focus:px-4 focus:py-2 focus:text-[#06171a]"
      >
        {t.skip}
      </a>

      <Header />

      <main>
        <Hero />

        <div className="border-y border-ink/20 bg-lapis-deep py-4 text-ink">
          <Marquee items={marqueeItems} />
        </div>

        <WorkIndex />
        <Divider />
        <Showcase />
        <Divider />
        <Profile />
        <Contact />
      </main>

      <div className="flex items-center justify-between border-t border-ink/20 bg-lapis-deep px-5 py-4 text-ink md:px-10">
        <Label className="text-ink/70">{t.strip.city}</Label>
        <Label className="text-gold">◆ ◆ ◆</Label>
        <Label className="text-ink/70">{t.strip.tz}</Label>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <Shell />
      </MotionConfig>
    </LangProvider>
  );
}
