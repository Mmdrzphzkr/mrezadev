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
    <span className={`mono-label ${className}`}>{children}</span>
  );
}

/* ---------------------------------------------------------------
   Mark — the monogram: an eight-point girih star
---------------------------------------------------------------- */
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      aria-hidden="true"
      className="shrink-0 rounded-[10px] text-ink"
      style={{ background: "currentColor" }}
    >
      <path d={starPath(17, 17, 13)} fill="none" stroke="#f95c4b" strokeWidth="1.5" />
      <path d={starPath(17, 17, 7, 4, 0.5)} fill="none" stroke="#ffffff" strokeWidth="1.1" />
      <circle cx="17" cy="17" r="2.4" fill="#f95c4b" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   GirihPlate — light procedural plate that previews a project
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
  const accent = ["#f95c4b", "#1d1d1f", "#ffb8a8"][seed % 3];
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
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#faf7f5" />
          <stop offset="1" stopColor="#efe9e5" />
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
            stroke="#f95c4b"
            strokeWidth="1.1"
            opacity="0.55"
          />
          <path d="M0 0 L72 72 M72 0 L0 72" stroke="#1d1d1f" strokeWidth="1" opacity="0.1" />
          <circle cx="36" cy="36" r="3.5" fill="#1d1d1f" opacity="0.5" />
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
        opacity="0.9"
        transform={`rotate(${tilt} 200 133)`}
      />
      <circle cx={cx} cy={cy} r={cr} fill="none" stroke="#f95c4b" strokeWidth="1.4" opacity="0.5" />
      <rect
        x={20 + Math.round(r() * 200)}
        y={20 + Math.round(r() * 140)}
        width={60 + Math.round(r() * 90)}
        height={60 + Math.round(r() * 70)}
        fill="none"
        stroke="#1d1d1f"
        strokeWidth="1"
        opacity="0.16"
      />

      <g
        className={`girih-draw${drawn ? " is-on" : ""}`}
        fill="none"
        stroke="#f95c4b"
        strokeWidth="2.6"
        opacity="0.95"
      >
        <path pathLength={1} d={starPath(sx1, sy1, sr1)} />
        <path pathLength={1} d={starPath(sx2, sy2, sr2)} />
      </g>

      {num ? (
        <text
          x="378"
          y="248"
          textAnchor="end"
          fill="#1d1d1f"
          opacity="0.14"
          fontFamily="Poppins, Vazirmatn, sans-serif"
          fontWeight="600"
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
  stroke = "#f95c4b",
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
   Divider — ornamental band between sections
---------------------------------------------------------------- */
export function Divider({ className = "" }: { className?: string }) {
  const Rosette = ({ stroke }: { stroke: string }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d={starPath(12, 12, 10.5)} stroke={stroke} strokeWidth="1.2" />
      <path d={starPath(12, 12, 5.4, 4, 0.5)} stroke="#f95c4b" strokeWidth="1.2" />
    </svg>
  );

  return (
    <div
      className={`flex items-center gap-4 px-[var(--gutter)] py-6 md:py-8 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-ink/15" />
      <Rosette stroke="#1d1d1f" />
      <span className="h-1.5 w-1.5 rotate-45 bg-firuzeh" />
      <Rosette stroke="#1d1d1f" />
      <span className="h-px flex-1 bg-ink/15" />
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
              stroke="#f95c4b"
              strokeWidth="1.8"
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
   SectionHead — editorial section opener
---------------------------------------------------------------- */
export function SectionHead({
  code,
  label,
  title,
  intro,
}: {
  code: string;
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <header className="mb-8 md:mb-10">
      <div className="flex items-center gap-4 border-b border-ink/12 pb-3">
        <span className="h-1.5 w-1.5 rotate-45 bg-firuzeh" aria-hidden="true" />
        <Label className="text-firuzeh">{code}</Label>
        <Label className="text-sepia">{label}</Label>
        <span className="ms-auto hidden font-mono text-[10px] tracking-[0.24em] text-ink/35 sm:block">
          ◆
        </span>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-12">
        <h2 className="display m-0 text-[clamp(1.75rem,5vw,3.4rem)] leading-[1.08] text-ink md:col-span-7">
          {title}
        </h2>
        {intro ? (
          <p className="m-0 self-end text-base leading-8 text-sepia md:col-span-5 md:text-[1.02rem]">
            {intro}
          </p>
        ) : null}
      </div>
    </header>
  );
}
