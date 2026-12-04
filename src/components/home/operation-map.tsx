"use client";

import Link from "next/link";
import { MousePointerClick } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { ecosystemNodes, type EcosystemNodeId } from "@/config/ecosystem";
import { getSolution } from "@/config/solutions";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";

/* Geometria no viewBox 600×420. */
const VIEW = { width: 600, height: 420 };

type Box = { x: number; y: number; w: number; h: number };

const boxes: Record<Exclude<EcosystemNodeId, "servicos">, Box> = {
  atendimento: { x: 110, y: 80, w: 150, h: 52 },
  producao: { x: 490, y: 80, w: 150, h: 52 },
  pagamento: { x: 110, y: 250, w: 150, h: 52 },
  gestao: { x: 490, y: 250, w: 150, h: 52 },
  integracao: { x: 300, y: 165, w: 124, h: 56 },
  infraestrutura: { x: 300, y: 350, w: 520, h: 40 },
};

const servicesLabel = { x: 300, y: 396 };

type PathId = "a-h" | "h-p" | "h-pg" | "h-g" | "a-pg" | "p-g" | "pg-inf" | "g-inf" | "h-inf";

/* Ordem = caminho do pedido (desenho inicial). */
const paths: { id: PathId; d: string }[] = [
  { id: "a-h", d: "M185 80 H280 V137" },
  { id: "h-p", d: "M320 137 V80 H415" },
  { id: "h-pg", d: "M280 193 V250 H185" },
  { id: "h-g", d: "M320 193 V250 H415" },
  { id: "a-pg", d: "M110 106 V224" },
  { id: "p-g", d: "M490 106 V224" },
  { id: "h-inf", d: "M300 193 V330" },
  { id: "pg-inf", d: "M110 276 V330" },
  { id: "g-inf", d: "M490 276 V330" },
];

const connections: Record<EcosystemNodeId, PathId[]> = {
  integracao: ["a-h", "h-p", "h-pg", "h-g", "h-inf"],
  atendimento: ["a-h", "a-pg"],
  producao: ["h-p", "p-g"],
  pagamento: ["h-pg", "a-pg", "pg-inf"],
  gestao: ["h-g", "p-g", "g-inf"],
  infraestrutura: ["h-inf", "pg-inf", "g-inf"],
  servicos: paths.map((path) => path.id),
};

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

