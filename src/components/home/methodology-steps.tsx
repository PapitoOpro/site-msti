"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { methodology } from "@/config/company";

/**
 * Linha do processo que se desenha ao entrar na tela (único reveal da seção).
 * O estado oculto só existe sob `motion-safe`: com movimento reduzido, o conteúdo já chega visível do servidor.
 */
export function MethodologySteps() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <ol ref={ref} data-state={inView ? "revealed" : "pending"} className="group/steps relative grid gap-10 lg:grid-cols-5 lg:gap-6">
      <span
        aria-hidden="true"
        className="absolute top-[7px] left-[7px] h-[calc(100%-14px)] w-px origin-top bg-white/25 motion-safe:transition-transform motion-safe:duration-1100 motion-safe:ease-in-out motion-safe:group-data-[state=pending]/steps:scale-0 lg:top-[7px] lg:left-0 lg:h-px lg:w-full lg:origin-left"
      />
      <span
        aria-hidden="true"
        className="steps-pulse absolute top-[4px] left-[4px] size-[7px] rounded-full bg-[#f3e0ff] shadow-[0_0_12px_3px_rgb(184_28_255/0.8)] lg:left-0"
      />
      {methodology.map((step, index) => (
        <li
          key={step.title}
          className="relative pl-9 motion-safe:transition-opacity motion-safe:duration-400 motion-safe:group-data-[state=pending]/steps:opacity-0 lg:pt-10 lg:pl-0"
          style={{ transitionDelay: `${150 + index * 180}ms` }}
        >
          <span aria-hidden="true" className="absolute top-0 left-0 size-[15px] rounded-full border-2 border-brand-neon bg-brand-indigo" />
          <span className="text-sm font-semibold text-[#d9adff]">Etapa {index + 1}</span>
          <h3 className="type-display mt-1 text-2xl">{step.title}</h3>
          <p className="mt-2 leading-relaxed text-white/75">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
