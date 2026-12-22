"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { fullRange } from "./scroll-range";

type ScrollFadeProps = {
  children: ReactNode;
  className?: string;
  /** Scale the element starts from as it enters. 1 disables the zoom. */
  zoom?: number;
  /** Also fade and pull back as the element leaves the top of the viewport. */
  exit?: boolean;
};

/**
 * Scroll-linked fade and zoom. The element fades in and grows to full size as
 * it enters the viewport and, with `exit`, fades and settles back as it leaves.
 * Unlike `Reveal` it follows the scroll position both ways, so scrolling back
 * up plays it in reverse.
 *
 * It carries `data-motion="reveal"`, so the no-script and failed-hydration
 * fallbacks in the root layout make it visible like any other reveal.
 */
export function ScrollFade({
  children,
  className,
  zoom = 0.92,
  exit = true,
}: ScrollFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const stops = exit ? [0, 0.24, 0.78, 1] : [0, 0.24];
  const opacity = useTransform(
    scrollYProgress,
    ...fullRange(stops, exit ? [0, 1, 1, 0] : [0, 1]),
  );
  const scale = useTransform(
    scrollYProgress,
    ...fullRange(stops, exit ? [zoom, 1, 1, (1 + zoom) / 2] : [zoom, 1]),
  );

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      data-motion="reveal"
      style={{ opacity, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
