import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { Checklists } from "@/components/lifecycle/checklists";
import { ModuleDrawing } from "@/components/lifecycle/module-drawing";
import { ModuleFlow } from "@/components/lifecycle/module-flow";
import { Reveal } from "@/components/motion/reveal";
import { ScrollChapters } from "@/components/motion/scroll-chapters";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { TextMask } from "@/components/motion/text-mask";
import { DimensionArrow } from "@/components/survey/dimension-arrow";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/section";
import { gates, modules, page } from "@/content/lifecycle";

/* ── Hero: the promise, and the whole life cycle at a glance ──────────────── */

export function LifecycleHero() {
  return (
    <section className="relative sheet-grid grain isolate overflow-hidden pt-18 text-white">
      <div
        aria-hidden="true"
        className="absolute top-[55%] left-1/2 -z-10 h-[36rem] w-[min(72rem,140vw)] -translate-x-1/2 rounded-full bg-gold-500/12 blur-3xl"
      />
      <Container className="pt-16 text-center md:pt-24">
        <Reveal blur={false}>
          <Eyebrow onDark>{page.eyebrow}</Eyebrow>
        </Reveal>
        <TextMask
          text={page.title}
          as="h1"
          accentWords={page.accentWords}
          mask={false}
          className="mx-auto mt-6 max-w-5xl text-7xl text-white"
        />
        {/* Not wrapped in Reveal: likely LCP, and it should paint at once. */}
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-300">
          {page.intro}
        </p>
        <Reveal delay={0.3} className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonLink href={page.primary.href} size="lg">
            {page.primary.label}
          </ButtonLink>
          <ButtonLink href={page.secondary.href} size="lg" variant="onDark">
            {page.secondary.label}
          </ButtonLink>
        </Reveal>
      </Container>
      <Container className="mt-16 pb-24 md:mt-20 md:pb-32">
        <ModuleFlow tone="dark" />
      </Container>
    </section>
  );
}

/* ── The rule: each module is gated by the one before ─────────────────────── */

