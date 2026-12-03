import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Eyebrow, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Empresa",
  description: "Conheça o propósito e a forma de atuação da empresa.",
  path: "/empresa",
});

const values = [
  { title: "Visão integrada", text: "Considerar sistemas, infraestrutura e processos como partes de um mesmo ecossistema." },
  { title: "Proximidade", text: "Ouvir a necessidade real e acompanhar a evolução da operação." },
  { title: "Eficiência", text: "Buscar soluções que simplifiquem tarefas e apoiem o crescimento com organização." },
];

export default function CompanyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Empresa"
        title="Conectar tecnologia, processos e pessoas."
        description="A atuação parte do entendimento da operação para integrar sistemas, equipamentos e serviços em soluções coerentes com o negócio."
      />
      <Section>
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Propósito</Eyebrow>
            <h2 className="mt-3.5 max-w-[520px] text-[clamp(2.25rem,5vw,3.625rem)] leading-[1.05] font-bold tracking-[-0.05em]">
              Transformar complexidade em soluções claras.
            </h2>
          </div>
          <div className="grid gap-5 border-t border-line pt-6 text-lg leading-[1.75] text-body">
            <p>
              A forma de atuação combina análise da necessidade, planejamento, implantação e acompanhamento técnico, buscando
              decisões sustentáveis para o dia a dia da operação.
            </p>
            <p className="border-l-2 border-brand-violet/30 pl-4 text-base">
              <strong className="text-ink">Pendente:</strong> história, visão e informações institucionais serão incluídas após
              validação dos dados oficiais da empresa.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="ice">
        <div className="grid gap-4 lg:grid-cols-3">
          {values.map((value, index) => (
            <article key={value.title} className="min-h-60 border border-line bg-white p-7">
              <span className="text-sm text-body">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-16 mb-3 text-[22px] font-bold">{value.title}</h2>
              <p className="leading-relaxed text-body">{value.text}</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBanner eyebrow="Conheça o seu próximo passo" title="Vamos analisar sua operação em conjunto." label="Falar conosco" />
    </main>
  );
}
