import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import carving from "@/assets/khorasan-carving.jpg";
import { featuredNs, faNum, pad2, projectScreenshot, projects } from "@/data";
import { useLang } from "@/lib/i18n";
import { Label, SectionHead } from "@/lib/visuals";

const featured = featuredNs.map((n) => projects.find((p) => p.n === n)!);

const rise = (i: number) => ({
  hidden: { opacity: 0, y: 46 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  },
});

export default function Showcase() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12]);

  const [lead, ...rest] = featured;

  return (
    <section
      ref={ref}
      id="showcase"
      className="relative isolate overflow-hidden bg-lapis-deep px-5 py-12 md:px-10 md:py-16"
    >
      {/* ——— parallax Khorasani carving ——— */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute -inset-y-[12%] inset-x-0">
          <img src={carving} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-[0.12]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-lapis-deep via-lapis-deep/75 to-lapis-deep" />
        <div className="absolute inset-0 bg-lapis-deep/35" />
      </div>

      <SectionHead
        code={t.focus.code}
        label={t.focus.label}
        title={t.focus.title}
        intro={t.focus.intro}
      />

      <div className="grid gap-8 md:grid-cols-12">
        {/* ——— lead case study ——— */}
        <motion.article
          variants={rise(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="group md:col-span-7"
        >
          <a href={lead.url} target="_blank" rel="noreferrer" className="block">
            <div className="relative overflow-hidden ring-1 ring-ink/25">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={projectScreenshot(lead)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-lapis-deep/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 start-4 flex flex-wrap items-center gap-2">
                <span className="bg-lapis-deep/85 px-3 py-1.5 text-[12px] font-black text-firuzeh backdrop-blur-sm">
                  {lead.cat[lang]}
                </span>
                <span
                  dir="ltr"
                  className="bg-ink/10 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/85 backdrop-blur-sm"
                >
                  {lead.fw} · {lead.siteLang === "fa" ? "FA" : "EN"}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-mono text-[11px] tracking-[0.18em] text-gold">
                {faNum(pad2(lead.n))}
              </span>
              <h3 className="text-[clamp(1.7rem,4.5vw,3.2rem)] font-black leading-tight text-ink transition-colors duration-300 group-hover:text-firuzeh">
                {lead.name[lang]}
              </h3>
            </div>
            <p className="mt-2 text-[13.5px] text-sepia">{lead.tag[lang]}</p>
            <p className="mt-4 max-w-xl text-base leading-8 text-ink/80">{lead.desc[lang]}</p>
            <span className="mt-5 inline-flex items-center gap-2 border-b border-firuzeh/60 pb-1 text-sm font-bold text-firuzeh transition-all duration-500 group-hover:gap-4">
              {t.focus.cta}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M17 17 L7 7 M7 7 H16 M7 7 V16" />
              </svg>
            </span>
          </a>
        </motion.article>

        {/* ——— the other three ——— */}
        <div className="flex flex-col md:col-span-5">
          {rest.map((p, i) => (
            <motion.article
              key={p.slug}
              variants={rise(i + 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="group border-t border-ink/20 py-5 first:border-t-0 first:pt-0 md:py-6"
            >
              <a href={p.url} target="_blank" rel="noreferrer" className="flex items-start gap-5">
                <div className="h-24 w-32 shrink-0 overflow-hidden ring-1 ring-ink/25 sm:h-28 sm:w-40">
                  <img
                    src={projectScreenshot(p)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-gold">
                      {faNum(pad2(p.n))}
                    </span>
                    <span className="text-[12px] font-black text-firuzeh">{p.cat[lang]}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-black leading-snug text-ink transition-colors duration-300 group-hover:text-firuzeh sm:text-2xl">
                    {p.name[lang]}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-sepia">{p.desc[lang]}</p>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/25 pt-5">
        <Label className="text-ink/60">FULL ARCHIVE — 15 PROJECTS</Label>
        <a href="#work" className="text-ink/85 transition-colors duration-300 hover:text-firuzeh">
          <Label>{t.focus.archive} ↘</Label>
        </a>
      </div>
    </section>
  );
}
