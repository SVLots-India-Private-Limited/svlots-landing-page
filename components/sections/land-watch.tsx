"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { Container } from "@/components/ui/section";
import { watch } from "@/content/home";

/**
 * Land watch, shown as a lender sees it: a book of properties swept by one
 * scan line. The field zooms in as it arrives; where something has changed
 * since the check, the parcel swells and is flagged, and its alert lights up
 * beside the drawing.
 */

const FIELD = { width: 1000, height: 600, columns: 10, rows: 6 };
const SWEEP_SECONDS = 3;
/** Which parcels the sweep flags, in the order of the alerts in the copy. */
const FLAGGED = [12, 27, 44, 58];

type Plot = { id: number; points: string; centre: number };

/** Sixty irregular parcels on a loose grid. Seeded, so every render matches. */
const PLOTS: Plot[] = (() => {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const jitter = () => (random() - 0.5) * 22;
  const plots: Plot[] = [];
  const cell = FIELD.width / FIELD.columns;
  for (let row = 0; row < FIELD.rows; row++) {
    for (let column = 0; column < FIELD.columns; column++) {
      const x = column * cell + 10;
      const y = row * cell + 10;
      const size = cell - 20;
      const corners = [
        [x + jitter(), y + jitter()],
        [x + size + jitter(), y + jitter()],
        [x + size + jitter(), y + size + jitter()],
        [x + jitter(), y + size + jitter()],
      ];
      plots.push({
        id: row * FIELD.columns + column,
        points: corners
          .map(([px, py]) => `${px?.toFixed(1)},${py?.toFixed(1)}`)
          .join(" "),
        centre: x + size / 2,
      });
    }
  }
  return plots;
})();

const flagDelay = (plot: Plot) => (plot.centre / FIELD.width) * SWEEP_SECONDS;

export function LandWatch() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const flagged = FLAGGED.map((id) => PLOTS[id]).filter((plot) => plot !== undefined);

  const when = (plot: Plot, duration = 0.5) =>
    reduced ? { duration: 0 } : { duration, delay: flagDelay(plot) };

  return (
    <section
      id="lenders"
      className="sheet-grid overflow-hidden py-24 text-white md:py-36"
    >
      <Container className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <Reveal zoom={0.96}>
            <h2 className="max-w-[14ch] text-5xl text-white">{watch.title}</h2>
            <p className="mt-7 max-w-[46ch] text-lg text-ink-200">{watch.body}</p>
            <p className="mt-5 max-w-[46ch] font-display text-2xl text-gold-300">
              {watch.lender}
            </p>
          </Reveal>

          <ul className="mt-10 border-t border-white/15">
            {watch.alerts.map((alert, index) => {
              const plot = flagged[index];
              return (
                <li
                  key={alert}
                  className="flex items-center gap-4 border-b border-white/15 py-3.5 font-medium text-white"
                >
                  {/* The text is always readable; only its marker waits for the sweep. */}
                  <motion.span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-pill bg-cut-400"
                    initial={false}
                    animate={{
                      scale: inView ? [0, 1.6, 1] : 0,
                      opacity: inView ? 1 : 0,
                    }}
                    transition={plot ? when(plot) : undefined}
                  />
                  {alert}
                </li>
              );
            })}
          </ul>
        </div>

        <ScrollFade zoom={0.82} exit={false}>
          <div ref={ref}>
            <svg
              viewBox={`0 0 ${FIELD.width} ${FIELD.height}`}
              role="img"
              aria-label={watch.drawingLabel}
              fill="none"
              className="h-auto w-full overflow-visible"
            >
              <defs>
                <pattern
                  id="watch-hatch"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="10"
                    strokeWidth="3"
                    className="stroke-cut-400"
                  />
                </pattern>
              </defs>

              {PLOTS.map((plot) => (
                <polygon
                  key={plot.id}
                  points={plot.points}
                  strokeWidth="1.5"
                  className="stroke-ink-500"
                />
              ))}

              {flagged.map((plot) => (
                <motion.polygon
                  key={plot.id}
                  points={plot.points}
                  strokeWidth="3"
                  fill="url(#watch-hatch)"
                  className="stroke-cut-400"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  initial={false}
                  animate={{
                    opacity: inView ? 1 : 0,
                    scale: inView ? [1, 1.35, 1] : 1,
                  }}
                  transition={when(plot, 0.7)}
                />
              ))}

              {!reduced && (
                <motion.line
                  y1="0"
                  y2={FIELD.height}
                  strokeWidth="2"
                  className="stroke-gold-300"
                  initial={{ x1: 0, x2: 0, opacity: 0 }}
                  animate={
                    inView
                      ? { x1: FIELD.width, x2: FIELD.width, opacity: [0, 1, 1, 0] }
                      : undefined
                  }
                  transition={{ duration: SWEEP_SECONDS, ease: "linear" }}
                />
              )}
            </svg>
            <p className="mt-4 text-sm text-ink-400">{watch.note}</p>
          </div>
        </ScrollFade>
      </Container>
    </section>
  );
}
