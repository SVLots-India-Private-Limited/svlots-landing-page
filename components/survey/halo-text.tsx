import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type HaloTextProps = Omit<SVGProps<SVGTextElement>, "fill" | "stroke" | "strokeWidth"> & {
  /** Tailwind stroke class for the outline behind the letters, e.g. "stroke-ink-950". */
  halo: string;
  /** Outline width in drawing units. */
  haloWidth: number;
  /** Tailwind fill class for the letters themselves, e.g. "fill-white". */
  fillClassName: string;
};

/**
 * Lettering that knocks out the linework behind it.
 *
 * Drawn as two stacked copies, an outline underneath and the plain letters on
 * top, instead of `paint-order: stroke`. Some mobile browsers (Samsung
 * Internet among them) ignore paint-order on SVG text and paint the outline
 * over the letters, which smears them.
 */
export function HaloText({
  halo,
  haloWidth,
  fillClassName,
  className,
  children,
  ...text
}: HaloTextProps) {
  return (
    <>
      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: SVG text is never focusable; the outline copy must not be read twice. */}
      <text
        {...text}
        aria-hidden="true"
        fill="none"
        strokeWidth={haloWidth}
        strokeLinejoin="round"
        className={cn(className, halo)}
      >
        {children}
      </text>
      <text {...text} className={cn(className, fillClassName)}>
        {children}
      </text>
    </>
  );
}
