"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { segments, type SegmentSlug } from "@/config/segments";
import { getSolution } from "@/config/solutions";
import { buttonClasses } from "@/components/ui/button-link";
import { contactHref } from "@/lib/contact-prefill";
import { cn } from "@/lib/cn";

const optionClasses =
  "flex cursor-pointer items-start gap-3 rounded-[var(--radius-card)] border px-4 py-3 transition-colors has-[:checked]:border-brand-violet has-[:checked]:bg-brand-violet/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-violet border-line bg-white hover:border-brand-violet/40";

function Radio({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: string }) {
  return (
    <label className={optionClasses}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="mt-1 size-4 shrink-0 accent-brand-violet" />
      <span className="font-medium">{children}</span>
    </label>
  );
}

/** "Encontre soluções para sua operação": segmento + desafio → soluções sugeridas → contato pré-preenchido. */
export function SolutionFinder() {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [segmentSlug, setSegmentSlug] = useState<SegmentSlug | null>(null);
  const [challengeIndex, setChallengeIndex] = useState<number | null>(null);

  const segment = segments.find((item) => item.slug === segmentSlug) ?? null;
  const challenge = segment && challengeIndex !== null ? segment.challenges[challengeIndex] : null;

  const reveal = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.25 } };

  return (
    <div className="grid gap-8 border border-line bg-white p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
      <div className="grid content-start gap-8">
        <fieldset>
          <legend className="mb-3 font-semibold">1. Qual é a sua operação?</legend>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {segments.map((item) => (
              <Radio
                key={item.slug}
                name={`${id}-segmento`}
                checked={segmentSlug === item.slug}
                onChange={() => {
                  setSegmentSlug(item.slug);
                  setChallengeIndex(null);
                }}
              >
                {item.title}
              </Radio>
            ))}
          </div>
        </fieldset>

        <AnimatePresence mode="wait" initial={false}>
          {segment ? (
            <motion.fieldset key={segment.slug} {...reveal}>
              <legend className="mb-3 font-semibold">2. O que mais pesa hoje?</legend>
              <div className="grid gap-2">
                {segment.challenges.map((item, index) => (
                  <Radio key={item.text} name={`${id}-desafio`} checked={challengeIndex === index} onChange={() => setChallengeIndex(index)}>
                    {item.text}
                  </Radio>
                ))}
              </div>
            </motion.fieldset>
          ) : null}
        </AnimatePresence>
      </div>

      <div aria-live="polite" className="flex min-h-64 flex-col border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
        <AnimatePresence mode="wait" initial={false}>
          {segment && challenge && challengeIndex !== null ? (
            <motion.div key={`${segment.slug}-${challengeIndex}`} className="flex h-full flex-col" {...reveal}>
              <p className="text-sm font-semibold text-brand-violet">Por onde começar</p>
              <ul className="mt-4 grid gap-5">
                {challenge.solutions.map((slug) => {
                  const solution = getSolution(slug);
                  return (
                    <li key={slug} className="flex gap-3">
                      <solution.icon className="mt-0.5 size-5 shrink-0 text-brand-violet" aria-hidden="true" />
                      <div>
                        <Link href={`/solucoes#${slug}`} className="type-display text-xl hover:text-brand-violet hover:underline">
                          {solution.title}
                        </Link>
                        <p className="mt-1 text-[15px] leading-relaxed text-body">{solution.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link href={contactHref(segment.slug, challengeIndex)} className={buttonClasses("primary", "mt-8 self-start")}>
                Conversar sobre esse desafio <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.div>
          ) : (
            <motion.p key="vazio" className={cn("my-auto max-w-sm leading-relaxed text-body")} {...reveal}>
              Escolha a sua operação e o desafio principal para ver por quais soluções começar.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
