"use client";

import { ArrowRight, Plus } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BulletList } from "@/components/bullet-list";
import { TechBackdrop } from "@/components/effects/tech-backdrop";
import { ecosystemLayers } from "@/config/ecosystem";
import { getSolution, solutions, type Solution, type SolutionSlug } from "@/config/solutions";
import { replaceHash, useLocationHash } from "@/lib/use-location-hash";
import { useMediaQuery } from "@/lib/use-media-query";

const DESKTOP = "(min-width: 1024px)";
const PANEL_ID = "solucao-painel";
const PANEL_TITLE_ID = "solucao-painel-titulo";
const EASE = [0.22, 1, 0.36, 1] as const;

const groups: readonly { title: string; solutions: SolutionSlug[] }[] = [
  ...ecosystemLayers.map(({ title, solutions: slugs }) => ({ title, solutions: slugs })),
  { title: "Em todas as camadas", solutions: ["suporte"] },
];

/** Painel: sai inteiro, entra em sequência (ícone, título, detalhes). */
const panelVariants = {
  enter: { opacity: 1 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
  leave: { opacity: 0, x: -12, transition: { duration: 0.16, ease: EASE } },
} satisfies Variants;

const blockVariants = {
  enter: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
} satisfies Variants;

const slugs = new Set<string>(solutions.map((solution) => solution.slug));

function isSolutionSlug(value: string): value is SolutionSlug {
  return slugs.has(value);
}

/** Rola até o item só se o topo dele ficou escondido sob o cabeçalho ou abaixo da tela. */
function revealItem(slug: SolutionSlug, smooth: boolean): void {
  const element = document.getElementById(slug);
  if (!element) return;
  const { top } = element.getBoundingClientRect();
  if (top < 80 || top > window.innerHeight - 120) {
    element.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }
}

type DetailsProps = { solution: Solution; onSelect: (slug: SolutionSlug) => void };

function SolutionDetails({ solution, onSelect }: DetailsProps) {
  return (
    <>
      <p className="max-w-[52ch] text-lg leading-relaxed text-body">{solution.description}</p>
      <div className="mt-8 grid gap-8">
        <div>
          <h3 className="font-semibold">O que envolve</h3>
          <BulletList items={solution.includes} className="mt-3" />
        </div>
        <div>
          <h3 className="font-semibold">Conecta-se com</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {solution.related.map((slug) => (
              <li key={slug}>
                <button
                  type="button"
                  onClick={() => onSelect(slug)}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium transition-colors hover:border-brand-violet hover:text-brand-violet"
                >
                  {getSolution(slug).title}
                  <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/**
 * Soluções por camada. Desktop: lista + painel fixo com a solução ativa. Celular: sanfona.
 * O estado fica no hash da URL (#slug), então os links de outras páginas abrem a solução certa.
 * Todo o conteúdo é renderizado no servidor.
 */
export function SolutionExplorer() {
  const hash = useLocationHash();
  const isDesktop = useMediaQuery(DESKTOP);
  const reduceMotion = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<SolutionSlug | null>(null);

  const selected = isSolutionSlug(hash) ? hash : null;
  const active = getSolution(selected ?? solutions[0].slug);
  const duration = reduceMotion ? 0 : 0.35;
  const rootRef = useRef<HTMLDivElement>(null);

  // Desktop: ao chegar por link (#slug), o navegador rola até o item da lista; garantir o painel inteiro à vista.
  useEffect(() => {
    if (!isDesktop || !selected) return;
    const frame = requestAnimationFrame(() => {
      const panel = document.getElementById(PANEL_ID);
      if (panel && panel.getBoundingClientRect().top < 90) {
        rootRef.current?.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [isDesktop, selected, reduceMotion]);

  function toggle(slug: SolutionSlug) {
    const next = !isDesktop && selected === slug ? null : slug;
    replaceHash(next);
    if (next && !isDesktop) setTimeout(() => revealItem(next, !reduceMotion), duration * 1000 + 20);
  }

  function jumpTo(slug: SolutionSlug) {
    replaceHash(slug);
    if (!isDesktop) setTimeout(() => revealItem(slug, !reduceMotion), duration * 1000 + 20);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="scroll-mt-28 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20">
        <div onPointerLeave={() => setHovered(null)}>
          {groups.map((group) => (
            <div key={group.title} className="mb-8 last:mb-0 lg:mb-6">
              <p className="mb-1 text-sm font-semibold text-body lg:px-4">{group.title}</p>
              {group.solutions.map((slug) => {
                const solution = getSolution(slug);
                const expanded = isDesktop ? active.slug === slug : selected === slug;
                const detailsId = `${slug}-detalhes`;
                return (
                  <article key={slug} id={slug} aria-labelledby={`${slug}-titulo`} className="scroll-mt-24 border-b border-line lg:border-0">
                    <h2 id={`${slug}-titulo`}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={isDesktop ? PANEL_ID : detailsId}
                        onClick={() => toggle(slug)}
                        onPointerEnter={() => setHovered(slug)}
                        className="group relative isolate flex w-full items-center gap-3 py-4 text-left text-lg font-semibold transition-colors aria-expanded:text-brand-violet lg:px-4 lg:py-2.5 lg:text-base"
                      >
                        {hovered === slug ? (
                          <motion.span
                            layoutId="solucoes-hover"
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 hidden bg-ice lg:block"
                            transition={{ duration: 0.25, ease: EASE }}
                          />
                        ) : null}
                        {active.slug === slug ? (
                          <motion.span
                            layoutId="solucoes-ativo"
                            aria-hidden="true"
                            className="absolute inset-y-1 left-0 hidden w-[3px] bg-brand-violet lg:block"
                            transition={{ duration: 0.35, ease: EASE }}
                          />
                        ) : null}
                        <solution.icon className="size-5 shrink-0 text-brand-violet" aria-hidden="true" />
                        <span className="flex-1">{solution.title}</span>
                        <Plus
                          aria-hidden="true"
                          className="size-5 shrink-0 text-body transition-transform duration-300 group-aria-expanded:rotate-45 lg:hidden"
                        />
                      </button>
                    </h2>
                    <motion.div
                      id={detailsId}
                      initial={false}
                      animate={selected === slug ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration, ease: EASE }}
                      inert={selected !== slug}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="pb-8 pl-8">
                        <SolutionDetails solution={solution} onSelect={jumpTo} />
                      </div>
                    </motion.div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>

        <div className="hidden lg:block">
          <div
            id={PANEL_ID}
            role="region"
            aria-labelledby={PANEL_TITLE_ID}
            data-pointer
            className="sticky top-28 min-h-[30rem] overflow-hidden border border-line bg-white shadow-[0_30px_80px_rgb(38_0_89/0.08)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.slug}
                initial="enter"
                animate="show"
                exit="leave"
                variants={panelVariants}
              >
                <div className="bg-night relative isolate overflow-hidden px-10 pt-10 pb-9 text-white xl:px-12">
                  <TechBackdrop />
                  <motion.span
                    variants={blockVariants}
                    className="grid size-14 place-items-center border border-white/15 bg-white/10 text-[#d9adff] shadow-[0_0_30px_rgb(184_28_255/0.35)]"
                  >
                    <active.icon className="size-7" aria-hidden="true" />
                  </motion.span>
                  <motion.p
                    variants={blockVariants}
                    id={PANEL_TITLE_ID}
                    className="type-display mt-6 text-[clamp(2rem,3.2vw,2.75rem)] leading-none"
                  >
                    {active.title}
                  </motion.p>
                </div>
                <motion.div variants={blockVariants} className="p-10 xl:p-12">
                  <SolutionDetails solution={active} onSelect={jumpTo} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
