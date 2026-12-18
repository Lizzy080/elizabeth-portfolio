// Phone layouts for mobile case studies (Fundspace).
// References: Wuraola (phones on soft panels, a dark wall of screens),
// FinPilot (a row with the middle phone larger), Budgetly (flows with notes).
import Image from "next/image";
import { Fragment } from "react";
import { Reveal } from "@/components/Reveal";

/** Every screen is a 402 × 874 iPhone 16 Pro frame. */
const W = 402;
const H = 874;
export const screen = (name: string) => `/media/fundspace/screens/${name}.webp`;

/** A screen inside a thin phone body. Width comes from the parent. */
export function Phone({
  name,
  alt,
  sizes = "260px",
  className = "",
}: {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[15%/7%] bg-[#0f0f10] p-[3.2%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10 ${className}`}
    >
      <Image
        src={screen(name)}
        alt={alt}
        width={W}
        height={H}
        sizes={sizes}
        className="block h-auto w-full rounded-[12.5%/5.8%]"
      />
    </div>
  );
}

type Item = { name: string; alt: string };

/** Soft panel. `tone="dark"` is the gallery wall. */
export function Panel({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const t = tone === "dark" ? "bg-[#111] text-white" : "bg-surface";
  return <div className={`overflow-hidden rounded-[24px] ${t} ${className}`}>{children}</div>;
}

/** Phones side by side, all the same size. */
export function PhoneGrid({
  items,
  cols = 3,
  tone = "light",
}: {
  items: Item[];
  cols?: 1 | 2 | 3 | 4 | 5 | 6;
  tone?: "light" | "dark";
}) {
  const grid = {
    1: "grid-cols-1 max-w-[280px] mx-auto",
    2: "grid-cols-2 max-w-xl mx-auto",
    3: "grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-3 sm:grid-cols-5",
    6: "grid-cols-3 sm:grid-cols-6",
  }[cols];
  return (
    <Panel tone={tone} className="px-4 py-8 sm:px-10 sm:py-12">
      <div className={`grid gap-3 sm:gap-5 ${grid}`}>
        {items.map((it, i) => (
          <Reveal key={it.name} delay={i * 0.04}>
            <Phone {...it} sizes={`${Math.round(900 / cols)}px`} />
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}

/** FinPilot-style row: the middle phone is larger, the rest step down. */
export function PhoneRow({ items }: { items: Item[] }) {
  const mid = Math.floor(items.length / 2);
  return (
    <Panel className="px-3 py-10 sm:px-8 sm:py-14">
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        {items.map((it, i) => {
          const d = Math.abs(i - mid);
          const w = d === 0 ? "w-[30%]" : d === 1 ? "w-[22%]" : "w-[17%]";
          return (
            <Reveal key={it.name} delay={d * 0.08} className={`${w} shrink-0`}>
              <Phone {...it} sizes="300px" />
            </Reveal>
          );
        })}
      </div>
    </Panel>
  );
}

/** Budgetly-style flow: numbered phones joined by dashed arrows. */
export function Flow({ steps }: { steps: Item[] }) {
  return (
    <Panel className="py-8 sm:py-12">
      <div className="overflow-x-auto px-4 pb-2 sm:px-8 [scrollbar-width:thin]">
        <ol className="mx-auto flex w-max items-start">
          {steps.map((s, i) => (
            <Fragment key={s.name}>
              <li className="w-[120px] shrink-0 sm:w-[124px]">
                <Reveal delay={i * 0.06}>
                  <Phone name={s.name} alt={s.alt} sizes="200px" />
                  <p className="mt-4 text-center text-xs font-semibold tabular-nums text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </Reveal>
              </li>
              {i < steps.length - 1 && (
                <li aria-hidden className="flex w-6 shrink-0 self-start pt-[22%] sm:w-10">
                  <svg viewBox="0 0 40 10" className="w-full text-faint">
                    <line x1="0" y1="5" x2="34" y2="5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
                    <path d="M33 1.5 L38 5 L33 8.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
      {/* Phones show only part of the row, so tell people it scrolls. */}
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-faint sm:hidden">
        Swipe to see every step
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </p>
    </Panel>
  );
}

/** Wuraola-style wall: every screen on a dark panel, slightly tilted, bleeding off the edges. */
export function Wall({ names }: { names: string[] }) {
  return (
    <Panel tone="dark" className="relative h-[420px] sm:h-[620px]">
      <div className="absolute left-1/2 top-1/2 grid w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[8deg] grid-cols-8 gap-3 sm:w-[125%] sm:gap-4">
        {names.map((n, i) => (
          <Image
            key={`${n}-${i}`}
            src={screen(n)}
            alt=""
            width={W}
            height={H}
            sizes="140px"
            className="h-auto w-full rounded-[10px] ring-1 ring-white/10"
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#111_100%)]" />
    </Panel>
  );
}

/** A looping video on a panel. `bg` fixes the panel colour when the video has its own background. */
export function Clip({
  src,
  poster,
  label,
  bg,
  className = "aspect-video",
}: {
  src: string;
  poster: string;
  label: string;
  bg?: string;
  className?: string;
}) {
  return (
    <Panel className="p-3 sm:p-6">
      <div className="overflow-hidden rounded-[14px]" style={bg ? { background: bg } : undefined}>
        <video
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          aria-label={label}
          className={`w-full object-cover ${className}`}
        />
      </div>
    </Panel>
  );
}
