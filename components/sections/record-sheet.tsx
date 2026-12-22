import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/section";
import { type RecordRow, record } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * What the product hands back: one row per question about the property, the
 * answer it reached and what it drew that answer from. Status is the line
 * itself: solid when resolved, dashed when it needs attention. Rows fade in
 * one after another as the table arrives.
 */

const COLUMNS = "md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1.1fr)_7rem]";

export function RecordSheet() {
  return (
    <section id="record" className="bg-surface py-24 text-ink-800 md:py-36">
      <Container>
        <Reveal zoom={0.96} className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-5xl text-ink-900">{record.title}</h2>
          <p className="max-w-[46ch] text-lg text-ink-600">{record.intro}</p>
        </Reveal>

        <div className="mt-14 border-y-2 border-ink-800 md:mt-20">
          <div
            aria-hidden="true"
            className={cn(
              "type-label hidden gap-x-8 border-b border-ink-800 py-3 text-2xs text-gold-700 md:grid",
              COLUMNS,
            )}
          >
            <span>{record.columns.question}</span>
            <span>{record.columns.answer}</span>
            <span>{record.columns.from}</span>
            <span>{record.columns.state}</span>
          </div>
          <ul>
            {record.rows.map((row, index) => (
              <Row key={row.question} row={row} index={index} />
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-ink-500">{record.note}</p>
      </Container>
    </section>
  );
}

function Row({ row, index }: { row: RecordRow; index: number }) {
  const resolved = row.state === "resolved";

  return (
    <Reveal
      as="li"
      blur={false}
      zoom={0.98}
      delay={index * 0.06}
      amount={0.4}
      className={cn(
        "grid grid-cols-2 gap-x-8 gap-y-3 border-b border-ink-200 py-5 transition-colors duration-200 last:border-b-0 hover:bg-gold-100 md:items-center md:gap-y-0",
        COLUMNS,
      )}
    >
      <div className="col-span-2 font-display text-xl text-ink-900 md:col-span-1">
        {row.question}
      </div>
      <div className="type-measure col-span-2 text-lg text-ink-900 md:col-span-1">
        {row.answer}
      </div>
      <div className="text-ink-600">
        <span className="type-label mb-1 block text-2xs text-ink-500 md:sr-only">
          {record.columns.from}
        </span>
        {row.from}
      </div>
      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1.5">
        <svg viewBox="0 0 64 6" aria-hidden="true" fill="none" className="h-1.5 w-16">
          <line
            x1="0"
            y1="3"
            x2="64"
            y2="3"
            strokeWidth="3"
            strokeDasharray={
              resolved ? undefined : row.state === "missing" ? "2 6" : "7 5"
            }
            className={resolved ? "stroke-ink-800" : "stroke-cut-600"}
          />
        </svg>
        <span
          className={cn(
            "type-label text-2xs",
            resolved ? "text-ink-800" : "text-cut-700",
          )}
        >
          {record.states[row.state]}
        </span>
      </div>
    </Reveal>
  );
}
