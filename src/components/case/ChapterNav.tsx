"use client";

import { useEffect, useState } from "react";

/**
 * Table of contents beside the case study (Habiba-style): plain section names,
 * a thin bar marks the one you're reading. Sits in the left column on large
 * screens; on smaller screens a thin progress bar runs along the top instead.
 */
export function ChapterNav({ chapters }: { chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [chapters]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 h-0.5 lg:hidden" aria-hidden>
        <div className="h-full origin-left bg-ink" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <nav aria-label="Case study sections" className="hidden lg:block">
        <ol className="space-y-2.5">
          {chapters.map((c) => {
            const on = c.id === active;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`block border-l-2 pl-3 text-sm transition-colors ${
                    on ? "border-ink font-medium text-ink" : "border-transparent text-faint hover:text-muted"
                  }`}
                >
                  {c.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
