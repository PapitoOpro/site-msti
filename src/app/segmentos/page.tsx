import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { SolutionFinder } from "@/components/solution-finder";
import { Section, SectionHeading } from "@/components/ui/section";
import { segmentHref, segments } from "@/config/segments";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Segmentos",
  description: "Tecnologia integrada para food service, fast food e varejo.",
  path: "/segmentos",
});

export default function SegmentsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Segmentos"
        title="Cada operação tem o seu ritmo."
        description="Food service e fast food são o nosso foco, com a mesma abordagem integrada para o varejo. Escolha o segmento mais próximo da sua operação."
      />
      <Section>
        <ul className="border-t border-line">
          {segments.map((segment) => (
            <li key={segment.slug} className="border-b border-line">
              <Link
                href={segmentHref(segment.slug)}
                className="group grid gap-4 py-8 md:grid-cols-[auto_16rem_1fr_auto] md:items-center md:gap-10"
              >
                <segment.icon className="size-8 text-brand-violet" aria-hidden="true" />
                <h2 className="type-display text-[clamp(2rem,3.5vw,2.75rem)] leading-none group-hover:text-brand-violet">{segment.title}</h2>
                <div>
                  <p className="text-lg leading-relaxed">{segment.summary}</p>
                  <p className="mt-1 text-body">{segment.audience.join(", ")}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-brand-violet">
                  Ver segmento <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="ice" labelledBy="encontre-titulo">
        <SectionHeading
          id="encontre-titulo"
          title="Encontre soluções para a sua operação."
          description="Escolha o segmento e o desafio que mais pesa hoje para ver por onde começar."
        />
        <SolutionFinder />
      </Section>
      <CtaBanner eyebrow="Outro tipo de operação?" title="Conte como o seu negócio funciona." label="Conversar sobre minha operação" />
    </main>
  );
}
