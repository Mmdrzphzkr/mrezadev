import type { ReactNode } from "react";

/* ---------------------------------------------------------------
   deterministic pseudo random — every project plate is unique
---------------------------------------------------------------- */
export function rng(seed: number) {
  let s = (seed * 2654435761) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** چندضلعی ستاره‌ای گره‌چینی */
export function starPath(cx: number, cy: number, R: number, points = 8, inner = 0.44) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI / points) * i - Math.PI / 2;
    const r = i % 2 === 0 ? R : R * inner;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

/* ---------------------------------------------------------------
   Label — tracked latin micro type
---------------------------------------------------------------- */
export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-mono text-[10px] uppercase leading-none tracking-[0.24em] sm:text-[11px] ${className}`}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------
   Mark — the monogram: an eight-point girih star in lapis
---------------------------------------------------------------- */
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="34" height="34" fill="#102d32" />
      <path d={starPath(17, 17, 13)} fill="none" stroke="#20b8b0" strokeWidth="1.3" />
      <path d={starPath(17, 17, 7.5, 4, 0.5)} fill="none" stroke="#c5a15b" strokeWidth="1" />
      <circle cx="17" cy="17" r="2.6" fill="#2fd3c7" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   GirihPlate — procedural turquoise plate that previews a project
---------------------------------------------------------------- */
export function GirihPlate({
  seed,
  num,
  drawn = false,
  className = "",
}: {
  seed: number;
  num?: string;
  drawn?: boolean;
  className?: string;
}) {
  const r = rng(seed * 13 + 5);
  const id = `gp-${seed}`;
  const rot = [0, 45, 22.5, 90][seed % 4];
  const bandY = Math.round(30 + r() * 180);
  const bandH = Math.round(7 + r() * 16);
  const accent = ["#c5a15b", "#2fd3c7", "#f5f0e6"][seed % 3];
  const cx = Math.round(60 + r() * 280);
  const cy = Math.round(40 + r() * 170);
  const cr = Math.round(46 + r() * 70);
  const sx1 = Math.round(70 + r() * 110);
  const sy1 = Math.round(50 + r() * 90);
  const sx2 = Math.round(210 + r() * 120);
  const sy2 = Math.round(80 + r() * 110);
  const sr1 = Math.round(34 + r() * 24);
  const sr2 = Math.round(22 + r() * 18);
  const tilt = (seed % 2 ? -1 : 1) * (4 + (seed % 5));

  return (
    <svg
      viewBox="0 0 400 267"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#124047" />
          <stop offset="0.55" stopColor="#102d32" />
          <stop offset="1" stopColor="#08161a" />
        </linearGradient>
        <pattern
          id={id}
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${rot})`}
        >
          <path
            d={starPath(36, 36, 30)}
            fill="none"
            stroke="#20b8b0"
            strokeWidth="1"
            opacity="0.5"
          />
          <path d="M0 0 L72 72 M72 0 L0 72" stroke="#2fd3c7" strokeWidth="1" opacity="0.14" />
          <circle cx="36" cy="36" r="3.5" fill="#c5a15b" opacity="0.7" />
        </pattern>
      </defs>

      <rect width="400" height="267" fill={`url(#${id}-bg)`} />
      <rect width="400" height="267" fill={`url(#${id})`} />

      <rect
        x="-30"
        y={bandY}
        width="460"
        height={bandH}
        fill={accent}
        opacity="0.85"
        transform={`rotate(${tilt} 200 133)`}
      />
      <circle cx={cx} cy={cy} r={cr} fill="none" stroke="#2fd3c7" strokeWidth="1.4" opacity="0.4" />
      <rect
        x={20 + Math.round(r() * 200)}
        y={20 + Math.round(r() * 140)}
        width={60 + Math.round(r() * 90)}
        height={60 + Math.round(r() * 70)}
        fill="none"
        stroke="#f5f0e6"
        strokeWidth="1"
        opacity="0.22"
      />

      <g
        className={`girih-draw${drawn ? " is-on" : ""}`}
        fill="none"
        stroke="#f5f0e6"
        strokeWidth="2.6"
        opacity="0.92"
      >
        <path pathLength={1} d={starPath(sx1, sy1, sr1)} />
        <path pathLength={1} d={starPath(sx2, sy2, sr2)} />
      </g>

      {num ? (
        <text
          x="378"
          y="248"
          textAnchor="end"
          fill="#f5f0e6"
          opacity="0.2"
          fontFamily="Vazirmatn, sans-serif"
          fontWeight="900"
          fontSize="76"
        >
          {num}
        </text>
      ) : null}
    </svg>
  );
}

