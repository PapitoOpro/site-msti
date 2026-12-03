import Link from "next/link";
import { ArrowRight, Network } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { segments } from "@/config/segments";
import { featuredSolutions } from "@/config/solutions";

const ecosystemPositions = [
  "top-4 left-1/2 -translate-x-1/2",
  "top-1/2 right-2 -translate-y-1/2",
  "bottom-4 left-1/2 -translate-x-1/2",
  "top-1/2 left-2 -translate-y-1/2",
];

export default function Home() {
  return (
    <main>
      <section className="overflow-hidden bg-[linear-gradient(135deg,#fbfaff_0%,#f5f3fa_58%,#eee7fa_100%)]">
        <Container className="grid items-center gap-5 pt-14 pb-10 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-0">
          <div>
            <Eyebrow>Tecnologia integrada</Eyebrow>
            <h1 className="mt-4 mb-6 max-w-[760px] text-[clamp(2.75rem,6vw,4.875rem)] leading-[0.98] font-bold tracking-[-0.065em]">
              Conectamos tecnologia para seu negócio <span className="text-brand-violet">avançar.</span>
            </h1>
            <p className="max-w-[610px] text-base leading-relaxed text-body sm:text-lg">
              Sistemas, equipamentos, infraestrutura e suporte trabalhando juntos para tornar sua operação mais eficiente.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contato">
                Conversar sobre minha operação <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/solucoes" variant="secondary">
                Conhecer soluções
              </ButtonLink>
            </div>
          </div>

          <div
            role="img"
            aria-label="Ecossistema: gestão, integração, equipamentos e PDV conectados à sua operação"
            className="relative mx-auto aspect-square w-full max-w-[480px] rounded-full border border-brand-violet/10 bg-[radial-gradient(circle,rgb(184_28_255/0.1)_0_20%,rgb(74_0_168/0.07)_21%_42%,transparent_43%)]"
          >
            <span aria-hidden="true" className="absolute inset-[12%] rounded-full border border-brand-violet/12" />
            <span aria-hidden="true" className="absolute inset-[23%] rounded-full border border-brand-violet/12" />
            <div className="absolute top-1/2 left-1/2 z-10 grid size-30 -translate-1/2 place-content-center justify-items-center gap-2 rounded-full bg-[linear-gradient(145deg,var(--color-brand-violet),var(--color-brand-indigo))] text-white shadow-[0_24px_60px_rgb(38_0_89/0.22)] sm:size-38">
              <Network size={32} aria-hidden="true" />
              <strong className="text-sm">Sua operação</strong>
            </div>
            {featuredSolutions.slice(0, 4).map((solution, index) => (
              <div
                key={solution.slug}
                aria-hidden="true"
                className={`absolute z-10 grid size-22 place-content-center justify-items-center gap-1.5 rounded-full border border-brand-violet/12 bg-white/95 text-center text-[11px] font-semibold shadow-[0_14px_35px_rgb(38_0_89/0.09)] sm:size-28 sm:text-xs ${ecosystemPositions[index]}`}
              >
                <solution.icon className="size-5 text-brand-violet sm:size-6" />
                <span className="px-2 leading-tight">{solution.shortTitle}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section labelledBy="ecossistema-titulo">
        <SectionHeading id="ecossistema-titulo" eyebrow="Ecossistema integrado" title="Uma solução completa começa pelas conexões certas." />
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {featuredSolutions.map((solution, index) => (
            <article key={solution.slug} className="relative min-h-60 border-b border-line px-6 py-7 sm:border-r sm:[&:nth-child(odd)]:border-l lg:border-b-0 lg:[&:first-child]:border-l lg:[&:nth-child(3)]:border-l-0">
              <span className="text-xs text-body">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-12 mb-3 text-xl font-bold">{solution.title}</h3>
              <p className="pr-10 leading-relaxed text-body">{solution.description}</p>
              <Link
                href="/solucoes"
                aria-label={`Ver ${solution.title}`}
                className="absolute right-6 bottom-6 grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-brand-violet hover:text-brand-violet"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice" labelledBy="segmentos-titulo">
        <SectionHeading id="segmentos-titulo" eyebrow="Segmentos" title="Tecnologia adaptada ao ritmo de cada operação." />
        <div className="grid gap-4 lg:grid-cols-3">
          {segments.map((segment) => (
            <Link
              key={segment.slug}
              href="/segmentos"
              className="group min-h-70 border border-line bg-white p-8 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-brand-violet/35"
            >
              <segment.icon className="size-8 text-brand-violet" aria-hidden="true" />
              <h3 className="mt-16 mb-3 text-2xl font-bold">{segment.title}</h3>
              <p className="leading-relaxed text-body">{segment.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBanner eyebrow="Vamos conversar" title="Qual desafio sua operação precisa resolver?" label="Falar com um especialista" />
    </main>
  );
}
