import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ModuleFlow } from "@/components/lifecycle/module-flow";
import { Reveal } from "@/components/motion/reveal";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { Container, Eyebrow } from "@/components/ui/section";
import { homeBand } from "@/content/lifecycle";

/**
 * The home page's view of the life cycle: the five modules at a glance,
 * assembling as the band arrives, and the way into /end-to-end, where each
 * module is told in full.
 */
export function Lifecycle() {
  return (
    <section
      id="lifecycle"
      className="overflow-x-clip bg-surface-warm py-24 text-ink-800 md:py-36"
    >
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <ScrollFade zoom={0.88} exit={false} className="origin-left">
            <Eyebrow>{homeBand.eyebrow}</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] text-6xl text-ink-900">{homeBand.title}</h2>
          </ScrollFade>
          <Reveal delay={0.15}>
            <p className="max-w-[46ch] text-lg leading-relaxed text-ink-600">
              {homeBand.intro}
            </p>
            <Link
              href={homeBand.link.href}
              className="group mt-6 inline-flex items-center gap-2 font-medium text-ink-900 underline decoration-gold-500 decoration-2 underline-offset-[6px] transition-colors hover:text-gold-700"
            >
              {homeBand.link.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>
        <ModuleFlow tone="light" className="mt-16 md:mt-20" />
      </Container>
    </section>
  );
}
