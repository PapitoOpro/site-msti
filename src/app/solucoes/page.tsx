import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { solutions } from "@/config/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Soluções",
  description: "Soluções integradas de automação comercial, sistemas, equipamentos e infraestrutura.",
  path: "/solucoes",
});

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Soluções"
        title="Tudo conectado para a operação funcionar melhor."
        description="Uma visão integrada de sistemas, equipamentos, infraestrutura e serviços, orientada pelo processo de cada negócio."
      />
      <Section>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <article key={solution.slug} id={solution.slug} className="min-h-60 scroll-mt-24 border border-line p-7 sm:min-h-70">
              <solution.icon className="size-7 text-brand-violet" aria-hidden="true" />
              <h2 className="mt-12 mb-3 text-xl font-bold sm:mt-18">{solution.title}</h2>
              <p className="leading-relaxed text-body">{solution.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBanner eyebrow="Comece pelo desafio" title="Vamos entender sua operação antes de indicar soluções." label="Iniciar conversa" />
    </main>
  );
}
