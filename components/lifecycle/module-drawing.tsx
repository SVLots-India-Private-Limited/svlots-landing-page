"use client";

import { HaloText } from "@/components/survey/halo-text";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { useChapterActive } from "@/components/motion/scroll-chapters";
import {
  CENTROID,
  MEASURED,
  MISMATCH,
  RECORD,
  ROAD,
  SHEET,
  STREAM,
  STREAM_BUFFER_WIDTH,
  toPath,
  toPoints,
  viewBoxOf,
} from "@/components/survey/geometry";
import {
  LAYOUT,
  layoutCounts,
  OWNER_PLOT,
  type Plot,
  type PlotState,
} from "@/components/survey/layout-plan";
import { drawingLabels, type ModuleKey, stageCards } from "@/content/lifecycle";
import { exampleParcel } from "@/content/home";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Road progress while the layout is developed; the card quotes 62%. */
const ROAD_PROGRESS = [1, 0.62] as const;

const SALE_ORDER: PlotState[] = ["sold", "booked", "reserved", "available"];

const saleFill: Record<PlotState, string> = {
  sold: "fill-ink-800 stroke-ink-800",
  booked: "fill-gold-500 stroke-gold-600",
  reserved: "fill-gold-200 stroke-gold-500",
  available: "fill-surface stroke-ink-400",
};

const saleSwatch: Record<PlotState, string> = {
  sold: "border-ink-800 bg-ink-800",
  booked: "border-gold-600 bg-gold-500",
  reserved: "border-gold-500 bg-gold-200",
  available: "border-ink-400 bg-surface",
};

/**
 * The example parcel at each module of its life. All five stages share one
 * sheet, so when ScrollChapters cross-fades between them the parcel holds
 * still and only what is drawn on it changes: the papers' boundary, the
 * survey and plan, the roads going in, the plots selling, one owner's plot
 * under care.
 */
