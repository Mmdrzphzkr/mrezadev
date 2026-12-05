import { projectScreenshot, projects } from "@/data";
import type { Lang } from "@/lib/i18n";

const featured = projects.find((project) => project.n === 15)!;

export default function FeaturedProject({ lang }: { lang: Lang }) {
  return (
    <a
      href={featured.url}
      target="_blank"
      rel="noreferrer"
      className="group block text-ink no-underline"
    >
      <div className="relative overflow-hidden rounded-[26px] border border-ink/10 bg-paper-2 shadow-[0_20px_56px_rgba(29,29,31,0.12)]">
        <img
          src={projectScreenshot(featured)}
          alt=""
          fetchPriority="high"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span className="mono-label absolute start-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 text-[9px] text-ink backdrop-blur-sm">
          {lang === "fa" ? "پیش‌نمایش وب‌سایت" : "WEBSITE PREVIEW"}
        </span>
        <span className="absolute bottom-3 end-3 rounded-full bg-ink/85 px-3 py-1.5 text-[11px] font-bold text-paper backdrop-blur-sm">
          {featured.cat[lang]}
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="mono-label text-sepia">
            {lang === "fa" ? "پروژه‌ی منتخب" : "FEATURED PROJECT"}
          </p>
          <h2 className="display mt-1 text-xl text-ink transition-colors group-hover:text-firuzeh sm:text-2xl">
            {featured.name[lang]}
          </h2>
          <p className="mt-1 text-sm leading-6 text-sepia">{featured.tag[lang]}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-lg text-ink transition-all group-hover:border-firuzeh group-hover:bg-firuzeh group-hover:text-white"
        >
          ↗
        </span>
      </div>
    </a>
  );
}
