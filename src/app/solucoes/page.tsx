import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { SolutionExplorer } from "@/components/solution-explorer";
import { SolutionFinder } from "@/components/solution-finder";
import { Section, SectionHeading } from "@/components/ui/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Soluções",
  description: "Automação comercial, sistemas de gestão e PDV, integração, equipamentos, infraestrutura, implantação, treinamento e suporte.",
  path: "/solucoes",
});

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Soluções"
        title="Tudo conectado para a operação funcionar melhor."
        description="Oito frentes que funcionam em conjunto: o valor está na integração entre elas, orientada pelo processo de cada negócio."
      />

      <Section>
        <SolutionExplorer />
      </Section>

      <Section tone="ice" labelledBy="encontre-titulo" backdrop>
        <SectionHeading
          id="encontre-titulo"
          eyebrow="Por onde começar"
          title="Não sabe por onde começar?"
          description="Escolha o segmento e o desafio que mais pesa hoje. Mostramos as soluções mais indicadas para começar a conversa."
        />
        <SolutionFinder />
        <p className="mt-6 text-body">
          Atende outro tipo de operação?{" "}
          <Link href="/contato" className="font-semibold text-brand-violet hover:underline">
            Fale com a gente
          </Link>
          .
        </p>
      </Section>

      <CtaBanner eyebrow="Comece pelo desafio" title="Vamos entender a sua operação antes de indicar soluções." label="Conversar sobre minha operação" />
    </main>
  );
}