/* ---------------------------------------------------------------
   GirihField — quiet lattice backdrop
---------------------------------------------------------------- */
export function GirihField({
  id,
  className = "",
  stroke = "#20b8b0",
  opacity = 0.4,
}: {
  id: string;
  className?: string;
  stroke?: string;
  opacity?: number;
}) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="100%"
      height="100%"
      style={{ opacity }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <path d={starPath(48, 48, 40)} fill="none" stroke={stroke} strokeWidth="1" />
          <path d="M0 48 H96 M48 0 V96" stroke={stroke} strokeWidth="0.5" opacity="0.45" />
          <circle cx="48" cy="48" r="3" fill={stroke} opacity="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* ---------------------------------------------------------------
   Divider — Khorasani ornamental band between sections
---------------------------------------------------------------- */
export function Divider({ className = "" }: { className?: string }) {
  const Rosette = ({ stroke }: { stroke: string }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d={starPath(12, 12, 10.5)} stroke={stroke} strokeWidth="1.2" />
      <path d={starPath(12, 12, 5.4, 4, 0.5)} stroke="#20b8b0" strokeWidth="1.2" />
    </svg>
  );

  return (
    <div
      className={`flex items-center gap-4 px-5 py-6 md:px-10 md:py-8 ${className}`}
      aria-hidden="true"
    >
      <span className="hairline h-px flex-1" />
      <Rosette stroke="#c5a15b" />
      <span className="h-1.5 w-1.5 rotate-45 bg-firuzeh" />
      <Rosette stroke="#c5a15b" />
      <span className="hairline h-px flex-1" />
    </div>
  );
}

/* ---------------------------------------------------------------
   Marquee — endless skills band
---------------------------------------------------------------- */
export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((it) => (
        <span key={it} className="flex shrink-0 items-center">
          <span className="px-5 text-lg font-medium sm:text-2xl">{it}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
            <path
              d={starPath(12, 12, 10, 8, 0.42)}
              fill="none"
              stroke="#c5a15b"
              strokeWidth="1.6"
            />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div dir="ltr" className={`overflow-hidden ${className}`}>
      <div className="marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   SectionHead — catalogue style section opener
---------------------------------------------------------------- */
export function SectionHead({
  code,
  label,
  title,
  intro,
  dark = false,
}: {
  code: string;
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <header className="mb-10 md:mb-16">
      <div
        className={`flex items-baseline gap-4 border-b pb-3 ${
          dark ? "border-ink/25" : "border-ink/20"
        }`}
      >
        <Label className="text-saffron">{code}</Label>
        <Label className={dark ? "text-ink/60" : "text-sepia"}>{label}</Label>
        <span
          className={`ms-auto hidden font-mono text-[10px] tracking-[0.24em] sm:block ${
            dark ? "text-ink/40" : "text-ink/45"
          }`}
        >
          ◆
        </span>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-12">
        <h2 className="text-[clamp(2rem,6vw,4.5rem)] font-black leading-[0.98] tracking-tight text-ink md:col-span-7">
          {title}
        </h2>
        {intro ? (
          <p className="self-end text-base leading-8 text-sepia md:col-span-5 md:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
