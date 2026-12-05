import { projectScreenshot, projects } from "@/data";
import { useLang } from "@/lib/i18n";

export default function WorkIndex() {
  const { t, lang } = useLang();

  return (
    <section id="work" className="showcase w-full bg-paper py-[clamp(1.5rem,5vw,2.75rem)]">
      <div className="shell">
        {/* ——— head ——— */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-4">
          <div>
            <div className="mono-label text-sepia">{t.work.label}</div>
            <h2 className="display mt-3 text-[clamp(1.6rem,3.6vw,2.5rem)] text-ink">
              {t.work.title}
            </h2>
          </div>
          <p className="max-w-[46ch] text-[0.95rem] leading-7 text-sepia">{t.work.intro}</p>
        </div>

        {/* ——— grid ——— */}
        <ol className="showcase__grid grid grid-cols-2 gap-x-[clamp(11px,2.4vw,15px)] gap-y-[clamp(28px,4vw,44px)] pt-[clamp(1.35rem,4.5vw,2.15rem)] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {projects.map((p) => (
            <li key={p.slug} className="min-w-0">
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group block text-ink no-underline"
              >
                <div
                  className="relative overflow-hidden rounded-[clamp(14px,3.8vw,26px)] bg-paper-2"
                  style={{ aspectRatio: "16 / 10" }}
                >
                  <img
                    src={projectScreenshot(p)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="mono-label absolute top-3 start-3 rounded-full bg-paper/90 px-2.5 py-1 text-[9.5px] text-ink/70">
                    {p.fw}
                  </span>
                  <span
                    className="mono-label absolute bottom-3 end-3 rounded-full px-2.5 py-1 text-[9.5px] text-paper"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    {p.siteLang === "fa" ? "FA" : "EN"}
                  </span>
                </div>

                <div className="mt-3">
                  <h3 className="display m-0 line-clamp-2 min-h-[2.28em] text-[clamp(1.05rem,2.4vw,1.35rem)] leading-[1.14] text-ink transition-colors duration-200 group-hover:text-firuzeh">
                    <span className="relative block">
                      <span>{p.name[lang]}</span>
                      <span aria-hidden="true" className="wipe absolute inset-0 text-firuzeh">
                        {p.name[lang]}
                      </span>
                    </span>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13.5px] leading-6 text-sepia">
                    {p.tag[lang]}
                  </p>
                  <span className="mono-label mt-2 inline-flex items-center gap-1.5 text-[10.5px] text-sepia transition-colors group-hover:text-firuzeh">
                    {p.cat[lang]}
                    <span className="nudge text-firuzeh">↗</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
