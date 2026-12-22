import { Reveal } from "@/components/motion/reveal";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { DimensionArrow } from "@/components/survey/dimension-arrow";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { closing } from "@/content/home";
import { site, telHref, whatsappHref } from "@/lib/site";

/**
 * The close: the request, and the ways to reach the people behind it. The
 * headline zooms up as the section arrives.
 */
export function Closing() {
  const cells = [
    { label: closing.cells.call, value: site.phone.display, href: telHref },
    {
      label: closing.cells.whatsapp,
      value: site.phone.display,
      href: whatsappHref,
      external: true,
    },
    { label: closing.cells.email, value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <section className="sheet-grid grain overflow-hidden py-24 text-white md:py-36">
      <Container className="grid items-end gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <ScrollFade zoom={0.84} exit={false} className="origin-left">
            <h2 className="max-w-[11ch] text-7xl text-white">{closing.title}</h2>
          </ScrollFade>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[44ch] text-xl text-ink-200">{closing.body}</p>
            <ButtonLink href={closing.primary.href} size="lg" className="mt-10">
              {closing.primary.label}
              <DimensionArrow />
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={0.2} zoom={0.94}>
          <dl className="overflow-hidden rounded-card border border-white/15 bg-ink-950/60">
            {cells.map((cell) => (
              <div
                key={cell.label}
                className="grid grid-cols-[7rem_1fr] border-white/15 not-first:border-t"
              >
                <dt className="type-label border-r border-white/15 px-4 py-4 text-2xs text-gold-300">
                  {cell.label}
                </dt>
                <dd>
                  <a
                    href={cell.href}
                    {...(cell.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="block px-4 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-gold-500 hover:text-ink-950"
                  >
                    {cell.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-[42ch] text-ink-300">{closing.experience}</p>
        </Reveal>
      </Container>
    </section>
  );
}
