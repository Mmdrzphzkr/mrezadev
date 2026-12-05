import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { faNum, pad2, projects } from "@/data";
import { useLang } from "@/lib/i18n";
import { GirihPlate, Label, SectionHead } from "@/lib/visuals";

const PLATE_W = 420;
const PLATE_H = 280;

export default function WorkIndex() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<number | null>(null);

  const mx = useMotionValue(-900);
  const my = useMotionValue(-900);
  const sx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.65 });
  const sy = useSpring(my, { stiffness: 220, damping: 28, mass: 0.65 });
  const velocity = useVelocity(sx);
  const rotate = useTransform(velocity, [-1300, 1300], [9, -9]);
  const rotateY = useTransform(velocity, [-1300, 1300], [-13, 13]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const pad = 14;
    let x = e.clientX - PLATE_W / 2;
    x = Math.min(Math.max(x, pad), window.innerWidth - PLATE_W - pad);
    let y = e.clientY - PLATE_H - 30;
    if (y < pad) y = e.clientY + 30;
    y = Math.min(y, window.innerHeight - PLATE_H - pad);
    mx.set(x);
    my.set(y);
  };

  const current = active === null ? null : projects[active];

  return (
    <section id="work" className="relative px-5 py-16 md:px-10 md:py-20">
      <SectionHead code={t.work.code} label={t.work.label} title={t.work.title} intro={t.work.intro} />

      <div className="flex gap-10" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {/* ——— sticky index rail ——— */}
        <aside className="sticky top-28 hidden h-[17rem] w-48 shrink-0 flex-col justify-between self-start border-e border-ink/20 pe-6 lg:flex">
          <Label className="text-saffron">{t.work.rail}</Label>

          <motion.div
            key={current ? current.slug : "idle"}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {current ? (
              <>
                <div className="text-[5.5rem] font-black leading-none text-firuzeh">
                  {faNum(pad2(current.n))}
                </div>
                <div className="mt-4 text-lg font-black leading-7 text-ink">
                  {current.name[lang]}
                </div>
                <div
                  dir="ltr"
                  className="mt-2 text-end font-mono text-[10px] uppercase tracking-[0.16em] text-sepia"
                >
                  {current.slug}
                </div>
                <div className="mt-3 text-[13px] text-gold">{current.cat[lang]}</div>
              </>
            ) : (
              <>
                <div className="text-[5.5rem] font-black leading-none text-ink/15">
                  {t.work.idleNum}
                </div>
                <div className="mt-4 text-[15px] leading-7 text-sepia">{t.work.idleHint}</div>
              </>
            )}
          </motion.div>

          <div className="flex items-center justify-between">
            <Label className="text-ink/55">2026</Label>
            <Label className="text-ink/55">◆</Label>
          </div>
        </aside>

        {/* ——— the index itself ——— */}
        <ol className="min-w-0 flex-1 border-t border-ink/25">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className="group relative border-b border-ink/15"
              onMouseEnter={() => setActive(i)}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-firuzeh to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
              />
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="grid grid-cols-[2.25rem_1fr_1.75rem] items-start gap-x-4 py-6 md:grid-cols-[4.5rem_1fr_11rem_2rem] md:items-center md:py-8"
              >
                <span className="pt-2 font-mono text-[11px] tracking-[0.14em] text-sepia transition-colors duration-300 group-hover:text-firuzeh md:pt-0">
                  {faNum(pad2(p.n))}
                </span>

                <span className="min-w-0">
                  <span className="relative block text-[clamp(1.3rem,4.2vw,2.5rem)] font-black leading-[1.3]">
                    <span className="text-ink">{p.name[lang]}</span>
                    <span aria-hidden="true" className="wipe absolute inset-0 text-firuzeh">
                      {p.name[lang]}
                    </span>
                  </span>

                  <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-[13.5px] text-sepia">{p.tag[lang]}</span>
                    <span className="inline-flex items-center gap-2">
                      <span
                        dir="ltr"
                        className="border border-ink/25 px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.14em] text-ink/75 transition-colors duration-300 group-hover:border-firuzeh/60 group-hover:text-firuzeh"
                      >
                        {p.fw}
                      </span>
                      <span
                        dir="ltr"
                        className="border border-ink/25 px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.14em] text-ink/75 transition-colors duration-300 group-hover:border-gold/60 group-hover:text-gold"
                      >
                        {p.siteLang === "fa" ? "FA · RTL" : "EN · LTR"}
                      </span>
                    </span>
                  </span>
                </span>

                <span className="hidden md:block">
                  <span className="block text-[13px] text-ink/80">{p.cat[lang]}</span>
                  <span
                    dir="ltr"
                    className="mt-1.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/50"
                  >
                    {p.slug}
                  </span>
                </span>

                <span className="nudge flex justify-end pt-2 text-ink/55 group-hover:text-firuzeh md:pt-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M17 17 L7 7 M7 7 H16 M7 7 V16" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* ——— floating turquoise plate ——— */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="plate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: sx, y: sy, rotate, rotateY, transformPerspective: 1000 }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block"
          >
            <div
              className="overflow-hidden shadow-[0_44px_90px_-28px_rgba(0,0,0,0.8)] ring-1 ring-ink/25"
              style={{ width: PLATE_W, height: PLATE_H }}
            >
              <GirihPlate
                key={current.slug}
                seed={current.n * 7 + 3}
                num={faNum(pad2(current.n))}
                drawn
                className="h-full w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
