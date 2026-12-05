import portrait from "@/assets/avatar-front.jpg";
import { useLang } from "@/lib/i18n";
import FeaturedProject from "./FeaturedProject";

export default function Hero() {
  const { t, lang } = useLang();

  const words: string[] =
    lang === "fa"
      ? [
          "محمدرضا",
          "پرهیزکار؛",
          "توسعه‌دهنده‌ی",
          "فول‌استکام",
          "و",
          "ایده",
          "را",
          "از",
          "اولین",
          "اسکچ",
          "تا",
          "محصول",
          "آنلاین",
          "می‌برم.",
        ]
      : [
          "Mohammad",
          "Reza",
          "Parhizkar;",
          "I",
          "take",
          "an",
          "idea",
          "from",
          "the",
          "first",
          "sketch",
          "to",
          "a",
          "live",
          "product.",
        ];
  const quietFrom = lang === "fa" ? 2 : 3;

  return (
    <section id="top" className="w-full">
      <div className="shell flex flex-col">
        <div className="grid items-center gap-y-8 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(17rem,0.9fr)] md:gap-x-[clamp(2rem,5vw,4.5rem)] md:py-10">
          {/* ——— lead ——— */}
          <div className="min-w-0">
            <div className="mb-[clamp(2.1rem,3.6vw,2.9rem)] inline-flex min-h-[42px] max-w-full items-center gap-2 rounded-full border border-ink/10 bg-paper-2/80 py-1 pe-[0.95rem] ps-1.5 text-[0.78rem] font-medium shadow-sm">
              <img
                src={portrait}
                alt=""
                className="h-8 w-8 rounded-full border border-paper object-cover object-top"
              />
              <span
                className="pulse-dot h-2 w-2 shrink-0 rounded-full"
                style={{ background: "radial-gradient(circle at 35% 30%,#ffb8a8,#f95c4b 70%)" }}
                aria-hidden="true"
              />
              <span className="text-sepia">{t.hero.eyebrow}</span>
              <span className="hidden h-px w-6 bg-ink/20 sm:block" aria-hidden="true" />
              <span>{t.hero.available}</span>
            </div>

            <h1 className="display max-w-[23ch] text-[clamp(1.75rem,3.35vw,3.05rem)] text-ink">
              {words.map((w, i) => (
                <span
                  key={`${w}-${i}`}
                  className={`rise-in inline-block ${i >= quietFrom ? "text-ink/60" : ""}`}
                  style={{ animationDelay: `${i * 32 + 80}ms` }}
                >
                  {w}
                  {i < words.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
              <span
                aria-hidden="true"
                className="ms-1 inline-block h-[1.15em] w-[1.15em] rounded-full bg-firuzeh align-baseline"
                style={{ verticalAlign: "-0.2em" }}
              >
                <svg viewBox="0 0 24 24" className="h-full w-full p-[22%]">
                  <path
                    d="M12 2.6 L14.6 9.4 L21.4 12 L14.6 14.6 L12 21.4 L9.4 14.6 L2.6 12 L9.4 9.4 Z"
                    fill="#fff"
                  />
                </svg>
              </span>
            </h1>

            <div className="mt-[clamp(1.9rem,3.4vw,2.6rem)] flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="mono-label group inline-flex h-[54px] items-center gap-[0.7rem] rounded-full bg-ink px-6 text-paper transition-colors duration-200 hover:bg-ink/85"
              >
                {t.hero.cta}
                <span className="nudge text-firuzeh">●</span>
              </a>
              <a
                href="#contact"
                className="dashed group inline-flex h-[54px] items-center gap-2 rounded-full px-[1.4rem] text-[0.9rem] font-medium text-ink transition-colors duration-200 hover:bg-ink/5"
              >
                {t.hero.ghost}
                <span className="nudge text-firuzeh">↗</span>
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <FeaturedProject lang={lang} />
          </div>
        </div>

        {/* ——— meta ——— */}
        <div className="flex flex-wrap items-end gap-x-[clamp(1.75rem,4vw,3.5rem)] gap-y-5 border-t border-dashed border-ink/30 pt-[clamp(1rem,2vw,1.4rem)]">
          {t.hero.stats.map((s) => (
            <p key={s.label} className="m-0 flex items-baseline gap-[0.45rem]">
              <b className="num text-[clamp(1.5rem,2.3vw,2rem)] font-light leading-none text-ink">
                {s.big[lang]}
              </b>
              <small className="text-[0.76rem] font-semibold tracking-normal text-sepia">
                {s.sub[lang]}
              </small>
            </p>
          ))}
          <a
            href="mailto:mmdrzparhizkar@gmail.com"
            className="ms-auto inline-flex items-center gap-2 text-[0.82rem] font-medium text-ink transition-colors hover:text-firuzeh [overflow-wrap:anywhere]"
          >
            <span dir="ltr">mmdrzparhizkar@gmail.com</span>
            <span className="text-firuzeh">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
