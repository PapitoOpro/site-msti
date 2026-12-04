import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BulletList } from "@/components/bullet-list";
import { CtaBanner } from "@/components/cta-banner";
import { Container } from "@/components/ui/container";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { getSegment, segmentHref, segments } from "@/config/segments";
import { getSolution } from "@/config/solutions";
import { contactHref } from "@/lib/contact-prefill";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return segments.map((segment) => ({ slug: segment.slug }));
}

export async function generateMetadata({ params }: PageProps<"/segmentos/[slug]">): Promise<Metadata> {
  const segment = getSegment((await params).slug);
  if (!segment) return {};
  return pageMetadata({ title: segment.title, description: `${segment.headline} ${segment.summary}`, path: segmentHref(segment.slug) });
}

export default async function SegmentPage({ params }: PageProps<"/segmentos/[slug]">) {
  const segment = getSegment((await params).slug);
  if (!segment) notFound();
  const others = segments.filter((item) => item.slug !== segment.slug);

  return (
    <main>
      <section data-pointer className="bg-night relative isolate overflow-hidden border-b border-white/10 py-16 text-white sm:py-20">
        <TechBackdrop />
        <Container>
          <nav aria-label="Trilha" className="text-sm text-white/70">
            <Link href="/segmentos" className="hover:text-white hover:underline">
              Segmentos
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{segment.title}</span>
          </nav>
          <div className="mt-8 flex items-center gap-3">
            <segment.icon className="size-7 text-[#d9adff]" aria-hidden="true" />
            <Eyebrow tone="onDark">{segment.title}</Eyebrow>
          </div>
          <h1 className="type-display mt-4 max-w-[860px] text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98]">{segment.headline}</h1>
          <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-white/75">{segment.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tipos de operação">
            {segment.audience.map((item) => (
              <li key={item} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm text-white/90">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section labelledBy="desafios-titulo">
        <SectionHeading id="desafios-titulo" title="Desafios comuns e por onde resolver." />
        <ol className="border-t border-line">
          {segment.challenges.map((challenge, index) => (
            <li key={challenge.text} className="grid gap-4 border-b border-line py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-10">
              <p className="type-display text-2xl leading-tight">{challenge.text}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {challenge.solutions.map((slug) => {
                  const solution = getSolution(slug);
                  return (
                    <li key={slug}>
                      <Link href={`/solucoes#${slug}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-violet hover:underline">
                        <solution.icon className="size-4" aria-hidden="true" />
                        {solution.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={contactHref(segment.slug, index)} className="inline-flex items-center gap-2 text-sm font-semibold hover:text-brand-violet hover:underline">
                Conversar sobre isso <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ice" labelledBy="solucoes-titulo">
        <SectionHeading id="solucoes-titulo" title="Soluções aplicáveis." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {segment.solutions.map((slug) => {
            const solution = getSolution(slug);
            return (
              <li key={slug}>
                <Link href={`/solucoes#${slug}`} data-pointer
                  className="spotlight-card group flex h-full flex-col border border-line bg-white p-6 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_rgb(38_0_89/0.12)]">
                  <solution.icon className="size-6 text-brand-violet transition-transform duration-300 ease-out group-hover:scale-110" aria-hidden="true" />
                  <h3 className="type-display mt-8 text-xl group-hover:text-brand-violet">{solution.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{solution.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="beneficios-titulo">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="beneficios-titulo" className="type-display text-3xl">
              Benefícios esperados
            </h2>
            <BulletList items={segment.benefits} className="mt-5 text-lg" />
          </div>
          <div>
            <h2 className="type-display text-3xl">Possibilidades de integração</h2>
            <BulletList items={segment.integrations} className="mt-5 text-lg" />
          </div>
        </div>
      </Section>

      <Section tone="ice" className="py-12 sm:py-14">
        <p className="text-sm font-semibold text-body">Outros segmentos</p>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={segmentHref(item.slug)} className="type-display inline-flex items-center gap-2 text-2xl hover:text-brand-violet">
                {item.title} <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        eyebrow={segment.title}
        title="Vamos entender a sua operação antes de indicar tecnologia."
        label="Conversar sobre minha operação"
        href={contactHref(segment.slug)}
      />
    </main>
  );
}
