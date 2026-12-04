"use client";

import Link from "next/link";
import { inView } from "motion";
import { MotionConfig, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ecosystemLayers } from "@/config/ecosystem";
import { getSolution } from "@/config/solutions";
import { cn } from "@/lib/cn";

const GAP = 88;

/** Pilha 3D das camadas (decorativa): abre ao entrar na tela e destaca a camada da linha em foco. */
function LayerStack({ active, spread }: { active: number; spread: boolean }) {
  const middle = (ecosystemLayers.length - 1) / 2;

  return (
    <div aria-hidden="true" className="relative aspect-square w-full [perspective:1600px]">
      <div className="absolute inset-0 [transform:rotateX(58deg)_rotateZ(-40deg)] [transform-style:preserve-3d]">
        {ecosystemLayers.map((layer, index) => {
          const level = ecosystemLayers.length - 1 - index - middle;
          const isActive = index === active;
          const z = spread ? level * GAP + (isActive ? 28 : 0) : level * 10;
          return (
            <motion.div
              key={layer.title}
              initial={false}
              animate={{ z }}
              transition={{ type: "spring", stiffness: 110, damping: 18, delay: spread ? index * 0.06 : 0 }}
              className={cn(
                "absolute inset-[17%] rounded-[14px] border transition-[background-color,border-color,box-shadow] duration-500",
                isActive
                  ? "border-brand-neon bg-brand-violet shadow-[0_0_70px_rgb(184_28_255/0.45)]"
                  : "border-brand-violet/20 bg-white/80 shadow-[0_30px_60px_rgb(38_0_89/0.10)]",
              )}
            >
              <div className={cn("absolute inset-0 rounded-[inherit]", isActive ? "plate-grid-active" : "plate-grid")} />
              <span
                className={cn(
                  "type-display absolute bottom-[9%] left-[9%] text-[clamp(1rem,1.6vw,1.35rem)] transition-colors duration-500",
                  isActive ? "text-white" : "text-ink/70",
                )}
              >
                {layer.title}
              </span>
              <span
                className={cn(
                  "absolute top-1/2 left-1/2 size-3 -translate-1/2 rounded-full transition-colors duration-500",
                  isActive ? "bg-[#f3e0ff] shadow-[0_0_14px_4px_rgb(184_28_255/0.8)]" : "bg-brand-violet/25",
                )}
              />
              {isActive ? (
                <span className="absolute top-1/2 left-1/2 size-3 -translate-1/2 rounded-full bg-[#f3e0ff] motion-safe:animate-ping" />
              ) : null}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/** "Um parceiro para todas as camadas": lista navegável à direita, pilha 3D fixa à esquerda (desktop). */
export function LayersExplorer() {
  const stackRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const spread = useInView(stackRef, { once: true, amount: 0.35 });

  useEffect(() => {
    const stops = rowRefs.current.map((row, index) =>
      row
        ? inView(
            row,
            () => {
              setActive(index);
              // Devolver uma função mantém a linha observada; sem ela, o inView só dispara na primeira entrada.
              return () => undefined;
            },
            { margin: "-45% 0px -45% 0px" },
          )
        : () => undefined,
    );
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div ref={stackRef} className="hidden lg:block">
          <div className="sticky top-28">
            <LayerStack active={active} spread={spread} />
          </div>
        </div>

        <div className="border-t border-line">
          {ecosystemLayers.map((layer, index) => {
            const isActive = index === active;
            return (
              <div
                key={layer.title}
                ref={(element) => {
                  rowRefs.current[index] = element;
                }}
                data-active={isActive}
                className="relative grid gap-5 border-b border-line py-8 pl-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-8 bottom-8 left-0 w-0.5 origin-top transition-[background-color,transform] duration-500",
                    isActive ? "scale-y-100 bg-brand-violet" : "scale-y-50 bg-line",
                  )}
                />
                <div>
                  <span className={cn("text-sm font-semibold transition-colors", isActive ? "text-brand-violet" : "text-body")}>
                    Camada {index + 1}
                  </span>
                  <h3 className="type-display mt-1 text-3xl">{layer.title}</h3>
                  <p className="mt-1 text-body">{layer.description}</p>
                </div>
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {layer.solutions.map((slug) => {
                    const solution = getSolution(slug);
                    return (
                      <li key={slug}>
                        <Link href={`/solucoes#${slug}`} className="group flex gap-3">
                          <solution.icon className="mt-0.5 size-5 shrink-0 text-brand-violet" aria-hidden="true" />
                          <span>
                            <span className="font-semibold group-hover:text-brand-violet group-hover:underline">{solution.title}</span>
                            <span className="mt-1 block text-[15px] leading-relaxed text-body">{solution.description}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
