"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { ecosystemNodes, type EcosystemNodeId } from "@/config/ecosystem";
import { getSolution } from "@/config/solutions";
import { cn } from "@/lib/cn";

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
            ? "border-brand-violet bg-brand-violet text-white"
            : "border-line bg-white text-ink hover:border-brand-violet/50 hover:text-brand-violet",
          className,
        )}
      >
        {item.label}
      </motion.button>
    );
  };

  return (
    <div>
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
            className={cn("transition-colors duration-300", selected === "servicos" ? "stroke-brand-violet" : "stroke-mist/70")}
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
              className="stroke-mist/80"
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
                className="stroke-brand-violet"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              />
            ))}
          <circle cx={300} cy={165} r={44} fill="none" className="stroke-brand-neon/25" strokeWidth={1} />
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

      <div aria-live="polite" className="mt-6 min-h-44 border-t border-line pt-5 sm:min-h-36">
        <p className="type-display text-2xl leading-tight">{node.title}</p>
        <p className="mt-2 max-w-[60ch] leading-relaxed text-body">{node.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          {node.solutions.map((slug) => {
            const solution = getSolution(slug);
            return (
              <li key={slug}>
                <Link href={`/solucoes#${slug}`} className="inline-flex items-center gap-1.5 text-brand-violet hover:underline">
                  <solution.icon className="size-4" aria-hidden="true" />
                  {solution.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
