import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { MethodologySteps } from "@/components/home/methodology-steps";
import { OperationMap } from "@/components/home/operation-map";
import { SegmentsCarousel } from "@/components/home/segments-carousel";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { differentials } from "@/config/company";
import { ecosystemLayers } from "@/config/ecosystem";
import { partners } from "@/config/partners";
import { getSolution } from "@/config/solutions";

function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="border-b border-line bg-ice/60">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24">
        <div>
          <h1 id="hero-titulo" className="type-display text-[clamp(3rem,7.2vw,5.75rem)] leading-[0.94] tracking-[-0.03em]">
            Tecnologia que conecta negócios.
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-body sm:text-xl">
            Sistemas, equipamentos, infraestrutura e serviços integrados em um só fluxo, do atendimento à gestão. Para food
            service, fast food e varejo.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contato">
              Conversar sobre minha operação <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/solucoes" variant="secondary">
              Ver soluções
            </ButtonLink>
          </div>
        </div>
        <OperationMap />
      </Container>
    </section>
  );
}

function SolutionLayers() {
  return (
    <Section labelledBy="camadas-titulo">
      <SectionHeading
        id="camadas-titulo"
        title="Um parceiro para todas as camadas da operação."
        description="Cada camada depende da outra. Por isso tratamos processos, sistemas, equipamentos e infraestrutura como um projeto só."
      />
      <div>
        <div className="border-t border-line">
          {ecosystemLayers.map((layer) => (
            <div key={layer.title} className="grid gap-4 border-b border-line py-6 md:grid-cols-[13rem_1fr] md:gap-8">
              <div>
                <h3 className="type-display text-2xl">{layer.title}</h3>
                <p className="mt-1 text-sm text-body">{layer.description}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
                {layer.solutions.map((slug) => {
                  const solution = getSolution(slug);
                  return (
                    <li key={slug}>
                      <Link href={`/solucoes#${slug}`} className="group flex gap-3">
                        <solution.icon className="mt-0.5 size-5 shrink-0 text-brand-violet" aria-hidden="true" />
                        <span>
                          <span className="font-semibold group-hover:text-brand-violet group-hover:underline">{solution.title}</span>
                          <span className="mt-1 block text-[15px] leading-relaxed text-body">{solution.description}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href="/solucoes#suporte"
          className="group mt-4 flex items-start gap-4 border border-brand-violet/25 bg-ice p-6 md:grid md:grid-cols-[13rem_1fr] md:items-center md:gap-8"
        >
          <span className="flex items-center gap-3">
            <LifeBuoy className="size-6 shrink-0 text-brand-violet" aria-hidden="true" />
            <span className="type-display text-xl group-hover:text-brand-violet">Suporte e acompanhamento</span>
          </span>
          <span className="hidden text-body md:block">
            Atravessa todas as camadas: presente na implantação, no treinamento e depois que a operação está rodando.
          </span>
        </Link>
      </div>
    </Section>
  );
}

function Differentials() {
  return (
    <Section labelledBy="diferenciais-titulo">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="diferenciais-titulo" title="O jeito de trabalhar também é parte da solução." className="mb-0" />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {differentials.map((item) => (
            <div key={item.title} className="border-t-2 border-brand-violet pt-5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Methodology() {
  return (
    <section aria-labelledby="metodologia-titulo" className="bg-brand-indigo py-18 text-white sm:py-26">
      <Container>
        <div className="mb-14 max-w-[680px]">
          <h2 id="metodologia-titulo" className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
            Do diagnóstico ao acompanhamento.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Um processo claro para a tecnologia entrar na operação sem atrapalhar a rotina.
          </p>
        </div>
        <MethodologySteps />
      </Container>
    </section>
  );
}

function Partners() {
  return (
    <Section labelledBy="parceiros-titulo">
      <SectionHeading id="parceiros-titulo" title="Parceiros e tecnologias." className="mb-8" />
      {partners.length > 0 ? (
        <ul className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <li key={partner.name} className="flex justify-center">
              <Image src={partner.logo} alt={partner.name} width={140} height={48} className="h-10 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-dashed border-mist p-6 text-body">
          <strong className="text-ink">Pendente:</strong> os logotipos de parceiros e tecnologias serão exibidos aqui após confirmação das parcerias.
        </p>
      )}
    </Section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <SolutionLayers />
      <Section tone="ice" labelledBy="segmentos-titulo" className="overflow-hidden">
        <SectionHeading
          id="segmentos-titulo"
          title="Cada operação tem o seu ritmo."
          description="Food service e fast food são o nosso foco, com a mesma abordagem integrada para o varejo."
          className="mb-0"
        />
        <SegmentsCarousel />
      </Section>
      <Differentials />
      <Methodology />
      <Partners />
      <CtaBanner eyebrow="Próximo passo" title="Conte como a sua operação funciona hoje." label="Conversar sobre minha operação" />
    </main>
  );
}