export function GateRule() {
  return (
    <section className="overflow-hidden bg-gold-500 py-24 text-ink-950 md:py-32">
      <Container>
        <ScrollFade zoom={0.86} className="origin-left">
          <h2 className="max-w-[22ch] text-6xl text-ink-950">{page.rule.title}</h2>
        </ScrollFade>
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-4">
            {gates.map((gate, index) => (
              <Reveal
                as="li"
                key={gate}
                delay={0.1 + index * 0.12}
                zoom={0.8}
                blur={false}
                className="flex items-center gap-3"
              >
                <span className="rounded-pill border border-ink-950/30 bg-ink-950 px-4 py-2 text-sm font-medium text-gold-200">
                  {gate}
                </span>
                {index < gates.length - 1 && (
                  <ArrowRight aria-hidden="true" className="size-4 text-ink-950/60" />
                )}
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.2} blur={false}>
            <p className="text-lg leading-relaxed text-ink-950">{page.rule.body}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ── Field insights: what the customer gets from the ground ─────────────── */

export function FieldTeams() {
  return (
    <section className="sheet-grid grain overflow-hidden py-24 text-white md:py-32">
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <ScrollFade zoom={0.88} exit={false} className="origin-left">
            <Eyebrow onDark>{page.field.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-[18ch] text-5xl text-white">{page.field.title}</h2>
          </ScrollFade>
          <Reveal delay={0.15}>
            <p className="text-lg leading-relaxed text-ink-300">{page.field.body}</p>
          </Reveal>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-card border border-white/15 bg-white/15 md:grid-cols-3">
          {page.field.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.name}
              delay={0.1 + index * 0.1}
              zoom={0.94}
              className="bg-ink-950/90 p-7"
            >
              <p className="type-label text-2xs text-gold-300">{item.module}</p>
              <p className="mt-4 flex items-center gap-2.5 font-display text-2xl text-white">
                <MapPin aria-hidden="true" className="size-5 text-gold-400" />
                {item.name}
              </p>
              <p className="mt-3 text-ink-300">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ── The five modules, told on one parcel ─────────────────────────────────── */

export function ModuleChapters() {
  return (
    <section
      id="modules"
      className="scroll-mt-18 overflow-x-clip bg-surface-warm py-24 text-ink-800 md:py-36"
    >
      <Container>
        <SectionHeading
          eyebrow={page.modulesHeading.eyebrow}
          title={page.modulesHeading.title}
        />
        <ScrollChapters
          className="mt-20 lg:mt-8"
          chapters={modules.map((module) => ({
            id: module.key,
            label: module.short,
            visual: <ModuleDrawing key={module.key} stage={module.key} />,
            // Keyed: ScrollChapters renders this server-built element beside
            // the mobile visual, and React checks keys across that boundary.
            content: (
              <div key={module.key} className="max-w-lg">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
                  <span className="font-display text-3xl tracking-normal text-ink-300 tabular-nums">
                    {String(module.number).padStart(2, "0")}
                  </span>
                  Module {module.number} · {module.name}
                </p>
                <h3 className="mt-4 text-5xl text-ink-900">{module.title}</h3>
                <p className="mt-6 text-lg leading-relaxed text-ink-600">{module.body}</p>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                  {module.product.href ? (
                    <Link
                      href={module.product.href}
                      className="group inline-flex items-center gap-1.5 rounded-pill border border-ink-900 bg-ink-900 px-3.5 py-1 font-medium text-white transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950"
                    >
                      {module.product.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </Link>
                  ) : (
                    <span className="rounded-pill border border-ink-900 bg-ink-900 px-3.5 py-1 font-medium text-white">
                      {module.product.name}
                    </span>
                  )}
                  {module.field && (
                    <span className="inline-flex items-center gap-1.5 rounded-pill border border-ink-300 px-3 py-1 text-ink-700">
                      <MapPin aria-hidden="true" className="size-3.5 text-gold-600" />
                      {module.field}
                    </span>
                  )}
                </div>

                <ol className="mt-7 space-y-3 border-t border-ink-200 pt-6">
                  {module.steps.map((step) => (
                    <li key={step} className="flex gap-3 text-ink-700">
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-0.5 w-5 shrink-0 bg-gold-500"
                      />
                      {step}
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex items-start gap-4 rounded-card border border-ink-200 bg-surface px-5 py-4">
                  <span className="type-label mt-0.5 text-2xs text-gold-700">
                    {page.gateLabel}
                  </span>
                  <p className="text-ink-700">
                    <span className="font-medium text-ink-900">{module.gate.label}.</span>{" "}
                    {module.gate.body}
                  </p>
                </div>
              </div>
            ),
          }))}
        />
        <p className="mt-14 text-right text-sm text-ink-500">{page.note}</p>
      </Container>
    </section>
  );
}

/* ── Checklists ───────────────────────────────────────────────────────────── */

export function ChecklistSection() {
  return (
    <section className="bg-surface-alt py-24 text-ink-800 md:py-36">
      <Container>
        <SectionHeading
          eyebrow={page.checklists.eyebrow}
          title={page.checklists.title}
          intro={page.checklists.intro}
        />
        <Reveal delay={0.1} className="mt-14">
          <Checklists />
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Closing ──────────────────────────────────────────────────────────────── */

export function LifecycleClosing() {
  return (
    <section className="sheet-grid grain overflow-hidden py-24 text-white md:py-36">
      <Container className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ScrollFade zoom={0.84} exit={false} className="origin-left">
          <h2 className="max-w-[16ch] text-6xl text-white">{page.closing.title}</h2>
        </ScrollFade>
        <Reveal delay={0.15}>
          <p className="max-w-[44ch] text-xl text-ink-200">{page.closing.body}</p>
          <ButtonLink href={page.closing.primary.href} size="lg" className="mt-10">
            {page.closing.primary.label}
            <DimensionArrow />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
