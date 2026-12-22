"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { checklists, type ModuleKey, modules } from "@/content/lifecycle";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Every module's checklists, one at a time. Choose a module, then one of its
 * lists; the items arrive and tick themselves off in order, and the counter
 * runs up with them. Built as two sets of tabs (WAI-ARIA tabs pattern, arrow
 * keys move between tabs).
 *
 */
export function Checklists() {
  const [moduleKey, setModuleKey] = useState<ModuleKey>("document");
  const [listIndex, setListIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = Boolean(useReducedMotion());
  const uid = useId();

  const lists = checklists[moduleKey];
  const list = lists[listIndex] ?? lists[0];
  const module = modules.find((item) => item.key === moduleKey) ?? modules[0];
  if (!list || !module) return null;

  const chooseModule = (key: ModuleKey) => {
    setModuleKey(key);
    setListIndex(0);
  };

  const onTabKey = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    count: number,
    choose: (next: number) => void,
  ) => {
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const back = event.key === "ArrowLeft" || event.key === "ArrowUp";
    const step = forward ? 1 : back ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + count) % count;
    choose(next);
    const tabs =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        "[role=tab]",
      );
    tabs?.[next]?.focus();
  };

  const panelKey = `${moduleKey}-${listIndex}`;
  const tick = (index: number) => (reduced ? 0 : 0.25 + index * 0.11);

  return (
    <div
      ref={ref}
      className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
    >
      {/* Modules */}
      <div
        role="tablist"
        aria-label="Modules"
        aria-orientation="vertical"
        className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {modules.map((item, index) => {
          const selected = item.key === moduleKey;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`${uid}-module-${item.key}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => chooseModule(item.key)}
              onKeyDown={(event) =>
                onTabKey(event, index, modules.length, (next) =>
                  chooseModule(modules[next]?.key ?? "document"),
                )
              }
              className={cn(
                "group relative flex shrink-0 items-baseline gap-3 rounded-card border px-4 py-3 text-left transition-colors duration-300 lg:px-5 lg:py-4",
                selected
                  ? "border-gold-500 bg-surface text-ink-900 shadow-soft"
                  : "border-transparent text-ink-500 hover:border-ink-200 hover:text-ink-800",
              )}
            >
              <span
                className={cn(
                  "font-display text-2xl tabular-nums transition-colors",
                  selected ? "text-gold-600" : "text-ink-300 group-hover:text-ink-400",
                )}
              >
                {item.number}
              </span>
              <span className="font-medium whitespace-nowrap lg:whitespace-normal">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* The list */}
      <div className="rounded-card border border-ink-200 bg-surface p-6 shadow-lift md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {lists.length > 1 ? (
            <div
              role="tablist"
              aria-label={`${module.name} checklists`}
              className="flex flex-wrap gap-2"
            >
              {lists.map((item, index) => {
                const selected = index === listIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setListIndex(index)}
                    onKeyDown={(event) =>
                      onTabKey(event, index, lists.length, setListIndex)
                    }
                    className={cn(
                      "rounded-pill border px-3.5 py-1.5 text-sm transition-colors duration-200",
                      selected
                        ? "border-ink-900 bg-ink-900 text-white"
                        : "border-ink-200 text-ink-600 hover:border-gold-500 hover:text-ink-900",
                    )}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="font-display text-2xl text-ink-900">{list.name}</p>
          )}
          <Counter
            key={panelKey}
            total={list.items.length}
            run={inView}
            reduced={reduced}
          />
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-label={`${module.name}: ${list.name}`}
          className="mt-6 min-h-[22rem]"
        >
          <AnimatePresence mode="wait">
            <motion.ul
              key={panelKey}
              className="grid gap-x-8 sm:grid-cols-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.15 } }}
            >
              {list.items.map((item, index) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-3 border-b border-ink-100 py-2.5 text-[0.95rem] text-ink-700"
                  initial={reduced ? false : { opacity: 0, x: -10 }}
                  animate={inView || reduced ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: tick(index) - 0.15, ease: EASE }}
                >
                  <Tick run={inView} delay={tick(index)} reduced={reduced} />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** A box that draws its own check mark. */
function Tick({
  run,
  delay,
  reduced,
}: {
  run: boolean;
  delay: number;
  reduced: boolean;
}) {
  const on = run || reduced;
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="none"
      className="mt-0.5 size-5 shrink-0"
    >
      <motion.rect
        x="1"
        y="1"
        width="18"
        height="18"
        rx="4"
        strokeWidth="1.5"
        initial={reduced ? false : { fillOpacity: 0 }}
        animate={on ? { fillOpacity: 1 } : {}}
        transition={reduced ? { duration: 0 } : { duration: 0.25, delay }}
        className="fill-gold-500 stroke-gold-500"
      />
      <motion.path
        d="M5.5 10.5L8.5 13.5L14.5 7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink-950"
        initial={reduced ? false : { pathLength: 0 }}
        animate={on ? { pathLength: 1 } : {}}
        transition={reduced ? { duration: 0 } : { duration: 0.3, delay: delay + 0.1 }}
      />
    </svg>
  );
}

/** The size of the list, shown once its last item has ticked. */
function Counter({
  total,
  run,
  reduced,
}: {
  total: number;
  run: boolean;
  reduced: boolean;
}) {
  return (
    <p className="text-sm text-ink-500 tabular-nums" aria-hidden="true">
      <span className="font-display text-2xl text-ink-900">
        <motion.span
          initial={reduced ? false : { opacity: 0 }}
          animate={run || reduced ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: reduced ? 0 : 0.25 + total * 0.11 }}
        >
          {total}
        </motion.span>
      </span>{" "}
      items
    </p>
  );
}
