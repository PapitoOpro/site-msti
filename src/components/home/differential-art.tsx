"use client";

import type { DifferentialArt as ArtKind } from "@/config/company";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";

/* Cores por classe: o painel define `currentColor` (violeta; neon claro no hover do card). */
const faint = "stroke-current opacity-25";
const node = "fill-white stroke-current transition-colors duration-500 group-hover:fill-[#1b0540]";

function Hub() {
  const satellites = [
    { x: 28, y: 22, line: "M84 38 L140 70" },
    { x: 236, y: 22, line: "M236 38 L180 70" },
    { x: 28, y: 112, line: "M84 122 L140 90" },
    { x: 236, y: 112, line: "M236 122 L180 90" },
  ];
  return (
    <>
      {satellites.map((item) => (
        <g key={item.line}>
          <path d={item.line} className={faint} strokeWidth={2} />
          <path d={item.line} className="art-flow stroke-current" strokeWidth={2} strokeDasharray="4 6" />
          <rect x={item.x} y={item.y} width={56} height={26} rx={6} className={node} strokeWidth={1.5} />
          <path d={`M${item.x + 12} ${item.y + 10} h20 M${item.x + 12} ${item.y + 16} h32`} className={faint} strokeWidth={2} strokeLinecap="round" />
        </g>
      ))}
      <circle cx={160} cy={80} r={22} className="art-ping fill-none stroke-current" strokeWidth={1.5} />
      <circle cx={160} cy={80} r={22} className="fill-current" />
      <circle cx={160} cy={80} r={7} className="fill-white" />
    </>
  );
}

function Process() {
  const steps = [40, 100, 160];
  return (
    <>
      <path d="M49 80 H151" className={faint} strokeWidth={2} />
      {steps.map((x, index) => (
        <g key={x}>
          <circle cx={x} cy={80} r={11} className={node} strokeWidth={1.5} />
          <circle cx={x} cy={80} r={5} className="art-step fill-current" style={{ animationDelay: `${index * 0.45}s` }} />
        </g>
      ))}
      <path d="M171 80 H214" className="art-flow stroke-current" strokeWidth={2} strokeDasharray="4 6" />
      <path d="M208 74 L215 80 L208 86" className="fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <g className="art-step" style={{ animationDelay: "1.35s" }}>
        <rect x={222} y={44} width={72} height={50} rx={6} className="fill-current opacity-15" />
      </g>
      <rect x={222} y={44} width={72} height={50} rx={6} className="fill-none stroke-current" strokeWidth={1.5} />
      <path d="M234 58 h30 M234 68 h46 M234 78 h22" className={faint} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M252 94 v10 M264 94 v10 M238 108 h40" className="fill-none stroke-current" strokeWidth={1.5} strokeLinecap="round" />
    </>
  );
}

function Onsite() {
  const devices = [
    { x: 78, y: 56 },
    { x: 162, y: 46 },
    { x: 250, y: 70 },
    { x: 104, y: 120 },
    { x: 248, y: 118 },
  ];
  return (
    <>
      <rect x={28} y={20} width={264} height={120} rx={8} className="fill-none stroke-current opacity-50" strokeWidth={1.5} />
      <path d="M210 20 V140 M28 92 H128 M128 92 V140" className={faint} strokeWidth={1.5} />
      {[
        [160, 100],
        [184, 76],
        [160, 124],
        [60, 112],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={7} className={faint} fill="none" strokeWidth={1.5} />
      ))}
      {devices.map((device, index) => (
        <g key={`${device.x}-${device.y}`} className="art-pop" style={{ animationDelay: `${index * 0.35}s` }}>
          <circle cx={device.x} cy={device.y} r={9} className="fill-current opacity-20" />
          <circle cx={device.x} cy={device.y} r={4.5} className="fill-current" />
        </g>
      ))}
    </>
  );
}

const CHART = "M20 125 L70 108 L110 116 L150 84 L190 92 L230 58 L270 66 L300 34";

function Monitor() {
  const animate = useMediaQuery("(prefers-reduced-motion: no-preference)");
  return (
    <>
      <path d="M20 40 H300 M20 80 H300 M20 120 H300" className="stroke-current opacity-10" strokeWidth={1} />
      <path d={`${CHART} L300 150 L20 150 Z`} className="fill-current opacity-10" />
      <path d={CHART} className="fill-none stroke-current" strokeWidth={2.5} strokeLinejoin="round" />
      <circle r={9} cx={animate ? 0 : 300} cy={animate ? 0 : 34} className="fill-current opacity-20">
        {animate ? <animateMotion path={CHART} dur="3.6s" repeatCount="indefinite" /> : null}
      </circle>
      <circle r={4.5} cx={animate ? 0 : 300} cy={animate ? 0 : 34} className={node} strokeWidth={2.5}>
        {animate ? <animateMotion path={CHART} dur="3.6s" repeatCount="indefinite" /> : null}
      </circle>
    </>
  );
}

const arts: Record<ArtKind, () => React.JSX.Element> = { hub: Hub, process: Process, onsite: Onsite, monitor: Monitor };

/** Ilustração decorativa de um diferencial: escurece e fica neon no hover do card (`group`). */
export function DifferentialArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const Art = arts[kind];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "plate-grid relative h-44 overflow-hidden rounded-[var(--radius-card)] border border-line bg-ice text-brand-violet transition-colors duration-500 group-hover:border-brand-neon/40 group-hover:bg-[#12002b] group-hover:text-[#d9adff]",
        className,
      )}
    >
      <svg viewBox="0 0 320 160" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        <Art />
      </svg>
    </div>
  );
}
