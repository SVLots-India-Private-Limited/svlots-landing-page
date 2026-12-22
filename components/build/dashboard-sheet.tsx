"use client";

import { motion, useReducedMotion } from "motion/react";
import { dashboardSheet } from "@/content/build";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const tones = {
  cut: "bg-cut-500",
  gold: "bg-gold-500",
  ink: "bg-ink-400",
} as const;

/**
 * The owner dashboard, drawn rather than screenshotted: four figures, the
 * attention list and a weekly spend chart stacked by materials, labour and
 * expenses. It mirrors the real dashboard's layout (Build PRODUCT_SPEC §4.9c)
 * with example figures, and says so underneath.
 */
export function DashboardSheet() {
  const reduced = useReducedMotion();
  const sheet = dashboardSheet;
  const max = Math.max(...sheet.weeks.map((w) => w.materials + w.labour + w.expenses));
  const enter = (delay: number) =>
    reduced
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <figure>
      <div className="overflow-hidden rounded-card border border-white/12 bg-ink-900/80 shadow-lift backdrop-blur-md">
        {/* Window bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <p className="text-xs text-ink-400">{sheet.period}</p>
        </div>

        <div className="grid gap-5 p-5 md:p-6">
          <p className="font-display text-xl text-white">{sheet.title}</p>

          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {sheet.tiles.map((tile, index) => (
              <motion.div
                key={tile.label}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3"
                {...enter(0.2 + index * 0.08)}
              >
                <dt className="type-label text-2xs text-ink-400">{tile.label}</dt>
                <dd className="mt-1.5 font-display text-2xl text-white tabular-nums">
                  {tile.value}
                </dd>
              </motion.div>
            ))}
          </dl>

          <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
              {...enter(0.5)}
            >
              <p className="type-label text-2xs text-gold-300">{sheet.attentionTitle}</p>
              <ul className="mt-3 space-y-2.5">
                {sheet.attention.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2.5 text-sm text-ink-200"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        tones[item.tone],
                      )}
                    />
                    {item.text}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
              {...enter(0.6)}
            >
              <p className="type-label text-2xs text-ink-400">Spend by week</p>
              <div
                className="mt-4 flex h-28 items-end gap-3"
                role="img"
                aria-label="Weekly spend for four weeks, stacked by materials, labour and expenses. Example figures."
              >
                {sheet.weeks.map((week, index) => {
                  const total = week.materials + week.labour + week.expenses;
                  return (
                    <div
                      key={week.label}
                      className="flex h-full flex-1 flex-col justify-end"
                    >
                      <motion.div
                        className="flex flex-col overflow-hidden rounded-t-sm"
                        style={{ originY: 1 }}
                        initial={reduced ? false : { scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.7 + index * 0.1,
                          ease: EASE,
                        }}
                      >
                        <div
                          className="bg-ink-400"
                          style={{ height: `${(week.expenses / max) * 112}px` }}
                        />
                        <div
                          className="bg-gold-300"
                          style={{ height: `${(week.labour / max) * 112}px` }}
                        />
                        <div
                          className="bg-gold-500"
                          style={{ height: `${(week.materials / max) * 112}px` }}
                        />
                      </motion.div>
                      <span className="mt-1.5 text-center text-2xs text-ink-500">
                        {week.label}
                        <span className="sr-only">: {total}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-2xs text-ink-400">
                <li className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2 rounded-[2px] bg-gold-500" />
                  {sheet.legend.materials}
                </li>
                <li className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2 rounded-[2px] bg-gold-300" />
                  {sheet.legend.labour}
                </li>
                <li className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="size-2 rounded-[2px] bg-ink-400" />
                  {sheet.legend.expenses}
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-right text-xs text-ink-500">
        {sheet.note}
      </figcaption>
    </figure>
  );
}
