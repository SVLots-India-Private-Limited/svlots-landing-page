import { ArrowRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { DashboardSheet } from "@/components/build/dashboard-sheet";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { ScrollTilt } from "@/components/motion/scroll-tilt";
import { TextMask } from "@/components/motion/text-mask";
import { DimensionArrow } from "@/components/survey/dimension-arrow";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import {
  type BuildCapability,
  buildClosing,
  buildEnquiry,
  buildHero,
  capabilities,
  connected,
  problem,
  setup,
  shells,
  talkToUs,
} from "@/content/build";
import { site, telHref, whatsappHref } from "@/lib/site";

/* ── Hero ─────────────────────────────────────────────────────────────────── */

export function BuildHero() {
  return (
    <section className="relative grain isolate overflow-hidden bg-ink-950 pt-18">
      <div
        aria-hidden="true"
        className="absolute top-[45%] left-1/2 -z-10 h-[40rem] w-[min(70rem,140vw)] -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl"
      />
      <Container className="pt-16 text-center md:pt-24">
        <Reveal blur={false}>
          <Eyebrow onDark>{buildHero.eyebrow}</Eyebrow>
        </Reveal>
        <TextMask
          text={buildHero.title}
          as="h1"
          accentWords={buildHero.accentWords}
          mask={false}
          className="mx-auto mt-6 max-w-4xl text-7xl text-white"
        />
        {/* Not wrapped in Reveal: likely LCP, and it should paint at once. */}
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-300">
          {buildHero.intro}
        </p>
        <Reveal delay={0.3} className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonLink href={buildHero.primary.href} size="lg">
            {buildHero.primary.label}
          </ButtonLink>
          <ButtonLink href={buildHero.secondary.href} external size="lg" variant="onDark">
            {buildHero.secondary.label}
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.4}>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-400">
            {buildHero.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-gold-400" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
      <Container className="mt-16 pb-20 md:mt-20 md:pb-28">
        <ScrollTilt className="mx-auto max-w-5xl">
          <DashboardSheet />
        </ScrollTilt>
      </Container>
    </section>
  );
}

/* ── The problem ──────────────────────────────────────────────────────────── */

export function Problem() {
  return (
    <section className="overflow-hidden bg-gold-500 py-24 text-ink-950 md:py-32">
      <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <ScrollFade zoom={0.88} className="origin-left">
          <p className="type-label text-xs text-ink-900">{problem.eyebrow}</p>
          <h2 className="mt-5 max-w-[16ch] text-6xl text-ink-950">{problem.title}</h2>
        </ScrollFade>
        <Reveal delay={0.15} blur={false}>
          <p className="text-lg leading-relaxed text-ink-950">{problem.body}</p>
          <p className="mt-6 border-t border-ink-950/25 pt-6 text-lg font-medium leading-relaxed text-ink-950">
            {problem.answer}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Capabilities ─────────────────────────────────────────────────────────── */

export function Capabilities() {
  return (
    <section className="bg-surface-alt py-24 text-ink-800 md:py-36">
      <Container className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Reveal zoom={0.96} className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>{capabilities.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-[12ch] text-5xl text-ink-900">
            {capabilities.title}
          </h2>
        </Reveal>
        <dl className="grid gap-px overflow-hidden rounded-card border border-ink-200 bg-ink-200 sm:grid-cols-2">
          {capabilities.items.map((item, index) => (
            <Reveal
              key={item.key}
              delay={(index % 2) * 0.08}
              amount={0.4}
              className="bg-surface p-7"
            >
              <Reveal direction="none" zoom={0.5} blur={false} delay={0.15}>
                <Sign item={item.key} />
              </Reveal>
              <dt className="mt-5 font-display text-2xl text-ink-900">{item.name}</dt>
              <dd className="mt-2 text-ink-600">{item.body}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** A drawn sign for each capability, in the same hand as the home page's. */
function Sign({ item }: { item: BuildCapability["key"] }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      strokeWidth="2.2"
      strokeLinejoin="miter"
      className="size-11 stroke-ink-800"
    >
      {item === "report" && (
        <>
          <rect x="12" y="4" width="24" height="40" rx="3" />
          <path d="M18 14H30M18 21H30M18 28H25" />
          <path d="M22 37H26" className="stroke-gold-500" strokeWidth="3" />
        </>
      )}
      {item === "areas" && (
        <>
          <path d="M4 8H44V40H4Z" />
          <path d="M4 22H44M18 22V40M32 22V40" strokeWidth="1.6" />
          <rect
            x="18"
            y="22"
            width="14"
            height="18"
            className="fill-gold-500 stroke-gold-500"
          />
        </>
      )}
      {item === "materials" && (
        <>
          <path d="M6 40H42" />
          <rect x="8" y="26" width="10" height="14" />
          <rect x="19" y="16" width="10" height="24" />
          <rect
            x="30"
            y="30"
            width="10"
            height="10"
            className="fill-gold-500 stroke-gold-500"
          />
        </>
      )}
      {item === "bills" && (
        <>
          <path d="M10 4H38V44L33 40L28 44L24 40L20 44L15 40L10 44Z" />
          <path d="M16 14H32M16 22H32" />
          <path d="M16 30H26" className="stroke-gold-500" />
        </>
      )}
      {item === "labour" && (
        <>
          <circle cx="14" cy="14" r="5" />
          <circle cx="34" cy="14" r="5" />
          <path d="M5 40C5 30 9 25 14 25C19 25 23 30 23 40" />
          <path
            d="M25 40C25 30 29 25 34 25C39 25 43 30 43 40"
            className="stroke-gold-500"
          />
        </>
      )}
      {item === "expenses" && (
        <>
          <rect x="4" y="12" width="40" height="26" rx="2" />
          <path d="M4 20H44" />
          <circle cx="34" cy="30" r="4" className="fill-gold-500 stroke-gold-500" />
        </>
      )}
      {item === "dashboard" && (
        <>
          <path d="M6 42H42" />
          <path d="M10 42V28M20 42V18M30 42V24" strokeWidth="4" />
          <path d="M40 42V10" strokeWidth="4" className="stroke-gold-500" />
        </>
      )}
      {item === "team" && (
        <>
          <rect x="8" y="20" width="32" height="24" rx="2" />
          <path d="M16 20V13C16 8.6 19.6 5 24 5C28.4 5 32 8.6 32 13V20" />
          <path
            d="M18 32H30"
            strokeDasharray="3 3"
            className="stroke-gold-500"
            strokeWidth="3"
          />
        </>
      )}
    </svg>
  );
}

/* ── Two screens ──────────────────────────────────────────────────────────── */

export function Shells() {
  return (
    <Section tone="light" size="lg">
      <Container>
        <SectionHeading eyebrow={shells.eyebrow} title={shells.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {shells.items.map((item, index) => (
            <Reveal
              key={item.name}
              delay={index * 0.1}
              zoom={0.96}
              className="rounded-card border border-ink-200 bg-surface-warm p-8 md:p-10"
            >
              <p className="type-label text-2xs text-gold-700">{item.name}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-700">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ── Setup ────────────────────────────────────────────────────────────────── */

export function Setup() {
  return (
    <section className="sheet-grid grain overflow-hidden py-24 text-white md:py-36">
      <Container>
        <SectionHeading eyebrow={setup.eyebrow} title={setup.title} onDark />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-card border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {setup.steps.map((step, index) => (
            <Reveal
              key={step.name}
              as="li"
              delay={index * 0.06}
              className="bg-ink-950/90 p-7"
            >
              <span className="font-display text-3xl text-gold-400 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-lg font-medium text-white">{step.name}</p>
              <p className="mt-2 text-ink-300">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ── Connected to the rest of SVLots ──────────────────────────────────────── */

export function Connected() {
  return (
    <Section tone="warm" size="lg">
      <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <ScrollFade zoom={0.9} exit={false} className="origin-left">
          <Eyebrow>{connected.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-[18ch] text-5xl text-ink-900">{connected.title}</h2>
        </ScrollFade>
        <Reveal delay={0.15}>
          <p className="text-lg leading-relaxed text-ink-600">{connected.body}</p>
          <ul className="mt-8 space-y-3">
            {connected.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 font-medium text-ink-900 underline decoration-gold-500 decoration-2 underline-offset-[6px] transition-colors hover:text-gold-700"
                >
                  {link.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ── Talk to us ───────────────────────────────────────────────────────────── */

export function BuildTalkToUs() {
  return (
    <Section tone="light" id="talk-to-us">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={talkToUs.eyebrow}
            title={talkToUs.title}
            intro={talkToUs.body}
          />
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-4 text-ink-800">
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-gold-700"
                >
                  <Phone aria-hidden="true" className="size-4 text-gold-600" />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-gold-700"
                >
                  <MessageCircle aria-hidden="true" className="size-4 text-gold-600" />
                  Message us on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-3 transition-colors hover:text-gold-700"
                >
                  <Mail aria-hidden="true" className="size-4 text-gold-600" />
                  {site.email}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ContactForm
            enquiry={{ ...buildEnquiry, messagePlaceholder: talkToUs.messagePlaceholder }}
            successActions={
              <ButtonLink href="/end-to-end" variant="secondary">
                See all five modules
              </ButtonLink>
            }
          />
        </Reveal>
      </Container>
    </Section>
  );
}

/* ── Closing ──────────────────────────────────────────────────────────────── */

export function BuildClosing() {
  return (
    <section className="grain overflow-hidden bg-ink-950 py-24 text-white md:py-32">
      <Container className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
        <ScrollFade zoom={0.86} exit={false} className="origin-left">
          <h2 className="max-w-[14ch] text-6xl text-white">{buildClosing.title}</h2>
        </ScrollFade>
        <Reveal delay={0.15}>
          <ButtonLink href={buildClosing.primary.href} size="lg">
            {buildClosing.primary.label}
            <DimensionArrow />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
