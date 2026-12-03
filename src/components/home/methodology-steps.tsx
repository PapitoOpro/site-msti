"use client";

import { motion, useReducedMotion } from "motion/react";
import { methodology } from "@/config/company";

/** Linha do processo que se desenha ao entrar na tela (único reveal da seção). */
export function MethodologySteps() {
  const reduceMotion = useReducedMotion();

  return (
    <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
      <motion.span
        aria-hidden="true"
        className="absolute top-[7px] left-[7px] h-[calc(100%-14px)] w-px origin-top bg-white/25 lg:top-[7px] lg:left-0 lg:h-px lg:w-full lg:origin-left"
        initial={reduceMotion ? false : { scaleX: 0, scaleY: 0 }}
        whileInView={{ scaleX: 1, scaleY: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {methodology.map((step, index) => (
        <motion.li
          key={step.title}
          className="relative pl-9 lg:pt-10 lg:pl-0"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.15 + index * 0.18 }}
        >
          <span aria-hidden="true" className="absolute top-0 left-0 size-[15px] rounded-full border-2 border-brand-neon bg-brand-indigo" />
          <span className="text-sm font-semibold text-[#d9adff]">Etapa {index + 1}</span>
          <h3 className="type-display mt-1 text-2xl">{step.title}</h3>
          <p className="mt-2 leading-relaxed text-white/75">{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
