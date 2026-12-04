"use client";

import { inView } from "motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealState = "static" | "pending" | "revealed";

type RevealProps = { children: ReactNode; className?: string };

/**
 * Entrada ao rolar: sobe e aparece quando chega à tela.
 * Chega visível do servidor (sem JS, o conteúdo nunca some). Só esconde, depois de montar, o que está abaixo da dobra,
 * então nada pisca. Com movimento reduzido, as classes `motion-safe` não se aplicam e o conteúdo fica parado.
 */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;

    setState("pending");
    return inView(element, () => setState("revealed"), { amount: 0.15 });
  }, []);

  return (
    <div
      ref={ref}
      data-state={state}
      className={cn(
        "motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-safe:data-[state=pending]:translate-y-8 motion-safe:data-[state=pending]:opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
