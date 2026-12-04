import { AnimatedWords } from "@/components/effects/animated-words";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";

type PageHeroProps = { eyebrow: string; title: string; description: string };

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section
      data-pointer
      className="bg-night relative isolate flex min-h-80 items-center overflow-hidden border-b border-white/10 py-16 text-white sm:min-h-[390px]"
    >
      <TechBackdrop />
      <Container>
        <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
        <h1 className="type-display mt-4 mb-5 max-w-[820px] text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98]">
          <AnimatedWords text={title} step={0.06} />
        </h1>
        <p className="max-w-[680px] text-lg leading-relaxed text-white/75 motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.22,1,0.36,1)_0.45s_both]">
          {description}
        </p>
      </Container>
    </section>
  );
}
