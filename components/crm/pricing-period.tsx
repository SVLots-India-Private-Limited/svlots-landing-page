"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

type Period = "monthly" | "annual";

/**
 * Monthly / annual switch for the plan grid. The cards stay server-rendered
 * with both prices in the markup; this only sets `data-period` on the wrapper,
 * and the cards show one price or the other with `group-data-[period=…]/pricing`.
 * Without JavaScript the monthly prices show.
 */
export function PricingPeriod({
  annualLabel,
  children,
}: {
  annualLabel: string;
  children: ReactNode;
}) {
  const [period, setPeriod] = useState<Period>("monthly");

  const options: { value: Period; label: string }[] = [
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: annualLabel },
  ];

  return (
    <div data-period={period} className="group/pricing">
      <fieldset className="mx-auto mt-10 inline-flex rounded-pill border border-white/15 bg-white/[0.04] p-1">
        <legend className="sr-only">Show prices</legend>
        {options.map((option) => {
          const active = period === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setPeriod(option.value)}
              className={cn(
                "h-10 rounded-pill px-5 text-sm font-medium transition-colors duration-300 ease-brand focus-visible:outline-gold-300",
                active ? "bg-gold-500 text-ink-950" : "text-ink-300 hover:text-white",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </fieldset>
      {children}
    </div>
  );
}
