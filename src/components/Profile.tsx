import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import stone from "@/assets/stone-macro.jpg";
import { experiences, labs, skillGroups } from "@/data";
import { useLang } from "@/lib/i18n";
import { Label, SectionHead, Divider } from "@/lib/visuals";

const rise = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const } },
};

function Block({
  label,
  code,
  children,
}: {
  label: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5 border-t border-ink/25 pt-7 md:grid-cols-[11rem_1fr] md:gap-14">
      <div className="md:sticky md:top-28 md:self-start">
        <Label className="text-saffron">{code}</Label>
        <div className="mt-2 text-base font-black text-ink">{label}</div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-b border-ink/15 pb-3">
      <span className="text-[12px] font-black leading-none text-sepia">{k}</span>
      <div className="mt-2 text-[15.5px] font-bold text-ink">{v}</div>
    </div>
  );
}

function LabBody({ p }: { p: (typeof labs)[number] }) {
  const { t, lang } = useLang();
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.18em] text-gold">
          {String(p.n).padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-ink/25" />
        <Label className="text-sepia">{p.meta}</Label>
      </div>
      <h3 className="mt-5 text-xl font-black leading-snug text-ink transition-colors duration-300 group-hover:text-firuzeh sm:text-2xl">
        {p.name[lang]}
      </h3>
      <p className="mt-3 text-[14.5px] leading-7 text-sepia">{p.note[lang]}</p>
      {p.url ? (
        <span className="mt-4 inline-block font-mono text-[11px] tracking-[0.14em] text-firuzeh underline decoration-firuzeh/60 decoration-2 underline-offset-4">
          {t.lab.open} ↗
        </span>
      ) : null}
    </>
  );
}

export default function Profile() {
  const { t, lang } = useLang();
  const figRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: figRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <>
      {/* ——————————————— profile ——————————————— */}
      <section id="profile" className="px-5 py-20 md:px-10 md:py-28">
        <SectionHead
          code={t.profile.code}
          label={t.profile.label}
          title={t.profile.title}
          intro={t.profile.intro}
        />

        <motion.figure
          ref={figRef}
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-14 overflow-hidden ring-1 ring-ink/20"
        >
          <div className="h-[34vh] min-h-[240px] overflow-hidden md:h-[46vh]">
            <motion.img
              src={stone}
              alt={t.profile.caption}
              style={{ y: imgY }}
              className="h-[130%] w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/25 to-transparent" />
          <figcaption className="absolute bottom-0 start-0 bg-paper px-4 py-2">
            <Label className="text-sepia">{t.profile.caption}</Label>
          </figcaption>
        </motion.figure>

        <div className="grid gap-7">
          <Block label={t.profile.blocks.summary.label} code={t.profile.blocks.summary.code}>
            <p className="max-w-3xl text-[17px] leading-9 text-ink/90">{t.profile.summary}</p>
            <p
              className={`mt-6 max-w-3xl border-s-2 border-firuzeh ps-5 leading-9 text-sepia ${
                lang === "en"
                  ? "font-serif text-[clamp(1.05rem,2vw,1.5rem)] italic"
                  : "text-[clamp(1rem,1.7vw,1.2rem)]"
              }`}
            >
              {t.profile.quote}
            </p>
          </Block>

          <Block label={t.profile.blocks.skills.label} code={t.profile.blocks.skills.code}>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => (
                <div key={g.code}>
                  <div className="flex items-baseline justify-between gap-3 border-b-2 border-ink/70 pb-2">
                    <span className="text-base font-black text-ink">{g.title[lang]}</span>
                    <Label className="text-sepia">{g.code}</Label>
                  </div>
                  <ul className="mt-1">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        dir="ltr"
                        className="flex items-center justify-between gap-3 border-b border-ink/15 py-2.5 text-start"
                      >
                        <span className="font-mono text-[12.5px] text-ink/90">{it}</span>
                        <span className="h-px w-5 shrink-0 bg-firuzeh/70" />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block label={t.profile.blocks.education.label} code={t.profile.blocks.education.code}>
            <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              <Fact k={t.profile.facts.degree.k} v={t.profile.facts.degree.v} />
              <Fact k={t.profile.facts.branch.k} v={t.profile.facts.branch.v} />
              <Fact k={t.profile.facts.school.k} v={t.profile.facts.school.v} />
              <Fact k={t.profile.facts.gpa.k} v={t.profile.facts.gpa.v} />
              <Fact k={t.profile.facts.period.k} v={t.profile.facts.period.v} />
              <Fact k={t.profile.facts.language.k} v={t.profile.facts.language.v} />
            </div>
          </Block>

          <Block label={t.profile.blocks.personal.label} code={t.profile.blocks.personal.code}>
            <div className="grid gap-x-10 gap-y-4 sm:grid-cols-3">
              <Fact k={t.profile.facts.birth.k} v={t.profile.facts.birth.v} />
              <Fact k={t.profile.facts.marital.k} v={t.profile.facts.marital.v} />
              <Fact k={t.profile.facts.military.k} v={t.profile.facts.military.v} />
            </div>
          </Block>
        </div>
      </section>

      <Divider />

      {/* ——————————————— experience ——————————————— */}
      <section id="experience" className="px-5 py-20 md:px-10 md:py-28">
        <SectionHead
          code={t.experience.code}
          label={t.experience.label}
          title={t.experience.title}
          intro={t.experience.intro}
        />

        <div className="grid gap-12 md:grid-cols-[11rem_1fr] md:gap-14">
          <div className="md:sticky md:top-28 md:self-start">
            <Label className="text-saffron">{t.experience.history}</Label>
            <div className="mt-2 text-base font-black text-ink">{t.experience.period}</div>
            <div className="mt-3 h-px w-14 bg-firuzeh" />
          </div>

          <div className="grid gap-12">
            {experiences.map((exp) => (
              <motion.article
                key={exp.company}
                variants={rise}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="border-t border-ink/25 pt-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="text-[clamp(1.5rem,3.6vw,2.6rem)] font-black leading-tight text-ink">
                    {exp.role[lang]}
                  </h3>
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold"
                  >
                    {lang === "fa" ? `${exp.fromFa} — ${exp.toFa}` : `${exp.from} — ${exp.to}`}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                  <span className="text-lg font-black text-firuzeh">{exp.company}</span>
                  <span className="text-[13.5px] text-sepia">{exp.place[lang]}</span>
                </div>

                <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                  {exp.bullets.map((b) => (
                    <li key={b.en} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                      <span className="text-[14.5px] leading-7 text-ink/85">{b[lang]}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ——————————————— lab / academic ——————————————— */}
      <section id="lab" className="px-5 py-20 md:px-10 md:py-28">
        <SectionHead
          code={t.lab.code}
          label={t.lab.label}
          title={t.lab.title}
          intro={t.lab.intro}
        />

        <ol className="grid gap-px bg-ink/25 sm:grid-cols-2">
          {labs.map((p) => (
            <li
              key={p.n}
              className="group bg-paper transition-colors duration-500 hover:bg-paper-2"
            >
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="block h-full p-6 md:p-8">
                  <LabBody p={p} />
                </a>
              ) : (
                <div className="block h-full p-6 md:p-8">
                  <LabBody p={p} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
