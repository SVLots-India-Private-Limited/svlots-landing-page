/**
 * Pads a scroll-progress range so it runs from 0 to 1.
 *
 * `useTransform(progress, [0.2, 0.4], [0, 1])` looks complete, and in
 * JavaScript it is: the value is held before 0.2 and after 0.4. But when the
 * result drives opacity or a transform, the browser runs it as a native
 * scroll-linked animation, and a keyframe list that stops at 0.4 is finished
 * off with the element's resting value at 1. The element then drifts back to
 * where it started for the rest of the scroll. Holding the first and last
 * values out to 0 and 1 removes the gap.
 *
 * Returns the two arrays `useTransform` takes.
 */
export function fullRange<T>(stops: number[], values: T[]): [number[], T[]] {
  const first = values[0] as T;
  const last = values[values.length - 1] as T;
  const paddedStops = [...stops];
  const paddedValues = [...values];
  if ((paddedStops[0] ?? 0) > 0) {
    paddedStops.unshift(0);
    paddedValues.unshift(first);
  }
  if ((paddedStops[paddedStops.length - 1] ?? 1) < 1) {
    paddedStops.push(1);
    paddedValues.push(last);
  }
  return [paddedStops, paddedValues];
}
