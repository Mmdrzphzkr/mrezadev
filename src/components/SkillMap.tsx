import { motion } from "framer-motion";
import { skillGroups } from "@/data";
import type { Lang } from "@/lib/i18n";

export default function SkillMap({
  lang,
  title,
  code,
}: {
  lang: Lang;
  title: string;
  code: string;
}) {
  return (
    <section aria-labelledby="skills-heading" className="border-t border-ink/25 pt-6">
      <header className="mb-5 flex items-end justify-between gap-4">
        <h3 id="skills-heading" className="display m-0 text-2xl text-ink">
          {title}
        </h3>
        <span className="mono-label text-sepia">{code}</span>
      </header>

      <div className="relative overflow-hidden rounded-[24px] border border-ink/10 bg-ink p-5 text-paper sm:p-7">
        <div className="grid gap-7 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <section
              key={group.code}
              aria-label={group.title[lang]}
              className={`min-w-0 ${
                groupIndex > 0
                  ? "border-t border-paper/15 pt-5 sm:border-t-0 sm:pt-0"
                  : ""
              }`}
            >
              <header className="flex items-center justify-between gap-3 border-b border-paper/20 pb-3">
                <h4 className="m-0 flex min-w-0 items-center gap-2.5 text-base font-bold text-paper">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-firuzeh"
                  >
                    <circle cx="10" cy="10" r="7.25" stroke="currentColor" />
                    <circle cx="10" cy="10" r="2" fill="currentColor" />
                    <path d="M10 1.5v3M18.5 10h-3M10 18.5v-3M1.5 10h3" stroke="currentColor" />
                  </svg>
                  <span className="truncate">{group.title[lang]}</span>
                </h4>
                <span dir="ltr" className="mono-label shrink-0 text-[9px] text-paper/50">
                  {group.code}
                </span>
              </header>

              <ul className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <motion.li
                    key={skill}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="group/skill flex min-w-0 max-w-full items-center gap-2 rounded-full border border-paper/20 px-3 py-2 text-[13px] text-paper/80 transition-colors duration-200 hover:border-firuzeh hover:bg-paper/10 hover:text-paper"
                  >
                    <span className="relative grid h-3 w-3 shrink-0 place-items-center">
                      <span className="absolute inset-0 scale-50 rounded-full border border-paper/35 transition-all duration-200 group-hover/skill:scale-100 group-hover/skill:border-firuzeh" />
                      <span className="h-1 w-1 rounded-full bg-paper/65 transition-colors duration-200 group-hover/skill:bg-firuzeh" />
                    </span>
                    <span dir="ltr" className="truncate">
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
