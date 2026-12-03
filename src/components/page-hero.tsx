import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";

type PageHeroProps = { eyebrow: string; title: string; description: string };

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="flex min-h-80 items-center border-b border-line bg-[linear-gradient(135deg,#f9f8fd_0%,#f1ecfa_100%)] py-16 sm:min-h-[390px]">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="type-display mt-4 mb-5 max-w-[820px] text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98]">{title}</h1>
        <p className="max-w-[680px] text-lg leading-relaxed text-body">{description}</p>
      </Container>
    </section>
  );
}