export function OperationMap() {
  const [selected, setSelected] = useState<EcosystemNodeId>("integracao");
  const reduceMotion = useReducedMotion();
  /* Pulsos contínuos só depois de hidratar e com movimento liberado. */
  const animateFlow = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const node = ecosystemNodes.find((item) => item.id === selected) ?? ecosystemNodes[0];
  const active = new Set(connections[selected]);

  const nodeButton = (id: EcosystemNodeId, style: CSSProperties, className: string) => {
    const item = ecosystemNodes.find((entry) => entry.id === id);
    if (!item) return null;
    const isSelected = selected === id;
    return (
      <motion.button
        key={id}
        type="button"
        aria-pressed={isSelected}
        onClick={() => setSelected(id)}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={style}
        className={cn(
          "absolute -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-card)] border px-[0.6em] text-center leading-tight font-semibold transition-colors duration-200",
          isSelected
            ? "border-brand-neon bg-brand-violet text-white shadow-[0_0_28px_rgb(184_28_255/0.55)]"
            : "border-white/15 bg-[#1b0540]/85 text-white/90 backdrop-blur-sm hover:border-[#d9adff]/70 hover:text-white",
          className,
        )}
      >
        {item.label}
      </motion.button>
    );
  };

  return (
    /* Painel tipo console: borda em degradê neon e fundo próprio, separado do grid do topo. */
    <div className="rounded-[14px] bg-[linear-gradient(140deg,rgb(184_28_255/0.75),rgb(255_255_255/0.12)_35%,rgb(255_255_255/0.06)_65%,rgb(74_0_168/0.6))] p-px shadow-[0_40px_120px_rgb(0_0_0/0.5),0_0_90px_rgb(74_0_168/0.35)] motion-safe:animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_0.35s_both]">
      <div className="overflow-hidden rounded-[13px] bg-[linear-gradient(180deg,#1e0548_0%,#140232_100%)]">
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-3 text-xs"
        >
          <span className="flex items-center gap-2.5 font-semibold text-white/90">
            <span className="size-2 rounded-full bg-brand-neon shadow-[0_0_10px_2px_rgb(184_28_255/0.8)]" />
            Mapa da operação
          </span>
          <span className="flex items-center gap-1.5 text-white/55">
            <MousePointerClick className="size-3.5" />
            Selecione uma parte
          </span>
        </div>
        <div className="px-3 pt-3 sm:px-5 sm:pt-4">
          <div
            role="group"
            aria-label="Mapa da operação: selecione uma parte para ver as soluções envolvidas"
            className="@container relative aspect-[600/420] w-full text-[clamp(11px,2.35cqw,14px)]"
          >
            <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} className="absolute inset-0 size-full" aria-hidden="true">
              <motion.rect
                x={12}
                y={24}
                width={576}
                height={372}
                rx={10}
                fill="none"
                strokeDasharray="4 6"
                className={cn("transition-colors duration-300", selected === "servicos" ? "stroke-brand-neon" : "stroke-white/20")}
                strokeWidth={1.25}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.9 }}
              />
              {paths.map((path, index) => (
                <motion.path
                  key={path.id}
                  d={path.d}
                  fill="none"
                  strokeWidth={1.5}
                  className="stroke-white/15"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.3 + index * 0.18, ease: "easeInOut" }}
                />
              ))}
              {paths
                .filter((path) => active.has(path.id))
                .map((path) => (
                  <motion.path
                    key={`${selected}-${path.id}`}
                    d={path.d}
                    fill="none"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    className="stroke-brand-neon"
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
                  />
                ))}
              <circle cx={300} cy={165} r={44} fill="none" className="stroke-brand-neon/35" strokeWidth={1} />
              {animateFlow ? (
                <>
                  <circle cx={300} cy={165} r={44} fill="none" className="stroke-brand-neon" strokeWidth={1}>
                    <animate attributeName="r" values="44;74" dur="2.8s" begin="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="2.8s" begin="2s" repeatCount="indefinite" />
                  </circle>
                  {paths.map((path, index) => {
                    const isActive = active.has(path.id);
                    const dur = isActive ? "1.9s" : "3.4s";
                    const begin = `${2.1 + index * 0.37}s`;
                    return (
                      <circle
                        key={`${selected}-pulse-${path.id}`}
                        r={isActive ? 3.2 : 2}
                        opacity={0}
                        className={isActive ? "fill-[#f3e0ff]" : "fill-white/50"}
                        style={isActive ? { filter: "drop-shadow(0 0 5px #b81cff)" } : undefined}
                      >
                        <animateMotion path={path.d} dur={dur} begin={begin} repeatCount="indefinite" />
                        <animate
                          attributeName="opacity"
                          values="0;1;1;0"
                          keyTimes="0;0.15;0.85;1"
                          dur={dur}
                          begin={begin}
                          repeatCount="indefinite"
                        />
                      </circle>
                    );
                  })}
                </>
              ) : null}
            </svg>

            {(Object.keys(boxes) as Array<keyof typeof boxes>).map((id) => {
              const box = boxes[id];
              return nodeButton(
                id,
                {
                  left: pct(box.x, VIEW.width),
                  top: pct(box.y, VIEW.height),
                  width: pct(box.w, VIEW.width),
                  height: pct(box.h, VIEW.height),
                },
                id === "integracao" ? "font-bold" : "",
              );
            })}
            {nodeButton(
              "servicos",
              { left: pct(servicesLabel.x, VIEW.width), top: pct(servicesLabel.y, VIEW.height) },
              "min-h-6 py-[0.45em] text-[0.9em] whitespace-nowrap",
            )}
          </div>
        </div>
        <div aria-live="polite" className="mx-5 mt-2 mb-6 min-h-44 border-t border-white/10 pt-5 sm:mx-7 sm:min-h-36">
          <p className="type-display text-2xl leading-tight">{node.title}</p>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-white/70">{node.description}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {node.solutions.map((slug) => {
              const solution = getSolution(slug);
              return (
                <li key={slug}>
                  <Link
                    href={`/solucoes#${slug}`}
                    className="inline-flex items-center gap-1.5 text-[#d9adff] hover:text-white hover:underline"
                  >
                    <solution.icon className="size-4" aria-hidden="true" />
                    {solution.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
