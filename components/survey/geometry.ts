/**
 * Geometry of the example parcel drawn across the home page.
 *
 * One drawing unit is 0.3774 m, which makes the measured outline 9.42 acres,
 * the recorded outline 10.00 acres, the road cut 0.86 acres and the stream
 * buffer 0.70 acres. The numbers shown on the page come from `content/home.ts`
 * and agree with these shapes; change them together.
 */

export type Point = readonly [number, number];

/** The whole sheet the shapes are plotted on. */
export const SHEET = { width: 1000, height: 760 } as const;
/**
 * The window a drawing shows by default: the parcel with a little margin.
 * The road and the stream run past it, and are left visible where the layout
 * gives them room.
 */
export const VIEW = { x: 100, y: 40, width: 840, height: 700 } as const;

/** Where a drawing is looking: a point on the sheet and how far it is zoomed in. */
export type Camera = { x: number; y: number; zoom: number };
export const HOME: Camera = { x: 520, y: 390, zoom: 1 };

export function viewBoxOf(camera: Camera = HOME): string {
  const width = VIEW.width / camera.zoom;
  const height = VIEW.height / camera.zoom;
  const round = (value: number) => Math.round(value * 10) / 10;
  return `${round(camera.x - width / 2)} ${round(camera.y - height / 2)} ${round(width)} ${round(height)}`;
}

export const METRES_PER_UNIT = 0.3774;

/** The boundary as measured on the ground, clockwise from the north-west stone. */
export const MEASURED: readonly Point[] = [
  [190, 150],
  [640, 110],
  [835, 300],
  [760, 560],
  [300, 610],
  [150, 400],
];

/** The boundary as the papers describe it: a strip wider on the east side. */
export const RECORD: readonly Point[] = [
  [190, 150],
  [640, 110],
  [897, 293],
  [816, 581],
  [300, 610],
  [150, 400],
];

/** The strip that is on record but not on the ground. */
export const MISMATCH: readonly Point[] = [
  [835, 300],
  [897, 293],
  [816, 581],
  [760, 560],
];

/** A road right of way crossing the north-east corner. */
export const ROAD = {
  /** The part of the parcel the road takes. */
  cut: [
    [341.2, 136.6],
    [640, 110],
    [794, 260],
  ] as readonly Point[],
  /** The full band, running off both sides of the sheet. */
  band: [
    [90.4, 68.2],
    [1015.9, 320.5],
    [1034.3, 253],
    [108.8, 0.7],
  ] as readonly Point[],
  /** Its two edges and its centre line, as x1 y1 x2 y2. */
  edges: [
    [90.4, 68.2, 1015.9, 320.5],
    [108.8, 0.7, 1034.3, 253],
  ] as const,
  centre: [99.6, 34.5, 1025.1, 286.8] as const,
  /** Rotation of the band, for lettering that runs along it. */
  angle: 15.24,
} as const;

/**
 * A stream crossing the south-west corner. Its buffer is this path, stroked
 * wide. It stops short of the foot of the sheet, where the approval route is
 * drawn.
 */
export const STREAM =
  "M30 420 C120 430 170 465 202 473 S330 500 380 548 S470 585 493 589 S548 612 558 652";
export const STREAM_BUFFER_WIDTH = 64;

export const CENTROID: Point = [480, 360];

/**
 * Rounds a computed coordinate to two decimals. Trigonometry can differ in its
 * last digit between the server and the browser; anything derived from it that
 * reaches the markup must be settled first, or React reports a hydration
 * mismatch.
 */
export const settle = (value: number) => Math.round(value * 100) / 100;

export function toPath(points: readonly Point[], close = true): string {
  const [first, ...rest] = points;
  if (!first) return "";
  const line = rest.map(([x, y]) => `L${x} ${y}`).join(" ");
  return `M${first[0]} ${first[1]} ${line}${close ? " Z" : ""}`;
}

export function toPoints(points: readonly Point[]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

export type Side = {
  /** Where the length is lettered. */
  at: Point;
  /** Rotation that keeps the lettering upright along the side. */
  angle: number;
  metres: number;
};

/**
 * How far along each measured side its length is lettered (0 at the side's
 * first stone, 1 at its second). Chosen by hand so no length sits on the road
 * cut, the stream or another label.
 */
const LETTERING_AT = [0.25, 0.72, 0.5, 0.3, 0.2, 0.5];

/**
 * One entry per side of the measured outline. Lengths are lettered just
 * inside the boundary, which keeps them off the road band and the recorded
 * line that run outside it.
 */
export function measuredSides(inset = 32): Side[] {
  return MEASURED.map((a, index) => {
    const b = MEASURED[(index + 1) % MEASURED.length] as Point;
    const t = LETTERING_AT[index] ?? 0.5;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    // sqrt is exactly rounded everywhere; hypot is not guaranteed to be.
    const length = Math.sqrt(dx * dx + dy * dy);
    const on: Point = [a[0] + dx * t, a[1] + dy * t];
    // Unit normal, flipped if it points away from the centroid.
    let nx = -dy / length;
    let ny = dx / length;
    if ((CENTROID[0] - on[0]) * nx + (CENTROID[1] - on[1]) * ny < 0) {
      nx = -nx;
      ny = -ny;
    }
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (angle > 90) angle -= 180;
    if (angle < -90) angle += 180;
    return {
      at: [settle(on[0] + nx * inset), settle(on[1] + ny * inset)],
      angle: settle(angle),
      metres: length * METRES_PER_UNIT,
    };
  });
}
