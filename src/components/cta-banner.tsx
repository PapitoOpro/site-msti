import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section";

type CtaBannerProps = { eyebrow: string; title: string; label: string; href?: string };

export function CtaBanner({ eyebrow, title, label, href = "/contato" }: CtaBannerProps) {
  return (
    <section className="bg-white py-18 sm:py-26">
      <Container>
        <Reveal>
          <div
            data-pointer
            className="relative isolate flex min-h-70 overflow-hidden flex-col items-start justify-between gap-8 bg-[linear-gradient(120deg,var(--color-brand-indigo),var(--color-brand-violet))] px-6 py-8 text-white sm:p-12 lg:flex-row lg:items-end"
          >
            <TechBackdrop />
            <div>
              <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
              <h2 className="type-display mt-3 max-w-[700px] text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">{title}</h2>
            </div>
            <ButtonLink href={href} variant="light" className="shrink-0">
              {label} <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