export function ModuleDrawing({ stage }: { stage: ModuleKey }) {
  const active = useChapterActive();
  const reduced = Boolean(useReducedMotion());
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `module-${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const on = active || reduced;

  const timing = (duration: number, delay = 0) =>
    reduced ? { duration: 0 } : { duration, delay, ease: EASE };
  const fadeIn = (delay = 0, duration = 0.6) => ({
    initial: { opacity: 0 },
    animate: { opacity: on ? 1 : 0 },
    transition: timing(duration, delay),
  });

  const surveyed = stage !== "document";
  const layoutStage = stage !== "document";

  return (
    <figure className="relative">
      <svg
        viewBox={viewBoxOf()}
        role="img"
        aria-label={drawingLabels[stage]}
        fill="none"
        className="h-auto w-full overflow-visible"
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
              strokeWidth="2"
              className="stroke-cut-300"
            />
          </pattern>
          <pattern
            id={id("hatch-usable")}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="12"
              strokeWidth="3"
              className="stroke-gold-200"
            />
          </pattern>
          <clipPath id={id("clip-measured")}>
            <polygon points={toPoints(MEASURED)} />
          </clipPath>
          <mask
            id={id("mask-usable")}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={SHEET.width}
            height={SHEET.height}
          >
            <polygon points={toPoints(MEASURED)} fill="white" />
            <polygon points={toPoints(ROAD.cut)} fill="black" />
            <path d={STREAM} stroke="black" strokeWidth={STREAM_BUFFER_WIDTH} />
          </mask>
        </defs>

        {/* ── Document: the parcel as the papers describe it ──────────────── */}
        {stage === "document" && (
          <>
            <motion.path
              d={toPath(RECORD)}
              strokeWidth="2.4"
              strokeDasharray="10 8"
              className="stroke-ink-700"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ pathLength: timing(1.6), opacity: timing(0.2) }}
            />
            <motion.polygon
              points={toPoints(RECORD)}
              className="fill-ink-100/70"
              {...fadeIn(0.9)}
            />
            <motion.g {...fadeIn(1.1)}>
              <text
                x={CENTROID[0] + 40}
                y={CENTROID[1] + 60}
                textAnchor="middle"
                fontSize="44"
                className="fill-ink-900 font-display"
              >
                {exampleParcel.surveyNo}
              </text>
              <text
                x={CENTROID[0] + 40}
                y={CENTROID[1] + 98}
                textAnchor="middle"
                fontSize="16"
                className="type-label fill-gold-700"
              >
                As the papers describe it
              </text>
            </motion.g>
            {/* Paper sheets arriving into the file, one per checklist item. */}
            {Array.from({ length: 9 }, (_, index) => {
              // Above the survey number, inside the recorded line and clear of
              // the figures card at the lower left.
              const x = 300 + (index % 5) * 88;
              const y = index < 5 ? 180 : 255;
              const missing = index === 6;
              const unclear = index === 8;
              return (
                <motion.g
                  key={`sheet-${x}-${y}`}
                  initial={{ opacity: 0, y: -30 }}
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : -30 }}
                  transition={timing(0.5, 1.3 + index * 0.08)}
                >
                  <path
                    d={`M${x} ${y}H${x + 40}L${x + 52} ${y + 12}V${y + 60}H${x}Z`}
                    strokeWidth="1.6"
                    strokeDasharray={missing ? "5 4" : undefined}
                    className={cn(
                      missing
                        ? "fill-surface-warm stroke-cut-500"
                        : unclear
                          ? "fill-gold-100 stroke-gold-600"
                          : "fill-surface stroke-ink-600",
                    )}
                  />
                  {!missing && (
                    <path
                      d={`M${x + 9} ${y + 24}H${x + 42}M${x + 9} ${y + 34}H${x + 42}M${x + 9} ${y + 44}H${x + 30}`}
                      strokeWidth="1.4"
                      className="stroke-ink-300"
                    />
                  )}
                  {missing && (
                    <text
                      x={x + 26}
                      y={y + 40}
                      textAnchor="middle"
                      fontSize="22"
                      className="fill-cut-500 font-display"
                    >
                      ?
                    </text>
                  )}
                </motion.g>
              );
            })}
          </>
        )}

        {/* ── From the survey on: road, stream, measured boundary ──────────── */}
        {surveyed && (
          <>
            <polygon points={toPoints(ROAD.band)} className="fill-cut-400/10" />
            <polygon points={toPoints(ROAD.cut)} fill={url("hatch-cut")} />
            {ROAD.edges.map(([x1, y1, x2, y2]) => (
              <line
                key={`${x1}-${y1}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth="1.6"
                className="stroke-cut-400"
              />
            ))}
            <g clipPath={url("clip-measured")}>
              <path
                d={STREAM}
                strokeWidth={STREAM_BUFFER_WIDTH}
                strokeLinecap="round"
                className="stroke-water-400/20"
              />
            </g>
            <path d={STREAM} strokeWidth="3" className="stroke-water-500" />
          </>
        )}

        {/* ── Planning: the record compared, the usable land, the plan ──── */}
        {stage === "planning" && (
          <>
            <motion.path
              d={toPath(RECORD)}
              strokeWidth="1.6"
              strokeDasharray="8 6"
              className="stroke-ink-400"
              {...fadeIn(0.1)}
            />
            <motion.polygon
              points={toPoints(MISMATCH)}
              className="fill-cut-400/15 stroke-cut-500"
              strokeWidth="1.6"
              strokeDasharray="6 5"
              {...fadeIn(0.4)}
            />
            <motion.rect
              x="0"
              y="0"
              width={SHEET.width}
              height={SHEET.height}
              mask={url("mask-usable")}
              fill={url("hatch-usable")}
              {...fadeIn(0.6, 0.9)}
            />
          </>
        )}

        {/* ── The layout: internal roads ───────────────────────────────────── */}
        {layoutStage &&
          LAYOUT.roads.map((road, index) => {
            const length = road.x2 - road.x1;
            const planned = stage === "planning";
            const building = stage === "development";
            return (
              <motion.g
                key={road.y}
                {...(planned ? fadeIn(1 + index * 0.2) : { initial: false })}
              >
                <rect
                  x={road.x1}
                  y={road.y}
                  width={length}
                  height={road.height}
                  strokeWidth="1.2"
                  strokeDasharray={planned ? "6 5" : undefined}
                  className={cn(
                    planned
                      ? "fill-transparent stroke-ink-400"
                      : building
                        ? "fill-ink-100 stroke-ink-300"
                        : "fill-ink-700 stroke-ink-700",
                  )}
                />
                {building && (
                  <motion.rect
                    x={road.x1}
                    y={road.y}
                    height={road.height}
                    className="fill-ink-700"
                    initial={{ width: 0 }}
                    animate={{ width: on ? length * (ROAD_PROGRESS[index] ?? 0) : 0 }}
                    transition={timing(1.4, 0.3 + index * 0.35)}
                  />
                )}
                <line
                  x1={road.x1 + 6}
                  y1={road.y + road.height / 2}
                  x2={road.x2 - 6}
                  y2={road.y + road.height / 2}
                  strokeWidth="1.2"
                  strokeDasharray="10 8"
                  className={planned ? "stroke-ink-300" : "stroke-gold-300"}
                />
                <HaloText
                  x={road.x1 - 10}
                  y={road.y + road.height / 2 + 5}
                  textAnchor="end"
                  fontSize="14"
                  halo="stroke-surface-warm"
                  haloWidth={5}
                  className="type-label"
                  fillClassName="fill-ink-500"
                >
                  {`Road ${index + 1}`}
                </HaloText>
              </motion.g>
            );
          })}

        {/* ── The layout: plots ────────────────────────────────────────────── */}
        {layoutStage &&
          LAYOUT.plots.map((plot, index) => (
            <PlotMark
              key={plot.id}
              plot={plot}
              stage={stage}
              on={on}
              delay={reduced ? 0 : 0.2 + index * 0.022}
              reduced={reduced}
            />
          ))}

        {/* ── Maintain: one owner's plot, watched ──────────────────────────── */}
        {stage === "maintain" && (
          <OwnerWatch plot={OWNER_PLOT} on={on} reduced={reduced} />
        )}

        {surveyed && (
          <>
            <path d={toPath(MEASURED)} strokeWidth="3" className="stroke-ink-800" />
            {MEASURED.map(([x, y]) => (
              <rect
                key={`${x}-${y}`}
                x={x - 5}
                y={y - 5}
                width="10"
                height="10"
                className="fill-surface-warm stroke-ink-800"
                strokeWidth="2"
              />
            ))}
          </>
        )}
      </svg>

      <StageCard stage={stage} on={on} reduced={reduced} />
    </figure>
  );
}

