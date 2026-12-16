"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Media } from "@/content/learnflo-media";

/** Browser-window chrome around a web screen. */
function Chrome({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-bg shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-line">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-surface-2" />
        <span className="size-2.5 rounded-full bg-surface-2" />
        <span className="size-2.5 rounded-full bg-surface-2" />
      </div>
      {children}
    </div>
  );
}

/** Full-size viewer. Opens on click so reviewers can read every detail. */
function Zoom({ media, alt, onClose }: { media: Media; alt: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[92dvh] w-[min(1200px,94vw)] overflow-auto rounded-2xl bg-bg p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/90 px-5 py-3 backdrop-blur">
        <p className="text-sm text-muted">{alt}</p>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="rounded-full border border-line px-3 py-1 text-sm hover:border-ink"
        >
          Close
        </button>
      </div>
      <Image src={media.src} alt={alt} width={media.w} height={media.h} sizes="1200px" loading="eager" className="w-full" />
    </dialog>
  );
}

function useZoom(media: Media, alt: string) {
  const [open, setOpen] = useState(false);
  return {
    open: () => setOpen(true),
    node: open ? <Zoom media={media} alt={alt} onClose={() => setOpen(false)} /> : null,
  };
}

/** A screen in a soft tile. Click to view full size. */
export function Shot({
  media,
  alt,
  browser = true,
  className = "",
  pad = true,
}: {
  media: Media;
  alt: string;
  browser?: boolean;
  className?: string;
  pad?: boolean;
}) {
  const zoom = useZoom(media, alt);
  const img = (
    <Image
      src={media.src}
      alt={alt}
      width={media.w}
      height={media.h}
      sizes="(min-width: 1100px) 1000px, 92vw"
      className="block w-full"
    />
  );
  return (
    <>
      <button
        type="button"
        onClick={zoom.open}
        aria-label={`View full size: ${alt}`}
        className={`group block w-full cursor-zoom-in rounded-[28px] bg-surface text-left ${pad ? "p-3 sm:p-8" : ""} ${className}`}
      >
        <div className="transition-transform duration-500 ease-[cubic-bezier(.2,0,0,1)] group-hover:-translate-y-1">
          {browser ? <Chrome>{img}</Chrome> : img}
        </div>
      </button>
      {zoom.node}
    </>
  );
}

/** A page inside a board (Habiba-style): rounded, soft shadow, no frame. Click to view full size. */
export function Page({ media, alt }: { media: Media; alt: string }) {
  const zoom = useZoom(media, alt);
  return (
    <>
      <button
        type="button"
        onClick={zoom.open}
        aria-label={`View full size: ${alt}`}
        className="block w-full cursor-zoom-in overflow-hidden rounded-[10px] bg-bg shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] ring-1 ring-line"
      >
        <Image
          src={media.src}
          alt={alt}
          width={media.w}
          height={media.h}
          sizes="(min-width: 1100px) 420px, 46vw"
          className="block w-full"
        />
      </button>
      {zoom.node}
    </>
  );
}

/**
 * A tall page in a fixed-height window. Hover (or focus) and it scrolls itself
 * top to bottom, so a whole landing page fits in one glance. Click to zoom.
 */
export function ScrollShot({
  media,
  alt,
  height = 560,
  className = "",
}: {
  media: Media;
  alt: string;
  height?: number;
  className?: string;
}) {
  const zoom = useZoom(media, alt);
  // Slower for taller pages: about 1s per 600px of page.
  const seconds = Math.max(4, Math.round(media.h / 600));
  return (
    <>
      <button
        type="button"
        onClick={zoom.open}
        aria-label={`View full page: ${alt}`}
        className={`group block w-full cursor-zoom-in rounded-[28px] bg-surface p-3 text-left sm:p-8 ${className}`}
      >
        <Chrome>
          <div className="relative overflow-hidden" style={{ height }}>
            <Image
              src={media.src}
              alt={alt}
              width={media.w}
              height={media.h}
              sizes="(min-width: 1100px) 1000px, 92vw"
              className="absolute inset-x-0 top-0 w-full transition-transform ease-in-out group-hover:[transform:translateY(calc(-100%_+_var(--h)))] group-focus-visible:[transform:translateY(calc(-100%_+_var(--h)))]"
              style={{ ["--h" as string]: `${height}px`, transitionDuration: `${seconds}s` }}
            />
          </div>
        </Chrome>
        <p className="mt-3 text-center text-xs text-faint">
          <span className="pointer-coarse:hidden">Hover to scroll the page · click to open</span>
          <span className="hidden pointer-coarse:inline">Tap to open the full page</span>
        </p>
      </button>
      {zoom.node}
    </>
  );
}
