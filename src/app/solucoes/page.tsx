import Link from "next/link";
import { BulletList } from "@/components/bullet-list";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { SolutionFinder } from "@/components/solution-finder";
import { Section, SectionHeading } from "@/components/ui/section";
import { ecosystemLayers } from "@/config/ecosystem";
import { getSolution, solutions } from "@/config/solutions";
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

      <Section className="pb-0 sm:pb-0" labelledBy="indice-titulo">
        <h2 id="indice-titulo" className="sr-only">
          Soluções por camada
        </h2>
        <nav aria-label="Soluções nesta página" className="grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemLayers.map((layer) => (
            <div key={layer.title}>
              <p className="text-sm font-semibold text-body">{layer.title}</p>
              <ul className="mt-2 grid gap-1.5">
                {layer.solutions.map((slug) => (
                  <li key={slug}>
                    <a href={`#${slug}`} className="font-semibold hover:text-brand-violet hover:underline">
                      {getSolution(slug).title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Section>

      <Section>
        <div className="grid">
          {solutions.map((solution) => (
            <article
              key={solution.slug}
              id={solution.slug}
              aria-labelledby={`${solution.slug}-titulo`}
              className="grid scroll-mt-24 gap-6 border-b border-line py-10 first:pt-0 lg:grid-cols-[1fr_1fr] lg:gap-16"
            >
              <div>
                <solution.icon className="size-7 text-brand-violet" aria-hidden="true" />
                <h2 id={`${solution.slug}-titulo`} className="type-display mt-5 text-[clamp(2rem,3.5vw,2.75rem)] leading-none">
                  {solution.title}
                </h2>
                <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-body">{solution.description}</p>
              </div>
              <div className="grid content-start gap-6 lg:pt-12">
                <div>
                  <h3 className="font-semibold">O que envolve</h3>
                  <BulletList items={solution.includes} className="mt-3" />
                </div>
                <div>
                  <h3 className="font-semibold">Conecta-se com</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {solution.related.map((slug) => (
                      <li key={slug}>
                        <a
                          href={`#${slug}`}
                          className="inline-block rounded-full border border-line px-3 py-1 text-sm font-medium transition-colors hover:border-brand-violet hover:text-brand-violet"
                        >
                          {getSolution(slug).title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice" labelledBy="encontre-titulo">
        <SectionHeading
          id="encontre-titulo"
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
