import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { differentials, institutional, methodology } from "@/config/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Empresa",
  description: "Propósito, visão e forma de atuação de uma integradora de soluções tecnológicas para o varejo e food service.",
  path: "/empresa",
});

function DraftNote() {
  return <span className="ml-2 align-middle text-xs font-semibold text-brand-purple">(texto sugerido, a validar)</span>;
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

      <Section labelledBy="historia-titulo">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 id="historia-titulo" className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
            Nossa história
          </h2>
          {history ? (
            <p className="text-lg leading-[1.75] text-body">{history}</p>
          ) : (
            <p className="self-start border border-dashed border-mist p-6 text-body">
              <strong className="text-ink">Pendente:</strong> a história da empresa será incluída após validação das informações
              oficiais (fundação, trajetória e marcos).
            </p>
          )}
        </div>
      </Section>

      <Section tone="ice">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="border-t-2 border-brand-violet pt-6">
            <h2 className="text-lg font-semibold">
              Propósito
              {purpose.draft ? <DraftNote /> : null}
            </h2>
            <p className="type-display mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">{purpose.text}</p>
          </div>
          <div className="border-t-2 border-brand-violet pt-6">
            <h2 className="text-lg font-semibold">
              Visão
              {vision.draft ? <DraftNote /> : null}
            </h2>
            <p className="type-display mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">{vision.text}</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="atuacao-titulo">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 id="atuacao-titulo" className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
              Forma de atuação
            </h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-body">
              Toda implantação segue o mesmo caminho, do entendimento da operação ao acompanhamento.
            </p>
          </div>
          <ol className="border-t border-line">
            {methodology.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5">
                <span className="type-display text-2xl text-brand-violet">{index + 1}</span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-body">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <section aria-labelledby="compromisso-titulo" className="bg-brand-indigo py-18 text-white sm:py-26">
        <Container>
          <h2 id="compromisso-titulo" className="type-display max-w-[680px] text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
            Compromisso com tecnologia que funciona no dia a dia.
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {differentials.map((item) => (
              <div key={item.title} className="border-t border-white/25 pt-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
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
