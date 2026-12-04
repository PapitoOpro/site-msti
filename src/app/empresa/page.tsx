import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { MethodologySteps } from "@/components/home/methodology-steps";
import { differentials, institutional } from "@/config/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Empresa",
  description: "Propósito, visão e forma de atuação de uma integradora de soluções tecnológicas para o varejo e food service.",
  path: "/empresa",
});

function DraftNote({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className={`ml-2 align-middle text-xs font-semibold ${tone === "dark" ? "text-white/70" : "text-brand-purple"}`}>
      (texto sugerido, a validar)
    </span>
  );
}

export default function CompanyPage() {
  const { history, purpose, vision } = institutional;

  return (
    <main>
      <PageHero
        eyebrow="Empresa"
        title="Conectar tecnologia, processos e pessoas."
        description="Uma integradora de soluções tecnológicas para o varejo, com foco em food service: sistemas, equipamentos, infraestrutura e serviços trabalhando como um só."
      />

      <Section labelledBy="historia-titulo" backdrop>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow line className="mb-4">
              Quem somos
            </Eyebrow>
            <h2 id="historia-titulo" className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
              Nossa história
            </h2>
          </div>
          {history ? (
            <p className="text-lg leading-[1.75] text-body">{history}</p>
          ) : (
            <p className="self-start border border-dashed border-mist bg-white/85 p-6 text-body backdrop-blur-sm">
              <strong className="text-ink">Pendente:</strong> a história da empresa será incluída após validação das informações
              oficiais (fundação, trajetória e marcos).
            </p>
          )}
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          <div data-pointer className="bg-night relative isolate flex min-h-80 flex-col justify-between overflow-hidden p-8 text-white sm:p-10">
            <TechBackdrop />
            <h2 className="text-lg font-semibold text-[#d9adff]">
              Propósito
              {purpose.draft ? <DraftNote tone="dark" /> : null}
            </h2>
            <p className="type-display mt-10 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">{purpose.text}</p>
          </div>
          <div data-pointer className="spotlight-card flex min-h-80 flex-col justify-between border border-line bg-ice p-8 sm:p-10">
            <h2 className="text-lg font-semibold text-brand-violet">
              Visão
              {vision.draft ? <DraftNote /> : null}
            </h2>
            <p className="type-display mt-10 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">{vision.text}</p>
          </div>
        </div>
      </Section>

      <Section tone="ice" labelledBy="atuacao-titulo" backdrop>
        <SectionHeading
          id="atuacao-titulo"
          eyebrow="Metodologia"
          title="Forma de atuação"
          description="Toda implantação segue o mesmo caminho, do entendimento da operação ao acompanhamento."
          className="mb-14"
        />
        <MethodologySteps tone="light" />
      </Section>

      <section aria-labelledby="compromisso-titulo" data-pointer className="relative isolate overflow-hidden bg-brand-indigo py-18 text-white sm:py-26">
        <TechBackdrop />
        <Container>
          <Eyebrow tone="onDark" line className="mb-4">
            Compromisso
          </Eyebrow>
          <h2 id="compromisso-titulo" className="type-display max-w-[680px] text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
            Compromisso com tecnologia que funciona no dia a dia.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {differentials.map((item, index) => (
              <div
                key={item.title}
                data-pointer
                className="spotlight-card group border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-[translate,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-white/25"
              >
                <span className="type-display text-3xl text-[#d9adff]/50 transition-colors duration-300 group-hover:text-[#d9adff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{item.description}</p>
              </div>
            ))}
          </div>
          <Link href="/solucoes" className="mt-12 inline-flex items-center gap-2 font-semibold text-[#d9adff] hover:text-white hover:underline">
            Conhecer as soluções <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <CtaBanner eyebrow="Próximo passo" title="Vamos analisar sua operação em conjunto." label="Conversar sobre minha operação" />
    </main>
  );
}
