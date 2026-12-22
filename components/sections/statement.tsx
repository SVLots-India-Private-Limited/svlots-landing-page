import { Reveal } from "@/components/motion/reveal";
import { ScrollFade } from "@/components/motion/scroll-fade";
import { Container } from "@/components/ui/section";
import { statement } from "@/content/home";

/**
 * The one full field of gold on the page, for the one thing to remember. The
 * statement zooms up to size as it arrives and settles back as it leaves.
 */
export function Statement() {
  return (
    <section className="overflow-hidden bg-gold-500 py-24 text-ink-950 md:py-36">
      <Container>
        <ScrollFade zoom={0.86} className="origin-left">
          <h2 className="max-w-[24ch] text-6xl text-ink-950">{statement.title}</h2>
        </ScrollFade>
        <Reveal delay={0.15} blur={false}>
          <p className="mt-10 max-w-[52ch] text-xl leading-relaxed text-ink-950 md:ml-auto">
            {statement.body}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
