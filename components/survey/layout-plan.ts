/**
 * The example parcel, laid out as plots.
 *
 * The lifecycle section on the home page carries the same parcel the hero and
 * the engine draw (geometry.ts) from the land record, into a plotted layout
 * that is sold, and then into a site that is built. This file works out that
 * layout once, at module load, from the measured boundary, the road band and
 * the stream: a plot is kept only if the whole of it sits on usable land.
 *
 * Everything here is an example. Plot states are assigned by a fixed pattern,
 * not by any real sale, and the page labels them so.
 */

import { MEASURED, type Point, ROAD, settle } from "./geometry";

export type PlotState = "available" | "reserved" | "booked" | "sold";
export type BuildState = "notStarted" | "inProgress" | "done";

export type Plot = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Which internal road the plot fronts, counted from the north. */
  road: number;
  sale: PlotState;
  build: BuildState;
  /** 0 to 1, for plots under construction. */
  progress: number;
};

export type InternalRoad = { y: number; height: number; x1: number; x2: number };

/** Plot size and spacing, in drawing units (one unit is 0.3774 m). */
const PLOT = { width: 50, depth: 54, gap: 6 } as const;
const ROAD_WIDTH = 22;
/** Plots keep this far from the boundary, the road band and the stream. */
const SETBACK = 12;
const STREAM_HALF_WIDTH = 32;

/**
 * The stream's centre line, as a polyline through its curve's on-curve points
 * and a few samples between them. Close enough for keeping plots off it.
 */
const STREAM_LINE: readonly Point[] = [
  [30, 420],
  [120, 432],
  [202, 473],
  [290, 505],
  [380, 548],
  [440, 576],
  [493, 589],
  [530, 610],
  [558, 652],
];

function inside(point: Point, polygon: readonly Point[]): boolean {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i] as Point;
    const [xj, yj] = polygon[j] as Point;
    if (yi > point[1] !== yj > point[1]) {
      const cross = ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi;
      if (point[0] < cross) hit = !hit;
    }
  }
  return hit;
}

function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lengthSq = dx * dx + dy * dy;
  const t =
    lengthSq === 0
      ? 0
      : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lengthSq));
  const ex = p[0] - (a[0] + t * dx);
  const ey = p[1] - (a[1] + t * dy);
  return Math.sqrt(ex * ex + ey * ey);
}

function distanceToLine(p: Point, line: readonly Point[], closed: boolean): number {
  let best = Number.POSITIVE_INFINITY;
  const count = closed ? line.length : line.length - 1;
  for (let i = 0; i < count; i++) {
    const a = line[i] as Point;
    const b = line[(i + 1) % line.length] as Point;
    best = Math.min(best, distanceToSegment(p, a, b));
  }
  return best;
}

/** Corners and edge midpoints of a rectangle: enough to test it against the shapes. */
function probes(x: number, y: number, w: number, h: number): Point[] {
  return [
    [x, y],
    [x + w / 2, y],
    [x + w, y],
    [x + w, y + h / 2],
    [x + w, y + h],
    [x + w / 2, y + h],
    [x, y + h],
    [x, y + h / 2],
  ];
}

function usable(x: number, y: number, w: number, h: number): boolean {
  return probes(x, y, w, h).every(
    (p) =>
      inside(p, MEASURED) &&
      distanceToLine(p, MEASURED, true) >= SETBACK &&
      !inside(p, ROAD.band) &&
      distanceToLine(p, ROAD.band, true) >= SETBACK &&
      distanceToLine(p, STREAM_LINE, false) >= STREAM_HALF_WIDTH + SETBACK,
  );
}

/**
 * Rows run east to west in pairs, back to back, with an internal road between
 * each pair. The first pair starts just below the road band's lowest reach
 * into the parcel.
 */
function layOut(): { plots: Plot[]; roads: InternalRoad[] } {
  const plots: Plot[] = [];
  const roads: InternalRoad[] = [];
  const step = PLOT.width + PLOT.gap;
  const top = 170;
  const bottom = 600;
  let y = top;
  let road = 0;

  while (y + PLOT.depth * 2 <= bottom) {
    const roadY = y + PLOT.depth * 2 + PLOT.gap;
    let minX = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    for (let row = 0; row < 2; row++) {
      const rowY = y + row * (PLOT.depth + (row ? 0 : 0));
      for (let x = 160; x + PLOT.width <= 850; x += step) {
        if (!usable(x, rowY, PLOT.width, PLOT.depth - 2)) continue;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x + PLOT.width);
        plots.push({
          id: `${road}-${row}-${x}`,
          x: settle(x),
          y: settle(rowY + (row ? 2 : 0)),
          width: PLOT.width,
          height: PLOT.depth - 2,
          road,
          sale: "available",
          build: "notStarted",
          progress: 0,
        });
      }
    }
    if (Number.isFinite(minX) && usable(minX, roadY, maxX - minX, ROAD_WIDTH)) {
      roads.push({ y: roadY, height: ROAD_WIDTH, x1: minX, x2: maxX });
    } else if (Number.isFinite(minX)) {
      // The road runs as far as usable land allows on this line.
      let x1 = minX;
      let x2 = maxX;
      while (x2 - x1 > step && !usable(x1, roadY, x2 - x1, ROAD_WIDTH)) {
        if (!usable(x1, roadY, step, ROAD_WIDTH)) x1 += step;
        else x2 -= step;
      }
      if (x2 - x1 > step) roads.push({ y: roadY, height: ROAD_WIDTH, x1, x2 });
    }
    y = roadY + ROAD_WIDTH + PLOT.gap;
    road += 1;
  }

  // A fixed pattern, so the server and the browser agree. Construction of
  // homes (after handover) starts on the plots sold first.
  plots.forEach((plot, index) => {
    const n = (index * 7 + plot.road * 3) % 10;
    plot.sale = n < 4 ? "sold" : n < 5 ? "reserved" : n < 7 ? "booked" : "available";
    if (plot.sale === "sold") {
      const m = (index * 5 + 1) % 4;
      plot.build = m === 0 ? "done" : m === 3 ? "notStarted" : "inProgress";
      plot.progress =
        plot.build === "inProgress" ? settle(0.25 + ((index * 13) % 6) / 10) : 0;
    }
  });

  return { plots, roads };
}

export const LAYOUT = layOut();

export const layoutCounts = (() => {
  const sale = { available: 0, reserved: 0, booked: 0, sold: 0 } as Record<
    PlotState,
    number
  >;
  const build = { notStarted: 0, inProgress: 0, done: 0 } as Record<BuildState, number>;
  for (const plot of LAYOUT.plots) {
    sale[plot.sale] += 1;
    if (plot.sale === "sold") build[plot.build] += 1;
  }
  return { total: LAYOUT.plots.length, sale, build, roads: LAYOUT.roads.length };
})();

/**
 * The owner's plot that Ownership and Care follows: a sold plot near the middle
 * of the layout, so its highlight never sits under the figures card.
 */
export const OWNER_PLOT: Plot = (() => {
  const sold = LAYOUT.plots.filter((plot) => plot.sale === "sold");
  const middle = sold.reduce((best, plot) =>
    Math.abs(plot.x - 700) + Math.abs(plot.y - 340) <
    Math.abs(best.x - 700) + Math.abs(best.y - 340)
      ? plot
      : best,
  );
  return middle;
})();