function PlotMark({
  plot,
  stage,
  on,
  delay,
  reduced,
}: {
  plot: Plot;
  stage: Exclude<ModuleKey, "document">;
  on: boolean;
  delay: number;
  reduced: boolean;
}) {
  const { x, y, width, height } = plot;
  const appear = {
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: on ? 1 : 0, scale: on ? 1 : 0.6 },
    transition: reduced ? { duration: 0 } : { duration: 0.45, delay, ease: EASE },
    style: { transformBox: "fill-box" as const, transformOrigin: "center" },
  };

  if (stage === "planning") {
    return (
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="2"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        className="fill-surface/60 stroke-ink-500"
        {...appear}
        transition={
          reduced ? { duration: 0 } : { duration: 0.45, delay: delay + 1, ease: EASE }
        }
      />
    );
  }

  if (stage === "development") {
    // Pegged: a solid outline and a stone at each front corner.
    return (
      <motion.g {...appear}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx="2"
          strokeWidth="1.4"
          className="fill-surface stroke-ink-600"
        />
        <rect x={x - 2} y={y - 2} width="5" height="5" className="fill-gold-600" />
        <rect
          x={x + width - 3}
          y={y - 2}
          width="5"
          height="5"
          className="fill-gold-600"
        />
      </motion.g>
    );
  }

  if (stage === "sales") {
    return (
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="2"
        strokeWidth="1.4"
        className={saleFill[plot.sale]}
        {...appear}
      />
    );
  }

  // Maintain: every plot is handed over; homes go up on those sold first.
  const inset = 9;
  const house = {
    x: x + inset,
    y: y + inset,
    w: width - inset * 2,
    h: height - inset * 2,
  };
  const owner = plot.id === OWNER_PLOT.id;

  return (
    <motion.g {...appear}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="2"
        strokeWidth={owner ? 2.4 : 1.2}
        className={
          owner ? "fill-gold-100 stroke-gold-600" : "fill-surface stroke-ink-300"
        }
      />
      {plot.sale === "sold" && plot.build === "done" && (
        <>
          <rect
            x={house.x}
            y={house.y}
            width={house.w}
            height={house.h}
            className="fill-ink-700"
          />
          <path
            d={`M${house.x} ${house.y} L${house.x + house.w / 2} ${house.y + house.h / 2} L${house.x + house.w} ${house.y} M${house.x + house.w / 2} ${house.y + house.h / 2} L${house.x + house.w / 2} ${house.y + house.h}`}
            strokeWidth="1.2"
            className="stroke-ink-500"
          />
        </>
      )}
      {plot.sale === "sold" && plot.build === "inProgress" && (
        <>
          <rect
            x={house.x}
            y={house.y}
            width={house.w}
            height={house.h}
            strokeWidth="1.3"
            strokeDasharray="4 3"
            className="stroke-ink-600"
          />
          <motion.rect
            x={house.x}
            width={house.w}
            className="fill-ink-300"
            initial={{ height: 0, y: house.y + house.h }}
            animate={{
              height: on ? house.h * plot.progress : 0,
              y: on ? house.y + house.h * (1 - plot.progress) : house.y + house.h,
            }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.9, delay: delay + 0.3, ease: EASE }
            }
          />
        </>
      )}
    </motion.g>
  );
}

