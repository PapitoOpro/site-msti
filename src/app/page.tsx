import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { MethodologySteps } from "@/components/home/methodology-steps";
import { OperationMap } from "@/components/home/operation-map";
import { DifferentialArt } from "@/components/home/differential-art";
import { LayersExplorer } from "@/components/home/layers-explorer";
import { SegmentsGrid } from "@/components/home/segments-grid";
import { ShowcaseCarousel } from "@/components/home/showcase-carousel";
import { AnimatedWords } from "@/components/effects/animated-words";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { differentials } from "@/config/company";
import { cn } from "@/lib/cn";
import { getSelectedInstagramPosts } from "@/lib/instagram";

function Hero() {
  return (
    <section aria-labelledby="hero-titulo" data-pointer className="bg-night relative isolate overflow-hidden border-b border-white/10 text-white">
      <TechBackdrop />
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24">
        <div>
          <h1 id="hero-titulo" className="type-display text-[clamp(3rem,7.2vw,5.75rem)] leading-[0.94] tracking-[-0.03em]">
            <AnimatedWords text="Tecnologia que conecta negócios." highlight="conecta" />
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/75 motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.22,1,0.36,1)_0.55s_both] sm:text-xl">
            Sistemas, equipamentos, infraestrutura e serviços integrados em um só fluxo, do atendimento à gestão. Para food
            service, fast food e varejo.
          </p>
          <div className="mt-9 flex flex-col gap-3 motion-safe:animate-[fade-up_0.8s_cubic-bezier(0.22,1,0.36,1)_0.7s_both] sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contato" variant="light">
              Conversar sobre minha operação <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/solucoes" variant="outlineLight">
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
        eyebrow="Ecossistema"
        title="Um parceiro para todas as camadas da operação."
        description="Cada camada depende da outra. Por isso tratamos processos, sistemas, equipamentos e infraestrutura como um projeto só."
      />
      <div>
        <LayersExplorer />
        <Link
          href="/solucoes#suporte"
          data-pointer
          className="spotlight-card group mt-6 flex items-start gap-4 border border-brand-violet/25 bg-ice p-6 md:grid md:grid-cols-[13rem_1fr] md:items-center md:gap-8"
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

async function ShowcaseWithPosts() {
  const posts = await getSelectedInstagramPosts();
  return <ShowcaseCarousel posts={posts} />;
}

function Showcase() {
  return (
    <section aria-labelledby="vitrine-titulo" data-pointer className="bg-night relative isolate overflow-hidden py-18 text-white sm:py-26">
      <TechBackdrop />
      <Container>
        <div className="mb-10 max-w-[680px]">
          <Eyebrow tone="onDark" line className="mb-4">
            Na prática
          </Eyebrow>
          <h2 id="vitrine-titulo" className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
            Do projeto ao dia a dia da operação.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            O que entregamos em cada frente e como isso aparece nas operações que acompanhamos.
          </p>
        </div>
      </Container>
      <Suspense fallback={<ShowcaseCarousel />}>
        <ShowcaseWithPosts />
      </Suspense>
    </section>
  );
}

function Differentials() {
  return (
    <Section labelledBy="diferenciais-titulo" backdrop>
      <SectionHeading id="diferenciais-titulo" eyebrow="Diferenciais" title="O jeito de trabalhar também é parte da solução." />
      <div className="grid gap-4 md:grid-cols-3">
        {differentials.map((item, index) => {
          const wide = index === 0 || index === 3;
          return (
            <article
              key={item.title}
              data-pointer
              className={cn(
                "spotlight-card group flex flex-col gap-6 border border-line bg-white/85 p-5 backdrop-blur-sm transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_rgb(38_0_89/0.10)] sm:p-6",
                wide && "md:col-span-2 md:grid md:grid-cols-[1fr_1.15fr] md:items-center md:gap-8 lg:min-h-80",
              )}
            >
              <div className={cn(wide && "md:order-2 md:self-stretch")}>
                <DifferentialArt kind={item.art} className={cn(wide && "md:h-full md:min-h-56")} />
              </div>
              <div className={cn(wide && "md:pl-2")}>
                <span className="text-sm font-semibold text-brand-violet">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="type-display mt-2 text-2xl leading-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-body">{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Methodology() {
  return (
    <section aria-labelledby="metodologia-titulo" data-pointer className="relative isolate overflow-hidden bg-brand-indigo py-18 text-white sm:py-26">
      <TechBackdrop />
      <Container>
        <div className="mb-14 max-w-[680px]">
          <Eyebrow tone="onDark" line className="mb-4">
            Metodologia
          </Eyebrow>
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

export default function Home() {
  return (
    <main>
      <Hero />
      <SolutionLayers />
      <Showcase />
      <Section tone="ice" labelledBy="segmentos-titulo" backdrop>
        <SectionHeading
          id="segmentos-titulo"
          eyebrow="Segmentos"
          title="Cada operação tem o seu ritmo."
          description="Food service e fast food são o nosso foco, com a mesma abordagem integrada para o varejo."
          className="mb-0"
        />
        <SegmentsGrid />
      </Section>
      <Differentials />
      <Methodology />
      <CtaBanner eyebrow="Próximo passo" title="Conte como a sua operação funciona hoje." label="Conversar sobre minha operação" />
    </main>
  );
}
