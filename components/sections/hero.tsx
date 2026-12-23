"use client";

import { animate, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import landDusk from "@/assets/images/hero/land-dusk.webp";
import { Reveal } from "@/components/motion/reveal";
import { fullRange } from "@/components/motion/scroll-range";
import { TextMask } from "@/components/motion/text-mask";
import { DimensionArrow } from "@/components/survey/dimension-arrow";
import {
  type Camera,
  HOME,
  METRES_PER_UNIT,
  SHEET,
  VIEW,
} from "@/components/survey/geometry";
import { ParcelDrawing, type ParcelLayers } from "@/components/survey/parcel-drawing";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { exampleParcel, hero } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Home hero. The claim is on the left and is readable from the first frame;
 * the proof is the parcel on the right, which plays a land check once: the
 * boundary on record, the boundary as measured, the road and the stream that
 * cut into it, and the area that is left.
 *
 * Behind both sits the dusk photograph the site has always opened on, pushed
 * back under a scrim and ruled over. On scroll the photograph zooms in, the
 * copy lifts and fades, and the drawing grows and fades with it.
 */

/** When each stage of the check lands, in milliseconds after mount. */
const TIMELINE = [200, 900, 2400, 3000, 3600, 4300];
const FINAL_STAGE = TIMELINE.length;

/** The drawing opens close on the parcel and pulls back as the context arrives. */
const CLOSE: Camera = { x: 520, y: 380, zoom: 1.12 };

/**
 * On a phone the drawing fills the screen, so the parcel gets an even margin
 * on both sides instead of the desktop framing, which sits it left of centre.
 */
const PHONE_CLOSE: Camera = { x: 492, y: 372, zoom: 1 };
const PHONE_HOME: Camera = { x: 492, y: 372, zoom: 0.9 };

const PHONE_QUERY = "(max-width: 40rem)";

/** False on the server and on first paint, so hydration always matches. */
function usePhone() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(PHONE_QUERY);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

function layersAt(stage: number): ParcelLayers {
  return {
    record: stage >= 1,
    surveyNo: stage >= 1,
    measured: stage >= 2,
    dimensions: stage >= 2,
    traverse: stage === 2,
    mismatch: stage >= 3 && stage < FINAL_STAGE,
    road: stage >= 4,
    stream: stage >= 5,
    usable: stage >= FINAL_STAGE,
  };
}

/** The usable figure falls as each constraint lands on the parcel. */
function usableAt(stage: number): number | null {
  if (stage < 2) return null;
  if (stage < 4) return exampleParcel.measuredAcres;
  if (stage < 5) return exampleParcel.measuredAcres - exampleParcel.roadAcres;
  return exampleParcel.usableAcres;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const drawing = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const phone = usePhone();

  useEffect(() => {
    if (reduced) {
      setStage(FINAL_STAGE);
      return;
    }
    const timers = TIMELINE.map((at, index) =>
      window.setTimeout(() => setStage(index + 1), at),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const copyOpacity = useTransform(scrollYProgress, ...fullRange([0, 0.7], [1, 0]));
  // The drawing follows its own position, not the section's: on a phone it
  // sits below the copy, and must stay whole until it has been scrolled past.
  const { scrollYProgress: drawingProgress } = useScroll({
    target: drawing,
    offset: ["start start", "end start"],
  });
  const drawingScale = useTransform(drawingProgress, [0, 1], [1, 1.12]);
  const drawingOpacity = useTransform(drawingProgress, ...fullRange([0.1, 0.9], [1, 0]));

  return (
    <section
      ref={ref}
      className="relative grain isolate overflow-hidden bg-ink-950 pt-18 text-white"
    >
      <motion.div
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src={landDusk}
          alt=""
          placeholder="blur"
          priority
          quality={70}
          sizes="100vw"
          className="size-full object-cover"
        />
      </motion.div>
      {/* Scrim, gold wash and ruling: the photograph is atmosphere, the
          drawing is the subject. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/88 to-ink-950/72"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_12%_85%,rgba(189,150,102,0.2),transparent_60%)]"
      />
      <div aria-hidden="true" className="sheet-lines absolute inset-0 -z-10" />

      <Container className="grid min-h-[calc(100svh-4.5rem)] items-center gap-x-10 gap-y-12 py-12 lg:grid-cols-2">
        <motion.div style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}>
          <TextMask
            text={hero.title}
            as="h1"
            accentWords={hero.accentWords}
            mask={false}
            className="max-w-[13ch] text-6xl text-white"
          />
          {/* Not wrapped in Reveal: this is the LCP element, and an initial
              opacity of 0 delays the paint by the whole animation duration. */}
          <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-200">
            {hero.lede}
          </p>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href={hero.primary.href} size="lg">
              {hero.primary.label}
              <DimensionArrow />
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} size="lg" variant="onDark">
              {hero.secondary.label}
            </ButtonLink>
          </Reveal>
        </motion.div>

        <motion.div
          ref={drawing}
          style={reduced ? undefined : { scale: drawingScale, opacity: drawingOpacity }}
          className="origin-center"
        >
          <Instrument>
            <ParcelDrawing
              layers={layersAt(stage)}
              camera={
                stage < 2 ? (phone ? PHONE_CLOSE : CLOSE) : phone ? PHONE_HOME : HOME
              }
              label={hero.drawingLabel}
              className="h-auto w-full max-sm:overflow-hidden"
            />
          </Instrument>
          <Readout stage={stage} />
        </motion.div>
      </Container>
    </section>
  );
}

/* ── Instrument readout ───────────────────────────────────────────────────────
   Under a mouse, the drawing behaves like the sheet under a surveyor's
   instrument: hairlines follow the pointer and its position is read off in
   metres from the sheet's south-west corner. Touch devices get the drawing
   alone.
   ────────────────────────────────────────────────────────────────────────── */

function Instrument({ children }: { children: React.ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const vertical = useRef<HTMLDivElement>(null);
  const horizontal = useRef<HTMLDivElement>(null);
  const reading = useRef<HTMLOutputElement>(null);
  const [active, setActive] = useState(false);

  const onPointerMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !frame.current) return;
    const box = frame.current.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (vertical.current) vertical.current.style.transform = `translateX(${x}px)`;
    if (horizontal.current) horizontal.current.style.transform = `translateY(${y}px)`;
    if (reading.current) {
      const east = (VIEW.x + (x / box.width) * VIEW.width) * METRES_PER_UNIT;
      const north =
        (SHEET.height - VIEW.y - (y / box.height) * VIEW.height) * METRES_PER_UNIT;
      reading.current.textContent = `E ${east.toFixed(1)} m  N ${north.toFixed(1)} m`;
      reading.current.style.transform = `translate(${x + 14}px, ${y + 14}px)`;
    }
    setActive(true);
  };

  return (
    <div
      ref={frame}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setActive(false)}
      className="relative lg:w-[min(50vw,46rem,calc((100svh-20rem)*1.2))] lg:cursor-crosshair"
    >
      {children}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-200",
          active ? "opacity-100" : "opacity-0",
        )}
      >
        <div ref={vertical} className="absolute inset-y-0 left-0 w-px bg-gold-300/60" />
        <div ref={horizontal} className="absolute inset-x-0 top-0 h-px bg-gold-300/60" />
        <output
          ref={reading}
          className="type-measure absolute top-0 left-0 rounded-md bg-gold-300 px-2 py-1 text-xs whitespace-pre text-ink-950"
        />
      </div>
    </div>
  );
}

