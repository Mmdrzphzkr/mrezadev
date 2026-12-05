import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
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

const navKeys = ["home", "work", "focus", "profile", "experience", "contact"] as const;
const navHrefs: Record<(typeof navKeys)[number], string> = {
  home: "#top",
  work: "#work",
  focus: "#showcase",
  profile: "#profile",
  experience: "#experience",
  contact: "#contact",
};

const marqueeItems = skillGroups.flatMap((g) => g.items);
const FA_CHARS = "ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی۰۱۲۳۴۵۶۷۸۹";
const EN_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";

/* ————————————————— text scramble ————————————————— */
function Scramble({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const raf = useRef<number | null>(null);
  const isFa = /[\u0600-\u06FF]/.test(text);

  useEffect(() => setOut(text), [text]);
  useEffect(() => () => void (raf.current && cancelAnimationFrame(raf.current)), []);

  const run = useCallback(() => {
    const chars = isFa ? FA_CHARS : EN_CHARS;
    let frame = 0;
    const total = 16;
    const tick = () => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      let s = "";
      for (let i = 0; i < text.length; i += 1) {
        if (i < revealed || text[i] === " ") s += text[i];
        else s += chars[Math.floor(Math.random() * chars.length)];
      }
      setOut(s);
      if (frame < total) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    tick();
  }, [isFa, text]);

  return <span onMouseEnter={run}>{out}</span>;
}

/* ————————————————— theme switch ————————————————— */
const THEMES = ["light", "dark", "amber"] as const;
type Theme = (typeof THEMES)[number];
const THEME_ICON: Record<Theme, string> = {
  light: "M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2M6.7 6.7l1.4 1.4M15.9 15.9l1.4 1.4M6.7 17.3l1.4-1.4M15.9 8.1l1.4-1.4M12 8.2a3.8 3.8 0 100 7.6 3.8 3.8 0 000-7.6z",
  dark: "M20 14.5A8.2 8.2 0 019.6 4 8.4 8.4 0 1020 14.5z",
  amber: "M12 5.5l1.9 4 4.4.6-3.2 3 .8 4.4-3.9-2.1-3.9 2.1.8-4.4-3.2-3 4.4-.6z",
};

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("mrp-theme");
      if (saved && (THEMES as readonly string[]).includes(saved)) setTheme(saved as Theme);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("mrp-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const next = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`theme: ${theme}`}
      className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-paper-2 text-ink transition-colors hover:border-ink/30"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={THEME_ICON[theme]} />
      </svg>
    </button>
  );
}

