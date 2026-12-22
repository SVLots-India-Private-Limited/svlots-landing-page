import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/section";
import { type PlatformItem, platform } from "@/content/home";

/**
 * What the software does without anyone asking: five capabilities, each with a
 * drawn sign. Each row fades up in turn and its sign zooms in.
 */
export function Platform() {
  return (
    <section className="bg-surface-alt py-24 text-ink-800 md:py-36">
      <Container className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal zoom={0.96} className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="max-w-[12ch] text-5xl text-ink-900">{platform.title}</h2>
        </Reveal>
        <dl className="border-t-2 border-ink-800">
          {platform.items.map((item, index) => (
            <Reveal
              key={item.key}
              delay={index * 0.08}
              amount={0.5}
              className="grid grid-cols-[3.5rem_1fr] items-start gap-x-6 border-b border-ink-200 py-7 sm:grid-cols-[4.5rem_minmax(0,14rem)_1fr]"
            >
              <Reveal
                direction="none"
                zoom={0.4}
                blur={false}
                delay={0.15 + index * 0.08}
              >
                <Sign item={item.key} />
              </Reveal>
              <dt className="font-display text-2xl text-ink-900">{item.name}</dt>
              <dd className="col-start-2 mt-2 max-w-[48ch] text-ink-600 sm:col-start-3 sm:mt-0.5">
                {item.body}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function Sign({ item }: { item: PlatformItem["key"] }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      strokeWidth="2.2"
      strokeLinejoin="miter"
      className="size-12 stroke-ink-800"
    >
      {item === "documents" && (
        // A page being read, line by line.
        <>
          <path d="M10 4H30L40 14V44H10Z" />
          <path d="M16 20H34M16 28H34" />
          <path d="M16 36H26" className="stroke-gold-500" />
        </>
      )}
      {item === "combinations" && (
        // Four papers, every pair joined.
        <>
          <path d="M8 8L40 8L40 40L8 40ZM8 8L40 40M40 8L8 40" strokeWidth="1.6" />
          <rect x="3" y="3" width="10" height="10" className="fill-ink-800" />
          <rect x="35" y="3" width="10" height="10" className="fill-ink-800" />
          <rect x="35" y="35" width="10" height="10" className="fill-ink-800" />
          <rect
            x="3"
            y="35"
            width="10"
            height="10"
            className="fill-gold-500 stroke-gold-500"
          />
        </>
      )}
      {item === "graph" && (
        // The property, and what is known about it.
        <>
          <path d="M24 24L8 10M24 24L42 12M24 24L38 40M24 24L8 38" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="7" className="fill-gold-500 stroke-gold-500" />
          <circle cx="8" cy="10" r="4" className="fill-ink-800" />
          <circle cx="42" cy="12" r="4" className="fill-ink-800" />
          <circle cx="38" cy="40" r="4" className="fill-ink-800" />
          <circle cx="8" cy="38" r="4" strokeDasharray="3 2.5" strokeWidth="1.6" />
        </>
      )}
      {item === "map" && (
        // A boundary with a road across it.
        <>
          <path d="M8 12L34 6L44 26L30 44L6 36Z" />
          <path d="M2 22L46 10" strokeDasharray="5 4" className="stroke-gold-500" />
        </>
      )}
      {item === "watch" && (
        // A scan line crossing a field of parcels.
        <>
          <rect x="4" y="8" width="12" height="12" />
          <rect x="4" y="28" width="12" height="12" />
          <rect x="32" y="8" width="12" height="12" />
          <rect
            x="32"
            y="28"
            width="12"
            height="12"
            className="fill-gold-500 stroke-gold-500"
          />
          <path d="M24 2V46" />
        </>
      )}
    </svg>
  );
}
