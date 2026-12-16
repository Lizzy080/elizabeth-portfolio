// Building blocks for case study pages. Few words, lots of screens.
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

/** A section. The id feeds the table of contents. */
export function Chapter({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-12 pt-24 sm:pt-32">
      <Reveal>
        <h2 className="max-w-2xl text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
          {title}
        </h2>
        {lead && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lead}</div>}
      </Reveal>
      {children && <div className="mt-10">{children}</div>}
    </section>
  );
}

/** Short label beside a line or two of text (Habiba-style). */
export function Note({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <p className="font-medium">{label}</p>
      <div className="leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/** A soft card. */
export function Card({
  children,
  className = "",
  tone = "surface",
}: {
  children: ReactNode;
  className?: string;
  tone?: "surface" | "ink" | "outline";
}) {
  const tones = {
    surface: "bg-surface",
    ink: "bg-ink text-bg",
    outline: "border border-line",
  };
  return <div className={`rounded-[24px] p-6 sm:p-8 ${tones[tone]} ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.16em] text-faint">{children}</p>
  );
}

/** Big centred statement, e.g. "How might we". */
export function Statement({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-3xl py-6 text-center">
      {eyebrow && (
        <span className="inline-block rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
          {eyebrow}
        </span>
      )}
      <p className="mt-5 text-[clamp(1.5rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
        {children}
      </p>
    </Reveal>
  );
}

/** Decision card: what I decided, why, and what it cost. */
export function Decision({
  title,
  why,
  tradeoff,
}: {
  title: string;
  why: ReactNode;
  tradeoff?: ReactNode;
}) {
  return (
    <Reveal>
      <article className="flex h-full flex-col rounded-[24px] border border-line p-6 sm:p-8">
        <h3 className="text-xl font-semibold leading-snug tracking-tight">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{why}</p>
        {tradeoff && (
          <p className="mt-auto border-t border-line pt-4 text-sm leading-relaxed text-muted">
            <span className="font-semibold text-ink">Trade-off: </span>
            {tradeoff}
          </p>
        )}
      </article>
    </Reveal>
  );
}

/** A labelled screen: label + one line on the left of the panel's top edge. */
export function Screen({
  label,
  children,
  shot,
}: {
  label: string;
  children?: ReactNode;
  shot: ReactNode;
}) {
  return (
    <figure className="space-y-5">
      <Reveal>
        <Note label={label}>{children}</Note>
      </Reveal>
      <Reveal>{shot}</Reveal>
    </figure>
  );
}

/** Soft tinted panel that holds screens side by side (Habiba-style). */
export function Board({ children }: { children: ReactNode }) {
  return <div className="rounded-[24px] bg-surface p-3 sm:p-8">{children}</div>;
}

/** Honesty label for anything illustrative or hypothetical. */
export function Hypothetical({ children = "Illustrative" }: { children?: ReactNode }) {
  return (
    <span className="rounded-full border border-dashed border-faint px-2.5 py-0.5 text-xs font-medium text-muted">
      {children}
    </span>
  );
}
