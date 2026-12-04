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
      <Section backdrop>
        <ul className="grid gap-4">
          {segments.map((segment, index) => (
            <li key={segment.slug}>
              <Link
                href={segmentHref(segment.slug)}
                data-pointer
                className="spotlight-card group grid gap-6 border border-line bg-white/85 p-6 backdrop-blur-sm transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_rgb(38_0_89/0.10)] sm:p-8 md:grid-cols-[auto_15rem_1fr_auto] md:items-center md:gap-10"
              >
                <span className="bg-night grid size-18 place-items-center text-[#d9adff] shadow-[0_12px_30px_rgb(38_0_89/0.25)] transition-[background-color,box-shadow] duration-300 group-hover:bg-brand-violet group-hover:shadow-[0_0_34px_rgb(184_28_255/0.45)]">
                  <segment.icon className="size-8" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-sm font-semibold text-brand-violet">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="type-display mt-1 text-[clamp(2rem,3.5vw,2.75rem)] leading-none">{segment.title}</h2>
                </div>
                <div>
                  <p className="text-lg leading-relaxed">{segment.summary}</p>
                  <p className="mt-1 text-body">{segment.audience.join(", ")}</p>
                </div>
                <span className="inline-flex items-center gap-3 font-semibold text-brand-violet">
                  <span className="md:sr-only">Ver segmento</span>
                  <span className="grid size-12 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-brand-violet group-hover:bg-brand-violet group-hover:text-white">
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="ice" labelledBy="encontre-titulo" backdrop>
        <SectionHeading
          id="encontre-titulo"
          eyebrow="Por onde começar"
          title="Encontre soluções para a sua operação."
          description="Escolha o segmento e o desafio que mais pesa hoje para ver por onde começar."
        />
        <SolutionFinder />
      </Section>
      <CtaBanner eyebrow="Outro tipo de operação?" title="Conte como o seu negócio funciona." label="Conversar sobre minha operação" />
    </main>
  );
}
