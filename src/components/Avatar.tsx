"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Look = "front" | "left" | "right" | "blink";
const LOOKS: Look[] = ["front", "left", "right", "blink"];

// Eye patch position inside the avatar image, in % (from the export script).
const EYES = { left: 34.375, top: 29.688, width: 31.641, height: 14.453 };

/**
 * Elizabeth's 3D avatar. Only the eyes change: they follow the cursor left/right
 * and blink every few seconds. The head tilts a touch toward the cursor and floats.
 * On touch screens she glances around on her own.
 */
export function Avatar({ size = 280, className = "" }: { size?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [gaze, setGaze] = useState<Exclude<Look, "blink">>("front");
  const [blinking, setBlinking] = useState(false);
  const tiltRaw = useMotionValue(0);
  const tilt = useSpring(tiltRaw, { stiffness: 80, damping: 14 });

  // Follow the cursor.
  useEffect(() => {
    if (reduce) return;
    function onMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const zone = r.width * 0.35;
      setGaze(dx > zone ? "right" : dx < -zone ? "left" : "front");
      tiltRaw.set(Math.max(-1, Math.min(1, dx / (window.innerWidth / 2))) * 4);
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, tiltRaw]);

  // Blink every 2.5–5.5s; on touch devices also glance around now and then.
  useEffect(() => {
    if (reduce) return;
    const touch = window.matchMedia("(hover: none)").matches;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlinking(true);
        setTimeout(() => setBlinking(false), 140);
        if (touch && Math.random() < 0.5) {
          const pick = (["left", "right", "front"] as const)[Math.floor(Math.random() * 3)];
          setGaze(pick);
        }
        loop();
      }, 2500 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(t);
  }, [reduce]);

  const look: Look = blinking ? "blink" : gaze;

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size, rotate: tilt }}
      animate={reduce ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className={`relative select-none ${className}`}
    >
      {/* Fade the bottom of the shirt into the page. */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 98%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- layered sprites, sized by the wrapper */}
        <img
          src="/media/avatar/avatar-base.webp"
          alt="Elizabeth's 3D avatar"
          draggable={false}
          className="absolute inset-0 size-full"
        />
        {LOOKS.map((l) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={l}
            src={`/media/avatar/eyes-${l}.webp`}
            alt=""
            aria-hidden
            draggable={false}
            className="absolute transition-opacity duration-75"
            style={{
              left: `${EYES.left}%`,
              top: `${EYES.top}%`,
              width: `${EYES.width}%`,
              height: `${EYES.height}%`,
              opacity: l === look ? 1 : 0,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
