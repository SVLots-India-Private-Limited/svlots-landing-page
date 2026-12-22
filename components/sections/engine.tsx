"use client";

import { type MotionValue, motion, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { DepthField } from "@/components/motion/depth-field";
import { fullRange } from "@/components/motion/scroll-range";
import { ScrollScene, useSceneProgress } from "@/components/motion/scroll-scene";
import { settle } from "@/components/survey/geometry";
import { Container } from "@/components/ui/section";
import { engine, exampleParcel, type GraphNode } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * The engine, as one camera flight. The stage is pinned while the visitor
 * scrolls, and the scroll position is the camera: it flies into a survey
 * number, arrives among the property's documents, watches every pair of them
 * being compared, passes through into the property graph, then pulls back to
 * the answer. Nothing here describes a procedure; it shows the software
 * working.
 *
 * Under reduced motion the flight is replaced by the same four statements and
 * the finished graph, laid out as an ordinary section.
 */

const SIZE = 800;
const CENTRE = SIZE / 2;

/* ── Geometry ─────────────────────────────────────────────────────────────── */

/**
 * A point on a ring, clockwise from the top. Every value is settled, because
 * the server and the browser can disagree on the last digit of a cosine.
 */
const onRing = (index: number, count: number, radius: number) => {
  const angle = (-90 + (360 / count) * index) * (Math.PI / 180);
  const cos = settle(Math.cos(angle));
  const sin = settle(Math.sin(angle));
  return { x: settle(CENTRE + radius * cos), y: settle(CENTRE + radius * sin), cos, sin };
};

const DOCUMENTS = engine.documents.map((document, index) => ({
  ...document,
  ...onRing(index, engine.documents.length, 215),
}));

/** Every pair of documents: n(n-1)/2 of them, as one path. */
const PAIRS = DOCUMENTS.flatMap((a, i) => DOCUMENTS.slice(i + 1).map((b) => [a, b]));
const PAIR_COUNT = PAIRS.length;
const PAIRS_PATH = PAIRS.map(
  ([a, b]) =>
    `M${a?.x.toFixed(1)} ${a?.y.toFixed(1)}L${b?.x.toFixed(1)} ${b?.y.toFixed(1)}`,
).join("");

const NODES = engine.graph.nodes.map((node, index) => ({
  ...node,
  ...onRing(index, engine.graph.nodes.length, 250),
}));

/** A few relations between facts, so the graph is a graph and not a wheel. */
const RELATIONS: readonly (readonly [number, number])[] = [
  [0, 9],
  [9, 2],
  [9, 3],
  [1, 5],
  [4, 6],
  [2, 8],
];

const countOf = (state: GraphNode["state"]) =>
  engine.graph.nodes.filter((node) => node.state === state).length;

/* ── Section ──────────────────────────────────────────────────────────────── */

export function Engine() {
  const reduced = useReducedMotion();

  if (reduced) return <StillEngine />;

  return (
    <ScrollScene
      id="engine"
      length={560}
      className="bg-ink-950 text-white"
      stageClassName="sheet-grid"
    >
      <Flight />
    </ScrollScene>
  );
}

/**
 * Opacity and lift for a caption that holds between two progress values. The
 * first caption is already up when the scene pins, and the last one stays.
 * Every stop is kept inside 0 to 1: the browser's scroll-linked animations
 * reject keyframes outside that range.
 */
function useBeat(
  progress: MotionValue<number>,
  from: number,
  to: number,
  edge?: "first" | "last",
) {
  const fade = 0.04;
  const stops =
    edge === "first"
      ? [0, to - fade, to]
      : edge === "last"
        ? [from, from + fade]
        : [from, from + fade, to - fade, to];
  const opacity = useTransform(
    progress,
    ...fullRange(
      stops,
      edge === "first" ? [1, 1, 0] : edge === "last" ? [0, 1] : [0, 1, 1, 0],
    ),
  );
  const y = useTransform(
    progress,
    ...fullRange(
      stops,
      edge === "first" ? [0, 0, -28] : edge === "last" ? [28, 0] : [28, 0, 0, -28],
    ),
  );
  return { opacity, y };
}

function Flight() {
  const progress = useSceneProgress();
  const narrow = useNarrow();

  // The survey number: in focus at the start, then the camera flies into it.
  const tokenScale = useTransform(progress, ...fullRange([0, 0.03, 0.14], [1, 1, 9]));
  const tokenOpacity = useTransform(progress, ...fullRange([0, 0.07, 0.13], [1, 1, 0]));

  // The documents: arrive from the distance, hold, then the camera passes through.
  const ringScale = useTransform(
    progress,
    ...fullRange([0.08, 0.2, 0.58, 0.7], [0.18, 1, 1, 7]),
  );
  const ringOpacity = useTransform(
    progress,
    ...fullRange([0.08, 0.16, 0.62, 0.69], [0, 1, 1, 0]),
  );
  const ringTurn = useTransform(progress, ...fullRange([0.08, 0.7], [-7, 7]));
  const pairsDrawn = useTransform(progress, ...fullRange([0.34, 0.57], [0, 1]));
  const pairs = useTransform(progress, ...fullRange([0.34, 0.57], [0, PAIR_COUNT]));
  const pairsText = useTransform(pairs, (value) => String(Math.round(value)));
  const documentsCountOpacity = useTransform(
    progress,
    ...fullRange([0.16, 0.2, 0.32, 0.36], [0, 1, 1, 0]),
  );
  const pairsCountOpacity = useTransform(
    progress,
    ...fullRange([0.34, 0.38, 0.6, 0.64], [0, 1, 1, 0]),
  );

  // The graph: arrives from the distance, holds, then pulls back for the answer.
  const graphScale = useTransform(
    progress,
    ...fullRange([0.62, 0.76, 0.9, 1], [0.15, 1, 1, 0.84]),
  );
  const graphOpacity = useTransform(progress, ...fullRange([0.62, 0.72], [0, 1]));
  const graphY = useTransform(progress, ...fullRange([0.9, 1], ["0%", "-4%"]));
  const answerOpacity = useTransform(progress, ...fullRange([0.92, 0.97], [0, 1]));
  const answerY = useTransform(progress, ...fullRange([0.92, 0.97], [24, 0]));

  const start = useBeat(progress, 0, 0.12, "first");
  const documents = useBeat(progress, 0.14, 0.34);
  const combinations = useBeat(progress, 0.34, 0.64);
  const graph = useBeat(progress, 0.7, 0.92);
  const answer = useBeat(progress, 0.92, 1, "last");

  return (
    <div className="relative flex h-full flex-col pt-18 pb-18 lg:pb-6">
      <DepthField progress={progress} className="absolute inset-0 size-full" />
      <h2 className="sr-only">{engine.heading}</h2>

      {/* What the camera is looking at. */}
      <div
        role="img"
        aria-label={engine.drawingLabel}
        className="relative min-h-0 flex-1"
      >
        <motion.div
          style={{ scale: tokenScale, opacity: tokenOpacity }}
          className="absolute inset-0 grid place-items-center"
        >
          <p className="rounded-pill border border-white/20 bg-ink-950/70 px-7 py-4 font-display text-4xl text-gold-300 sm:px-10 sm:py-5 sm:text-6xl">
            {exampleParcel.surveyNo}
          </p>
        </motion.div>

        <motion.div
          style={{ scale: ringScale, opacity: ringOpacity }}
          className="absolute inset-0 grid place-items-center"
        >
          <div className="relative aspect-square h-[min(100%,88vw)]">
            <motion.svg
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              aria-hidden="true"
              fill="none"
              style={{ rotate: ringTurn }}
              className="size-full overflow-visible"
            >
              <motion.path
                d={PAIRS_PATH}
                strokeWidth="1.4"
                style={{ pathLength: pairsDrawn }}
                className="stroke-gold-400/70"
              />
              {DOCUMENTS.map((document) => (
                <DocumentMark
                  key={document.label}
                  document={document}
                  showLabel={!narrow}
                />
              ))}
            </motion.svg>
            {/* The running count sits still at the centre while the ring turns. */}
            <motion.div
              style={{ opacity: documentsCountOpacity }}
              className="absolute inset-0 grid place-items-center text-center"
            >
              <Count
                value={String(engine.documents.length)}
                unit={engine.beats.documents.unit}
              />
            </motion.div>
            <motion.div
              style={{ opacity: pairsCountOpacity }}
              className="absolute inset-0 grid place-items-center text-center"
            >
              <Count
                value={<motion.span>{pairsText}</motion.span>}
                unit={engine.beats.combinations.unit}
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          style={{ scale: graphScale, opacity: graphOpacity, y: graphY }}
          className="absolute inset-0 grid place-items-center"
        >
          <div className="aspect-square h-[min(100%,88vw)]">
            <PropertyGraph narrow={narrow} className="size-full" />
          </div>
        </motion.div>
      </div>

      {/* What it means. One statement at a time, like a caption. */}
      <Container className="relative h-[18rem] shrink-0 sm:h-[13rem]">
        <Caption style={start} {...engine.beats.start} />
        <Caption style={documents} {...engine.beats.documents} />
        <Caption style={combinations} {...engine.beats.combinations} />
        <Caption style={graph} {...engine.beats.graph}>
          <GraphKey />
        </Caption>
        <motion.div
          style={{ opacity: answer.opacity, y: answer.y }}
          className="absolute inset-0 flex flex-col items-center text-center"
        >
          <h3 className="text-4xl text-white sm:text-5xl">{engine.beats.answer.title}</h3>
          <motion.dl
            style={{ opacity: answerOpacity, y: answerY }}
            className="mt-5 grid grid-cols-3 gap-x-6 sm:gap-x-12"
          >
            {engine.beats.answer.figures.map((figure) => (
              <div key={figure.label}>
                <dd className="type-measure text-2xl text-gold-300 sm:text-4xl">
                  {figure.value}
                </dd>
                <dt className="type-label mt-1.5 text-2xs text-ink-300">
                  {figure.label}
                </dt>
              </div>
            ))}
          </motion.dl>
          <p className="mt-4 text-sm text-ink-400">{engine.note}</p>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold-400"
      />
    </div>
  );
}

/* ── Pieces ───────────────────────────────────────────────────────────────── */

function Caption({
  title,
  body,
  style,
  children,
}: {
  title: string;
  body: string;
  style: { opacity: MotionValue<number>; y: MotionValue<number> };
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      style={style}
      className="absolute inset-0 flex flex-col items-center text-center"
    >
      <h3 className="text-4xl text-white sm:text-5xl">{title}</h3>
      <p className="mt-4 max-w-[52ch] text-ink-200 sm:text-lg">{body}</p>
      {children}
    </motion.div>
  );
}

function Count({ value, unit }: { value: React.ReactNode; unit: string }) {
  return (
    <p className="rounded-card bg-ink-950/80 px-5 py-3">
      <span className="type-measure block text-5xl text-gold-300 sm:text-7xl">
        {value}
      </span>
      <span className="type-label mt-1 block text-2xs text-ink-300 sm:text-xs">
        {unit}
      </span>
    </p>
  );
}

/** A page with a folded corner. A missing document is drawn dashed. */
function DocumentMark({
  document,
  showLabel,
}: {
  document: (typeof DOCUMENTS)[number];
  showLabel: boolean;
}) {
  const { x, y, cos, sin, label, missing } = document;
  const side = Math.abs(cos) < 0.3 ? "middle" : cos > 0 ? "start" : "end";
  return (
    <g>
      <path
        d={`M${x - 15} ${y - 20}H${x + 6}L${x + 15} ${y - 11}V${y + 20}H${x - 15}Z`}
        strokeWidth="2.2"
        strokeDasharray={missing ? "5 4" : undefined}
        className={missing ? "fill-ink-950 stroke-cut-400" : "fill-ink-950 stroke-white"}
      />
      {!missing && (
        <path
          d={`M${x - 8} ${y - 4}H${x + 8}M${x - 8} ${y + 4}H${x + 8}M${x - 8} ${y + 12}H${x + 3}`}
          strokeWidth="1.6"
          className="stroke-white/60"
        />
      )}
      {showLabel && (
        <text
          x={x + cos * 34}
          y={y + sin * 40 + 6}
          fontSize="17"
          textAnchor={side}
          className={missing ? "fill-cut-300" : "fill-ink-200"}
        >
          {label}
        </text>
      )}
    </g>
  );
}

const NODE_STROKE: Record<GraphNode["state"], string> = {
  known: "stroke-gold-400",
  conflict: "stroke-cut-400",
  missing: "stroke-ink-400",
};

/** The property at the centre, every fact about it around, joined by what relates them. */
function PropertyGraph({ narrow, className }: { narrow: boolean; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      aria-hidden="true"
      fill="none"
      className={cn("overflow-visible", className)}
    >
      {RELATIONS.map(([from, to]) => {
        const a = NODES[from];
        const b = NODES[to];
        if (!a || !b) return null;
        return (
          <line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            strokeWidth="1.2"
            className="stroke-white/25"
          />
        );
      })}
      {NODES.map((node) => (
        <line
          key={node.label}
          x1={CENTRE}
          y1={CENTRE}
          x2={node.x}
          y2={node.y}
          strokeWidth="2"
          strokeDasharray={node.state === "missing" ? "7 6" : undefined}
          className={cn(NODE_STROKE[node.state], node.state === "known" && "opacity-60")}
        />
      ))}

      <circle
        cx={CENTRE}
        cy={CENTRE}
        r="70"
        strokeWidth="3"
        className="fill-gold-400 stroke-gold-300"
      />
      <text
        x={CENTRE}
        y={CENTRE + 8}
        fontSize="24"
        textAnchor="middle"
        className="fill-ink-950 font-semibold"
      >
        {engine.graph.centre}
      </text>

      {NODES.map((node) => {
        const centred = Math.abs(node.cos) < 0.62;
        const flagged = node.state !== "known";
        return (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy={node.y}
              r="26"
              strokeWidth="3"
              strokeDasharray={node.state === "missing" ? "6 5" : undefined}
              className={cn("fill-ink-950", NODE_STROKE[node.state])}
            />
            {node.state === "known" && (
              <circle cx={node.x} cy={node.y} r="9" className="fill-gold-400" />
            )}
            {node.state === "conflict" && (
              <path
                d={`M${node.x - 9} ${node.y - 9}L${node.x + 9} ${node.y + 9}M${node.x + 9} ${node.y - 9}L${node.x - 9} ${node.y + 9}`}
                strokeWidth="3"
                className="stroke-cut-400"
              />
            )}
            {/* On a phone only the facts that need attention are lettered. */}
            {(!narrow || flagged) && (
              <text
                x={centred ? node.x : node.x + Math.sign(node.cos) * 40}
                y={centred ? node.y + (node.sin < 0 ? -40 : 56) : node.y + 7}
                fontSize={narrow ? 30 : 19}
                textAnchor={centred ? "middle" : node.cos > 0 ? "start" : "end"}
                className={cn(
                  "font-medium",
                  node.state === "known" && "fill-ink-200",
                  node.state === "conflict" && "fill-cut-300",
                  node.state === "missing" && "fill-ink-300",
                )}
              >
                {node.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function GraphKey() {
  const items: { state: GraphNode["state"]; dot: string }[] = [
    { state: "known", dot: "bg-gold-400" },
    { state: "conflict", dot: "bg-cut-400" },
    { state: "missing", dot: "border border-dashed border-ink-300" },
  ];
  return (
    <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-200">
      {items.map((item) => (
        <li key={item.state} className="flex items-center gap-2">
          <span aria-hidden="true" className={cn("size-3 rounded-pill", item.dot)} />
          <span className="type-measure text-white">{countOf(item.state)}</span>
          {engine.graph.legend[item.state]}
        </li>
      ))}
    </ul>
  );
}

/** True on phone-width screens, where the drawings carry fewer labels. */
function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 40rem)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return narrow;
}

/* ── Reduced motion ───────────────────────────────────────────────────────── */

function StillEngine() {
  const beats = [
    engine.beats.start,
    engine.beats.documents,
    engine.beats.combinations,
    engine.beats.graph,
  ];
  return (
    <section id="engine" className="sheet-grid py-24 text-white md:py-36">
      <Container className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-2">
        <div className="space-y-10">
          <h2 className="sr-only">{engine.heading}</h2>
          {beats.map((beat) => (
            <div key={beat.title}>
              <h3 className="text-4xl text-white">{beat.title}</h3>
              <p className="mt-3 max-w-[48ch] text-lg text-ink-200">{beat.body}</p>
            </div>
          ))}
        </div>
        <div>
          <div role="img" aria-label={engine.drawingLabel}>
            <PropertyGraph narrow={false} className="h-auto w-full" />
          </div>
          <GraphKey />
          <p className="mt-4 text-center text-sm text-ink-400">{engine.note}</p>
        </div>
      </Container>
    </section>
  );
}