/* ── Area readout ─────────────────────────────────────────────────────────────
   What is on record, what was measured, and what is left to use. The last
   figure falls as the road and the stream land.
   ────────────────────────────────────────────────────────────────────────── */

function Readout({ stage }: { stage: number }) {
  const usable = usableAt(stage);

  return (
    <div className="mt-6 lg:w-[min(42vw,32rem)]">
      <dl className="grid grid-cols-3 overflow-hidden rounded-card border border-white/15 bg-ink-950/60 backdrop-blur-sm">
        <Cell
          label={hero.readout.record}
          value={stage >= 1 ? exampleParcel.recordAcres : null}
        />
        <Cell
          label={hero.readout.measured}
          value={stage >= 2 ? exampleParcel.measuredAcres : null}
        />
        <Cell label={hero.readout.usable} value={usable} highlight />
      </dl>
      <p className="mt-3 text-sm text-ink-400">{exampleParcel.note}</p>
    </div>
  );
}

function Cell({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number | null;
  highlight?: boolean;
}) {
  return (
    <div className="border-white/15 px-3 py-3.5 not-first:border-l sm:px-5">
      <dt className="type-label text-2xs text-gold-300">{label}</dt>
      <dd
        className={cn(
          "type-measure mt-1.5 text-xl sm:text-2xl",
          highlight ? "text-gold-300" : "text-white",
        )}
      >
        <Figure value={value} />
        <span className="ml-1 text-xs font-medium text-ink-400">{hero.readout.unit}</span>
      </dd>
    </div>
  );
}

/** A figure that runs to its new value instead of jumping. */
function Figure({ value }: { value: number | null }) {
  const reduced = useReducedMotion();
  const shown = useRef<number | null>(null);
  const [text, setText] = useState("–.––");

  useEffect(() => {
    if (value === null) return;
    const from = shown.current ?? exampleParcel.recordAcres;
    shown.current = value;
    if (reduced) {
      setText(value.toFixed(2));
      return;
    }
    const controls = animate(from, value, {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (current) => setText(current.toFixed(2)),
    });
    return () => controls.stop();
  }, [value, reduced]);

  return <span className={value === null ? "opacity-35" : undefined}>{text}</span>;
}
