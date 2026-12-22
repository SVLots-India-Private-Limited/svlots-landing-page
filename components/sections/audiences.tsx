import { Reveal } from "@/components/motion/reveal";
import { DimensionArrow } from "@/components/survey/dimension-arrow";
import { MEASURED, toPath, toPoints } from "@/components/survey/geometry";
import { Container } from "@/components/ui/section";
import { type Audience, audiences } from "@/content/home";

/**
 * Developers, landowners and lenders: three readers of the same record. Set as
 * three ruled columns, each opened by the parcel as that reader sees it. The
 * columns zoom in one after another.
 */
export function Audiences() {
  return (
    <section className="paper-grid py-24 text-ink-800 md:py-36">
      <Container>
        <Reveal zoom={0.96}>
          <h2 className="max-w-[18ch] text-5xl text-ink-900">{audiences.title}</h2>
        </Reveal>
        <div className="mt-14 grid border-t-2 border-ink-800 md:mt-20 lg:grid-cols-3">
          {audiences.items.map((audience, index) => (
            <Reveal
              as="article"
              key={audience.key}
              delay={index * 0.14}
              zoom={0.92}
              className="border-b border-ink-200 py-10 lg:border-b-0 lg:px-9 lg:not-first:border-l lg:first:pl-0 lg:last:pr-0"
            >
              <Glyph audience={audience.key} />
              <h3 className="mt-7 text-4xl text-ink-900">{audience.name}</h3>
              <p className="mt-2 text-lg font-medium text-gold-700">{audience.moment}</p>
              <p className="mt-5 max-w-[40ch] text-ink-600">{audience.body}</p>
              <ul className="mt-7 space-y-3">
                {audience.gets.map((item) => (
                  <li key={item} className="flex gap-3 font-medium text-ink-800">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-0.5 w-5 shrink-0 bg-gold-500"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              {audience.link && (
                <a
                  href={audience.link.href}
                  className="group mt-8 inline-flex items-center gap-3 font-medium text-gold-700 transition-colors hover:text-ink-900"
                >
                  {audience.link.label}
                  <DimensionArrow />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** The same parcel, drawn the way each reader looks at it. */
function Glyph({ audience }: { audience: Audience["key"] }) {
  if (audience === "lenders") {
    // A lender holds many: the parcel repeated as a book of loans.
    return (
      <svg viewBox="0 0 150 100" aria-hidden="true" fill="none" className="h-24 w-36">
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((column) => (
            <rect
              key={`${row}-${column}`}
              x={4 + column * 37}
              y={4 + row * 32}
              width="29"
              height="24"
              strokeWidth="2"
              className={
                row === 1 && column === 2
                  ? "fill-cut-500 stroke-cut-600"
                  : "stroke-ink-800"
              }
            />
          )),
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="100 70 800 620" aria-hidden="true" fill="none" className="h-24 w-36">
      {audience === "developers" ? (
        <>
          {/* What a developer needs first: how much of it can be used. */}
          <defs>
            <pattern
              id="audience-hatch"
              width="34"
              height="34"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="34"
                strokeWidth="12"
                className="stroke-gold-500"
              />
            </pattern>
          </defs>
          <polygon
            points={toPoints([
              [190, 150],
              [520, 121],
              [800, 420],
              [760, 560],
              [300, 610],
              [150, 400],
            ])}
            fill="url(#audience-hatch)"
          />
          <path d={toPath(MEASURED)} strokeWidth="16" className="stroke-ink-800" />
        </>
      ) : (
        <>
          {/* What a landowner offers: a boundary with every stone found. */}
          <path d={toPath(MEASURED)} strokeWidth="16" className="stroke-ink-800" />
          {MEASURED.map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              x={x - 26}
              y={y - 26}
              width="52"
              height="52"
              className="fill-ink-800"
            />
          ))}
        </>
      )}
    </svg>
  );
}
