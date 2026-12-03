import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { segments } from "@/config/segments";
import { getSolution } from "@/config/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Segmentos",
  description: "Tecnologia integrada para Food Service, Fast Food e varejo.",
  path: "/segmentos",
});

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold">{title}</h3>
      <ul className="mt-2 grid gap-1.5 text-[15px] leading-relaxed text-body">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-brand-violet" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SegmentsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Segmentos"
        title="Tecnologia no ritmo de cada operação."
        description="Cada segmento possui desafios próprios. Por isso, buscamos soluções coerentes com a rotina e os objetivos de cada negócio."
      />
      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {segments.map((segment) => (
            <article key={segment.slug} id={segment.slug} className="flex scroll-mt-24 flex-col gap-6 border border-line p-8">
              <segment.icon className="size-8 text-brand-violet" aria-hidden="true" />
              <div>
                <h2 className="text-[28px] font-bold">{segment.title}</h2>
                <p className="mt-2 text-sm text-body">{segment.audience.join(" · ")}</p>
              </div>
              <DetailList title="Desafios comuns" items={segment.challenges} />
              <DetailList title="Soluções aplicáveis" items={segment.solutions.map((slug) => getSolution(slug).title)} />
              <DetailList title="Benefícios" items={segment.benefits} />
              <DetailList title="Possibilidades de integração" items={segment.integrations} />
              <Link href="/contato" className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-violet hover:underline">
                Conversar sobre {segment.title} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
