import { cn } from "@/lib/utils";

/**
 * The arrow on a drawing's dimension line: a witness tick, a line and a head.
 * Inside a `group` it lengthens on hover, the way a dimension is pulled out.
 */
export function DimensionArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 12"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={cn(
        "h-3 w-8 origin-left transition-transform duration-300 ease-brand group-hover:scale-x-125",
        className,
      )}
    >
      <path d="M1 1V11M1 6H32M27 2L32 6L27 10" />
    </svg>
  );
}
