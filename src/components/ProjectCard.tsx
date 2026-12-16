"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import type { Project } from "@/content/site";
import { ArrowIcon } from "./Icons";

/** Big thumbnail tile: the project's animation plays inside a soft grey box (Habiba-style). */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  // Play only while on screen (saves battery), and never under reduced motion.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (reduce) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      {/* 4:3 tinted tile. "framed": the 16:9 animation floats inside like a screen.
          "fill": the animation covers the tile (for videos with lots of empty studio). */}
      {project.thumb === "framed" ? (
        <div className="flex aspect-[4/3] items-center overflow-hidden rounded-[28px] bg-surface p-4 sm:p-6">
          <div className="w-full overflow-hidden rounded-[14px] bg-surface-2 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
            <video
              ref={video}
              src={project.video}
              poster={project.poster}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${project.name} product animation`}
              className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.02]"
            />
          </div>
        </div>
      ) : (
        <div className="aspect-[4/3] overflow-hidden rounded-[28px] bg-surface">
          <video
            ref={video}
            src={project.video}
            poster={project.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${project.name} product animation`}
            className="size-full scale-[1.2] object-cover transition-transform duration-700 ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.24]"
          />
        </div>
      )}

      <div className="mt-5 flex items-start justify-between gap-6 px-1">
        <div>
          <p className="text-sm text-faint">
            {String(index + 1).padStart(2, "0")} · {project.kind}
          </p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-2 max-w-xl text-muted">{project.oneLiner}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-6 grid size-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
