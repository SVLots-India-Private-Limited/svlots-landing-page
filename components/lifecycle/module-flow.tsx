"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Fragment, useRef } from "react";
import { flow, gates, modules } from "@/content/lifecycle";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The life cycle at a glance: five module cards, each led by the SVLots
 * software that runs it, joined left to right by the
 * gate that closes each one, a resale-or-rent loop from the last back to the
 * fourth, and the one CRM record running under all of them.
 *
 * It assembles itself once it is in view: the cards zoom in one by one, each
 * arrow draws toward the next card, the gates fade in under the arrows, the
 * record bar grows across, and the loop draws last. On a phone it stacks.
 */
export function ModuleFlow({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = Boolean(useReducedMotion());
  const show = inView || reduced;
  const dark = tone === "dark";

  const t = (delay: number, duration = 0.6) =>
    reduced ? { duration: 0 } : { duration, delay, ease: EASE };
  const cardDelay = (index: number) => 0.1 + index * 0.28;

  const card = cn(
    "relative rounded-card border p-4 text-left transition-colors duration-300 lg:p-5",
    dark
      ? "border-white/15 bg-ink-900/70 backdrop-blur-sm hover:border-gold-400/60"
      : "border-ink-200 bg-surface shadow-soft hover:border-gold-500",
  );
  const muted = dark ? "text-ink-400" : "text-ink-500";

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      role="img"
      aria-label={flow.label}
    >
      {/* ── Desktop: a row, with the loop above and the record below ───────── */}
      <div aria-hidden="true" className="hidden lg:block">
        {/* Resale or rent: from Module 5 back to Module 4. The grid below has
            five 1fr cards and four 2.5rem arrows, so card 4's centre sits at
            70% of the cards' share plus 7.5rem, and card 5's at 90% plus 10rem. */}
        <div className="relative h-12">
          <motion.div
            className={cn(
              "absolute top-3 bottom-0 left-[calc((100%_-_10rem)*0.7_+_7.5rem)] right-[calc((100%_-_10rem)*0.1)] rounded-t-md border-x border-t border-dashed",
              dark ? "border-gold-400" : "border-gold-600",
            )}
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: show ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)" }}
            transition={t(2.4, 1)}
          />
          <motion.span
            className={cn(
              "absolute top-3 left-[calc((100%_-_10rem)*0.8_+_8.75rem)] -translate-x-1/2 -translate-y-1/2 px-2 text-xs font-medium whitespace-nowrap",
              dark ? "bg-ink-950 text-gold-300" : "bg-surface-warm text-gold-700",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: show ? 1 : 0 }}
            transition={t(2.9)}
          >
            {flow.loop}
          </motion.span>
          <motion.span
            className={cn(
              "absolute bottom-0 left-[calc((100%_-_10rem)*0.7_+_7.5rem)] size-0 -translate-x-1/2 translate-y-full border-x-[5px] border-t-[7px] border-x-transparent",
              dark ? "border-t-gold-400" : "border-t-gold-600",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: show ? 1 : 0 }}
            transition={t(3.3, 0.3)}
          />
        </div>

        <div className="grid grid-cols-[1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr] items-stretch">
          {modules.map((module, index) => (
            <Fragment key={module.key}>
              <motion.div
                className={card}
                initial={{ opacity: 0, scale: 0.86, y: 18 }}
                animate={show ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={t(cardDelay(index), 0.7)}
              >
                <p
                  className={cn(
                    "font-display text-3xl tabular-nums",
                    dark ? "text-gold-400" : "text-gold-600",
                  )}
                >
                  {module.number}
                </p>
                <p
                  className={cn(
                    "mt-2 text-lg font-medium leading-snug",
                    dark ? "text-white" : "text-ink-900",
                  )}
                >
                  {module.name}
                </p>
                <p className={cn("mt-1.5 text-sm leading-snug", muted)}>{module.via}</p>
              </motion.div>
              {index < modules.length - 1 && (
                <div className="relative flex items-center">
                  <motion.span
                    className={cn(
                      "h-px flex-1 origin-left",
                      dark ? "bg-white/40" : "bg-ink-300",
                    )}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: show ? 1 : 0 }}
                    transition={t(cardDelay(index) + 0.35, 0.4)}
                  />
                  <motion.span
                    className={cn(
                      "size-0 border-y-[5px] border-l-[7px] border-y-transparent",
                      dark ? "border-l-white/60" : "border-l-ink-400",
                    )}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: show ? 1 : 0 }}
                    transition={t(cardDelay(index) + 0.7, 0.2)}
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        {/* Drop lines, with each gate between them. */}
        <div className="grid h-14 grid-cols-[1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr]">
          {modules.map((module, index) => (
            <Fragment key={module.key}>
              <div className="flex justify-center">
                <motion.span
                  className={cn(
                    "h-full origin-top border-l border-dashed",
                    dark ? "border-white/30" : "border-ink-300",
                  )}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: show ? 1 : 0 }}
                  transition={t(1.8 + index * 0.06, 0.4)}
                />
              </div>
              {index < gates.length && (
                <div className="relative">
                  <motion.span
                    className={cn(
                      "absolute top-3 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap",
                      muted,
                    )}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: show ? 1 : 0, y: show ? 0 : -6 }}
                    transition={t(cardDelay(index) + 0.6)}
                  >
                    {gates[index]}
                  </motion.span>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      {/* ── Phone and tablet: a column, a gate between each pair ───────────── */}
      <ol aria-hidden="true" className="space-y-0 lg:hidden">
        {modules.map((module, index) => (
          <li key={module.key}>
            <motion.div
              className={card}
              initial={{ opacity: 0, x: -16 }}
              animate={show ? { opacity: 1, x: 0 } : {}}
              transition={t(0.1 + index * 0.15)}
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={cn(
                    "font-display text-3xl tabular-nums",
                    dark ? "text-gold-400" : "text-gold-600",
                  )}
                >
                  {module.number}
                </span>
                <span>
                  <span
                    className={cn(
                      "block font-medium",
                      dark ? "text-white" : "text-ink-900",
                    )}
                  >
                    {module.name}
                  </span>
                  <span className={cn("block text-sm", muted)}>{module.via}</span>
                </span>
              </div>
            </motion.div>
            {index < gates.length && (
              <div className={cn("flex items-center gap-3 py-2.5 pl-7 text-xs", muted)}>
                <span
                  className={cn(
                    "h-6 border-l",
                    dark ? "border-white/30" : "border-ink-300",
                  )}
                />
                {gates[index]}
              </div>
            )}
          </li>
        ))}
        <li
          className={cn("pt-2.5 pl-7 text-xs", dark ? "text-gold-300" : "text-gold-700")}
        >
          {flow.loop}: back to Module 4
        </li>
      </ol>

      {/* ── The record, under everything ───────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className={cn(
          "mt-5 origin-left rounded-card border px-5 py-4 text-center text-sm font-medium lg:mt-0",
          dark
            ? "border-gold-400/50 bg-gold-500/10 text-gold-200"
            : "border-gold-500/60 bg-gold-100 text-ink-900",
        )}
        initial={{ scaleX: 0.2, opacity: 0 }}
        animate={{ scaleX: show ? 1 : 0.2, opacity: show ? 1 : 0 }}
        transition={t(1.7, 0.9)}
      >
        {flow.record}
      </motion.div>
    </div>
  );
}