/* ————————————————— language switch ————————————————— */
function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex shrink-0 items-center rounded-full border border-ink/12 bg-paper-2 p-[3px]">
      {(["fa", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1.5 text-[12px] font-semibold leading-none transition-colors ${
            lang === l ? "bg-ink text-paper" : "text-sepia hover:text-ink"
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
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");
  const { scrollY } = useScroll();
  const [stuck, setStuck] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setStuck(v > 8));

  useEffect(() => {
    const ids = ["top", "work", "showcase", "profile", "experience", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const label = lang === "fa" ? "محمدرضا پرهیزکار" : "M. R. Parhizkar";

  return (
    <>
      <header
        className={`sticky top-0 z-50 shrink-0 bg-paper transition-shadow ${
          stuck ? "border-b border-ink/8 shadow-[0_1px_18px_rgba(0,0,0,0.05)]" : "border-b border-transparent"
        }`}
      >
        <div className="shell--wide mx-auto flex items-center justify-between gap-4 px-[var(--gutter)] py-3">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 no-underline">
            <Mark size={38} />
            <span className="hidden text-[15px] font-semibold tracking-tight text-ink sm:block">
              {label}
            </span>
          </a>

          <nav
            className="hidden lg:block"
            aria-label={lang === "fa" ? "منوی اصلی" : "Main navigation"}
          >
            <ul className="m-0 flex list-none flex-wrap items-center justify-end gap-1.5 p-0">
              {navKeys.map((k) => (
                <li key={k}>
                  <a
                    href={navHrefs[k]}
                    className={`mono-label inline-flex min-h-10 items-center rounded-[15px] px-4 py-2.5 no-underline transition-colors ${
                      active === navHrefs[k]
                        ? "bg-ink text-paper"
                        : "bg-ink/[0.06] text-sepia hover:bg-ink/[0.12] hover:text-ink"
                    }`}
                  >
                    <Scramble text={t.nav[k]} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <LangSwitch />
            <a
              href="#contact"
              className="mono-label hidden h-10 items-center rounded-full bg-ink px-4 text-paper no-underline transition-colors hover:bg-ink/80 sm:inline-flex"
            >
              {t.cta}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="باز کردن منو"
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full border border-ink/12 bg-paper-2 lg:hidden"
            >
              <span className="block h-[1.5px] w-4 bg-ink" />
              <span className="block h-[1.5px] w-4 bg-ink" />
            </button>
          </div>
        </div>
      </header>

      {/* ——— mobile sheet ——— */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/35 lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-[61] rounded-t-[26px] border-t border-ink/10 bg-paper px-5 pb-8 pt-3 lg:hidden"
            >
              <div className="mx-auto mb-5 h-1 w-11 rounded-full bg-ink/20" />
              <div className="mb-4 flex items-center justify-between">
                <span className="mono-label text-sepia">{t.skip}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="بستن"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 text-ink"
                >
                  ✕
                </button>
              </div>
              <nav>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {navKeys.map((k) => (
                    <li key={k}>
                      <a
                        href={navHrefs[k]}
                        onClick={() => setOpen(false)}
                        className="display flex items-center justify-between rounded-2xl px-4 py-3.5 text-[1.35rem] text-ink no-underline hover:bg-paper-2"
                      >
                        {t.nav[k]}
                        <span className="text-firuzeh">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ————————————————— live status rail ————————————————— */
function StatusBar() {
  const { t, lang } = useLang();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateFmt = new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  const parts = dateFmt.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const day = parts.filter((p) => p.type === "day" || p.type === "month").map((p) => p.value).join(" ");

  return (
    <section className="w-full bg-paper pb-2 pt-[clamp(1.15rem,3.8vw,1.85rem)]">
      <div className="shell--wide">
        <div className="flex min-w-0 items-center gap-[clamp(0.72rem,2vw,1.2rem)] overflow-x-auto border border-ink/12 bg-paper px-[clamp(1.25rem,3.2vw,1.85rem)] py-[clamp(1rem,2.6vw,1.35rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex shrink-0 flex-col items-start gap-[0.14rem]">
            <span className="mono-label whitespace-nowrap text-ink">{weekday}</span>
            <span className="mono-label whitespace-nowrap text-sepia">{day}</span>
          </div>
          <span className="mono-label num shrink-0 text-[clamp(1.38rem,3.8vw,1.82rem)] font-medium tracking-[0.04em] text-ink">
            {time}
          </span>
          <span className="min-h-[1.35rem] w-px shrink-0 self-stretch bg-ink/12" />
          <span className="flex shrink-0 items-center gap-[0.46rem]">
            <span className="h-1.5 w-1.5 rounded-full bg-firuzeh" />
            <span className="mono-label whitespace-nowrap text-ink">{t.hero.role}</span>
          </span>
          <span className="dashed-soft hidden shrink-0 rounded-full px-3 py-1.5 text-[0.78rem] font-medium text-ink sm:inline-flex">
            {t.hero.available}
          </span>
          <span className="mono-label ms-auto hidden shrink-0 whitespace-nowrap text-sepia md:inline">
            {t.strip.city} · {t.strip.tz}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ————————————————— loader ————————————————— */
function Loader() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), reduce ? 100 : 900);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] grid place-items-center bg-paper"
        >
          <div className="flex flex-col items-center gap-6">
            <svg viewBox="0 0 120 120" className="spin-slow h-20 w-20" fill="none" aria-hidden="true">
              <path d={starPath(60, 60, 56)} stroke="#f95c4b" strokeWidth="1.6" />
              <path d={starPath(60, 60, 34)} stroke="#1d1d1f" strokeWidth="1.2" opacity="0.35" />
            </svg>
            <Label className="text-sepia">{t.loading}</Label>
            <div className="h-px w-40 overflow-hidden bg-ink/12">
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

function SkipLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="#work"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      {children}
    </a>
  );
}

/* ————————————————— page shell ————————————————— */
function Shell() {
  const { t } = useLang();

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <Loader />
      <SkipLink>{t.skip}</SkipLink>
      <Header />

      <main className="flex-1">
        <Hero />
        <StatusBar />

        <div className="border-y border-ink/10 bg-paper-2 py-4">
          <Marquee items={marqueeItems} className="text-ink/75" />
        </div>

        <WorkIndex />
        <Divider />
        <Showcase />
        <Divider />
        <Profile />
        <Contact />
      </main>

      <Cursor />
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
