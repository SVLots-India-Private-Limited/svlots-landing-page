"use client";

import { HaloText } from "@/components/survey/halo-text";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { exampleParcel } from "@/content/home";
import { cn } from "@/lib/utils";
import {
  type Camera,
  HOME,
  MEASURED,
  MISMATCH,
  measuredSides,
  RECORD,
  ROAD,
  SHEET,
  STREAM,
  STREAM_BUFFER_WIDTH,
  toPath,
  toPoints,
  viewBoxOf,
} from "./geometry";

/**
 * Which parts of the example parcel are on the sheet. The drawing animates
 * between any two sets, so the hero can play them as a timeline.
 */
export type ParcelLayers = {
  /** The boundary as the papers describe it (dashed: not yet verified). */
  record?: boolean;
  /** The boundary as measured (solid), with its stones. */
  measured?: boolean;
  /** Side lengths lettered along the measured boundary. */
  dimensions?: boolean;
  surveyNo?: boolean;
  road?: boolean;
  stream?: boolean;
  /** The strip that is on record but not on the ground. */
  mismatch?: boolean;
  /** The instrument crosshair walking the corners. */
  traverse?: boolean;
  usable?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const SIDES = measuredSides();
/** Lettering that crosses linework knocks the lines out behind it. */
const KNOCKOUT = "stroke-ink-950";

export function ParcelDrawing({
  layers,
  label,
  camera = HOME,
  className,
}: {
  layers: ParcelLayers;
  /** What the drawing shows, for people who cannot see it. */
  label: string;
  /** Where the drawing is looking. Changing it zooms and pans the sheet. */
  camera?: Camera;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `parcel-${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  const timing = (duration = 0.9, delay = 0) =>
    reduced ? { duration: 0 } : { duration, delay, ease: EASE };
  const fade = (on: boolean | undefined, duration = 0.5, delay = 0) => ({
    animate: { opacity: on ? 1 : 0 },
    transition: timing(duration, on ? delay : 0),
  });
  const draw = (on: boolean | undefined, duration = 1.2, delay = 0) => ({
    animate: { pathLength: on ? 1 : 0, opacity: on ? 1 : 0 },
    transition: {
      pathLength: timing(duration, on ? delay : 0),
      opacity: timing(0.2, on ? delay : 0),
    },
  });
  const maskRegion = {
    maskUnits: "userSpaceOnUse" as const,
    x: 0,
    y: 0,
    width: SHEET.width + 100,
    height: SHEET.height + 40,
  };

  return (
    <motion.svg
      viewBox={viewBoxOf(camera)}
      role="img"
      aria-label={label}
      fill="none"
      className={cn("overflow-visible text-white", className)}
      initial={false}
      animate={{ viewBox: viewBoxOf(camera) }}
      transition={timing(1.1)}
    >
      <defs>
        <pattern
          id={id("hatch-cut")}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="9"
            strokeWidth="2.4"
            className="stroke-cut-400 max-sm:[stroke-width:1.5px]"
          />
        </pattern>
        <pattern
          id={id("hatch-usable")}
          width="11"
          height="11"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="11"
            strokeWidth="3.4"
            className="stroke-gold-400 max-sm:[stroke-width:2px] max-sm:opacity-80"
          />
        </pattern>
        <clipPath id={id("clip-measured")}>
          <polygon points={toPoints(MEASURED)} />
        </clipPath>
        {/* The measured parcel, less the road cut and the stream buffer. */}
        <mask id={id("mask-usable")} {...maskRegion}>
          <polygon points={toPoints(MEASURED)} fill="white" />
          <polygon points={toPoints(ROAD.cut)} fill="black" />
          <path d={STREAM} stroke="black" strokeWidth={STREAM_BUFFER_WIDTH} />
        </mask>
        {/* A dashed line cannot be drawn with pathLength, so a solid stroke in
            a mask uncovers it instead. */}
        <mask id={id("mask-record")} {...maskRegion}>
          <motion.path
            d={toPath(RECORD)}
            stroke="white"
            strokeWidth="10"
            initial={false}
            {...draw(layers.record, 1)}
          />
        </mask>
      </defs>

      <g>
        {/* ── Road right of way ─────────────────────────────────────────── */}
        <motion.g initial={false} {...fade(layers.road, 0.6)}>
          <polygon points={toPoints(ROAD.band)} className="fill-cut-400/12" />
          <polygon points={toPoints(ROAD.cut)} fill={url("hatch-cut")} />
          <text
            x="128"
            y="54"
            fontSize="15"
            transform={`rotate(${ROAD.angle} 128 54)`}
            className="type-label fill-cut-300"
          >
            Road right of way
          </text>
        </motion.g>
        {ROAD.edges.map(([x1, y1, x2, y2], index) => (
          <motion.line
            key={`${x1}-${y1}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth="2"
            className="stroke-cut-400"
            initial={false}
            {...draw(layers.road, 0.8, index * 0.1)}
          />
        ))}
        <motion.line
          x1={ROAD.centre[0]}
          y1={ROAD.centre[1]}
          x2={ROAD.centre[2]}
          y2={ROAD.centre[3]}
          strokeWidth="1.5"
          strokeDasharray="14 10"
          className="stroke-cut-300"
          initial={false}
          {...fade(layers.road, 0.5, 0.5)}
        />

        {/* ── Stream and its buffer ─────────────────────────────────────── */}
        <motion.g
          clipPath={url("clip-measured")}
          initial={false}
          {...fade(layers.stream, 0.7, 0.4)}
        >
          <path
            d={STREAM}
            strokeWidth={STREAM_BUFFER_WIDTH}
            className="stroke-water-400/22"
          />
        </motion.g>
        <motion.path
          d={STREAM}
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-water-400"
          initial={false}
          {...draw(layers.stream, 1.1)}
        />
        <motion.text
          x="574"
          y="646"
          fontSize="15"
          className="type-label fill-water-400"
          initial={false}
          {...fade(layers.stream, 0.5, 0.6)}
        >
          Stream and buffer
        </motion.text>

        {/* ── What is on record but not on the ground ───────────────────── */}
        <motion.g initial={false} {...fade(layers.mismatch, 0.6)}>
          <polygon points={toPoints(MISMATCH)} fill={url("hatch-cut")} />
          <HaloText
            x="742"
            y="372"
            fontSize="40"
            textAnchor="end"
            halo={KNOCKOUT}
            haloWidth={8}
            className="type-measure"
            fillClassName="fill-cut-300"
          >
            {(exampleParcel.recordAcres - exampleParcel.measuredAcres).toFixed(2)} ac
          </HaloText>
          <HaloText
            x="742"
            y="402"
            fontSize="22"
            textAnchor="end"
            halo={KNOCKOUT}
            haloWidth={8}
            className="font-medium"
            fillClassName="fill-white"
          >
            unaccounted for
          </HaloText>
        </motion.g>

        {/* ── Usable area ───────────────────────────────────────────────── */}
        <motion.g mask={url("mask-usable")} initial={false} {...fade(layers.usable, 0.8)}>
          <rect
            width={SHEET.width + 100}
            height={SHEET.height + 40}
            fill={url("hatch-usable")}
          />
        </motion.g>

        {/* ── Recorded boundary: dashed, because nobody has verified it ─── */}
        <g mask={url("mask-record")}>
          <path
            d={toPath(RECORD)}
            strokeWidth="2"
            strokeDasharray="11 8"
            className="stroke-white/75"
          />
        </g>

        {/* ── Measured boundary: solid ──────────────────────────────────── */}
        <motion.path
          d={toPath(MEASURED)}
          strokeWidth="3.5"
          strokeLinejoin="miter"
          className="stroke-white"
          initial={false}
          {...draw(layers.measured, 1.3)}
        />
        {MEASURED.map(([x, y], index) => (
          <motion.rect
            key={`${x}-${y}`}
            x={x - 7}
            y={y - 7}
            width="14"
            height="14"
            className="fill-white"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={false}
            animate={{
              opacity: layers.measured ? 1 : 0,
              scale: layers.measured ? 1 : 0.2,
            }}
            transition={timing(0.35, layers.measured ? index * 0.2 : 0)}
          />
        ))}
        {SIDES.map((side, index) => (
          <motion.g
            key={`${side.at[0]}-${side.at[1]}`}
            initial={false}
            {...fade(layers.dimensions, 0.4, 0.2 + index * 0.2)}
          >
            <HaloText
              x={side.at[0]}
              y={side.at[1]}
              fontSize="21"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${side.angle} ${side.at[0]} ${side.at[1]})`}
              halo={KNOCKOUT}
              haloWidth={9}
              className="type-measure"
              fillClassName="fill-white"
            >
              {side.metres.toFixed(1)} m
            </HaloText>
          </motion.g>
        ))}

        {/* ── Lettering inside the parcel ───────────────────────────────── */}
        <motion.g initial={false} {...fade(layers.surveyNo, 0.5, 0.3)}>
          <HaloText
            x="236"
            y="232"
            fontSize="27"
            halo={KNOCKOUT}
            haloWidth={9}
            className="font-semibold"
            fillClassName="fill-white"
          >
            {exampleParcel.surveyNo}
          </HaloText>
        </motion.g>

        <motion.g initial={false} {...fade(layers.usable, 0.5, 0.3)}>
          <rect x="330" y="352" width="296" height="100" className="fill-ink-950" />
          <text
            x="478"
            y="404"
            fontSize="46"
            textAnchor="middle"
            className="type-measure fill-gold-300"
          >
            {exampleParcel.usableAcres.toFixed(2)} ac
          </text>
          <text
            x="478"
            y="434"
            fontSize="15"
            textAnchor="middle"
            className="type-label fill-white"
          >
            Usable
          </text>
        </motion.g>
      </g>

      {/* ── Instrument crosshair walking the corners ────────────────────── */}
      {layers.traverse && !reduced && (
        <motion.g
          className="stroke-gold-300"
          strokeWidth="2"
          initial={{ x: MEASURED[0]?.[0], y: MEASURED[0]?.[1], opacity: 0 }}
          animate={{
            x: [...MEASURED.map(([x]) => x), MEASURED[0]?.[0] ?? 0],
            y: [...MEASURED.map(([, y]) => y), MEASURED[0]?.[1] ?? 0],
            opacity: [1, 1, 1, 1, 1, 1, 0],
          }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <circle r="17" />
          <path d="M-30 0H-8M8 0H30M0 -30V-8M0 8V30" />
        </motion.g>
      )}
    </motion.svg>
  );
}