/** Rings pulsing out from the owner's plot: it is being kept under watch. */
function OwnerWatch({
  plot,
  on,
  reduced,
}: {
  plot: Plot;
  on: boolean;
  reduced: boolean;
}) {
  const cx = plot.x + plot.width / 2;
  const cy = plot.y + plot.height / 2;
  return (
    <g>
      {!reduced &&
        [0, 1, 2].map((ring) => (
          <motion.circle
            key={ring}
            cx={cx}
            cy={cy}
            r="34"
            strokeWidth="2"
            className="stroke-gold-500"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={on ? { scale: [0.6, 2.6], opacity: [0.7, 0] } : { opacity: 0 }}
            transition={{
              duration: 2.4,
              delay: 1.2 + ring * 0.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeOut",
            }}
          />
        ))}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
        transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 1.1, ease: EASE }}
      >
        <HaloText
          x={cx}
          y={plot.y - 14}
          textAnchor="middle"
          fontSize="15"
          halo="stroke-surface-warm"
          haloWidth={6}
          className="type-label"
          fillClassName="fill-gold-700"
        >
          Plot 14
        </HaloText>
      </motion.g>
    </g>
  );
}

/** The figures for each stage, set as a small sheet beside the drawing. */
function StageCard({
  stage,
  on,
  reduced,
}: {
  stage: ModuleKey;
  on: boolean;
  reduced: boolean;
}) {
  const card = stageCards[stage];
  const rows =
    stage === "sales"
      ? SALE_ORDER.map((state) => ({
          label: stageCards.sales.states[state],
          value: String(layoutCounts.sale[state]),
          swatch: state,
        }))
      : "rows" in card
        ? card.rows
        : [];
  const place =
    stage === "sales"
      ? `${layoutCounts.total} plots · ${layoutCounts.roads} roads`
      : "place" in card
        ? card.place
        : "";

  return (
    <motion.figcaption
      className="mt-4 w-full rounded-card border border-ink-200 bg-surface/95 p-4 shadow-lift backdrop-blur-sm sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-64"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 16 }}
      transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.9, ease: EASE }}
    >
      <p className="type-label text-2xs text-gold-700">{card.title}</p>
      <p className="mt-1 text-sm font-medium text-ink-900">{place}</p>
      <dl className="mt-3 divide-y divide-ink-100 border-t border-ink-100">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-1.5">
            <dt className="flex items-center gap-2 text-sm whitespace-nowrap text-ink-600">
              {"swatch" in row && (
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 rounded-[2px] border", saleSwatch[row.swatch])}
                />
              )}
              {row.label}
            </dt>
            <dd className="font-medium whitespace-nowrap text-ink-900 tabular-nums">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </motion.figcaption>
  );
}
