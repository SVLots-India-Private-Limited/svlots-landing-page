"use client";

import { type MotionValue, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Mark = { x: number; y: number; z: number; size: number; accent: boolean };

/** Seeded, so the field is the same on every visit. */
function marks(count: number): Mark[] {
  let seed = 41;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, () => ({
    x: random() * 2 - 1,
    y: random() * 2 - 1,
    z: random(),
    size: 1.5 + random() * 2.5,
    accent: random() > 0.82,
  }));
}

/**
 * A field of survey marks in depth, drawn on a canvas. As `progress` rises the
 * camera travels forward through the field, so marks grow, slide outward and
 * pass the viewer: the sense of flying into the scene. The field also drifts
 * very slowly on its own so it is never dead still.
 *
 * It paints only while on screen, reads its two colours from the design
 * tokens, and renders nothing under reduced motion.
 */
export function DepthField({
  progress,
  className,
  count = 240,
  travel = 3,
}: {
  /** 0 to 1; how far the camera has flown. */
  progress: MotionValue<number>;
  className?: string;
  count?: number;
  /** How many field depths the camera crosses over the full progress. */
  travel?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || reduced || !inView) return;

    const tokens = getComputedStyle(document.documentElement);
    const accent = tokens.getPropertyValue("--color-gold-300").trim();
    const plain = tokens.getPropertyValue("--color-ink-400").trim();
    const field = marks(count);

    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let frame = 0;
    const paint = (time: number) => {
      const shift = progress.get() * travel + time * 0.00001;
      const reach = Math.max(width, height) * 0.6;
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;
      for (const mark of field) {
        // 0 is at the camera, 1 is the far end of the field.
        const z = (((mark.z - shift) % 1) + 1) % 1;
        const depth = 0.05 + z * 0.95;
        const x = width / 2 + (mark.x / depth) * reach * 0.5;
        const y = height / 2 + (mark.y / depth) * reach * 0.5;
        if (x < -24 || x > width + 24 || y < -24 || y > height + 24) continue;
        const arm = Math.min(14, mark.size / depth);
        // Fade in from the distance, and out just before passing the camera.
        context.globalAlpha = Math.min(1, (1 - z) * 1.3) * Math.min(1, z * 9) * 0.75;
        context.strokeStyle = mark.accent ? accent : plain;
        context.beginPath();
        context.moveTo(x - arm, y);
        context.lineTo(x + arm, y);
        context.moveTo(x, y - arm);
        context.lineTo(x, y + arm);
        context.stroke();
      }
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [inView, reduced, progress, count, travel]);

  if (reduced) return null;
  return <canvas ref={ref} aria-hidden="true" tabIndex={-1} className={className} />;
}
