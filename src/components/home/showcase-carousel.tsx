"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "motion/react";
import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { InstagramPost } from "@/config/instagram";
import { buildShowcase, featureSlides, type ShowcaseSlide } from "@/config/showcase";
import { cn } from "@/lib/cn";

/** Distância circular até o centro, em cartões, no intervalo [-n/2, n/2). */
function wrapDistance(value: number, total: number): number {
  return ((((value + total / 2) % total) + total) % total) - total / 2;
}

function mod(value: number, total: number): number {
  return ((value % total) + total) % total;
}

/** Cartões laterais giram, encolhem e se aproximam do centro, como capas numa estante. */
function useCoverflow(distance: MotionValue<number>) {
  const rotateY = useTransform(distance, [-0.53, 0, 0.53], [20, 0, -20]);
  const scale = useTransform(distance, [-0.53, 0, 0.53], [0.7, 1, 0.7]);
  const pull = useTransform(distance, [-2.1, -0.53, 0.53, 2.1], [1, 0, 0, -1]);
  const x = useTransform(() => `${(distance.get() + pull.get()) * 100}%`);
  const zIndex = useTransform(distance, (value) => Math.max(0, Math.round(1000 - Math.abs(value) * 100)));
  const opacity = useTransform(distance, [-3.2, -2.6, 2.6, 3.2], [0, 1, 1, 0]);
  const shade = useTransform(distance, [-1, 0, 1], [0.55, 0, 0.55]);
  return { rotateY, scale, x, zIndex, opacity, shade };
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SlideContent({ slide, index, total }: { slide: ShowcaseSlide; index: number; total: number }) {
  if (slide.kind === "instagram") {
    return (
      <>
        <Image src={slide.image} alt={slide.alt} fill draggable={false} sizes="(min-width: 640px) 20rem, 15rem" className="object-cover" />
        <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-5 pt-14 pb-5 text-sm font-semibold text-white">
          <InstagramGlyph className="size-5" />
          Ver no Instagram
        </span>
      </>
    );
  }

  const Icon = slide.icon;
  return (
    <span className="flex h-full flex-col justify-between bg-gradient-to-br from-brand-violet via-brand-purple to-brand-indigo p-6 text-white sm:p-7">
      <span aria-hidden="true" className="plate-grid-active absolute inset-0" />
      <span className="relative flex items-start justify-between">
        <span className="grid size-12 place-items-center border border-white/25 bg-white/10 sm:size-14">
          <Icon className="size-6 sm:size-7" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold text-white/60 tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </span>
      <span className="relative">
        <span className="type-display block text-xl leading-tight sm:text-2xl">{slide.title}</span>
        <span className="mt-3 block text-sm leading-relaxed text-white/75 sm:text-base">{slide.description}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e6c8ff]">
          Conhecer <ArrowRight size={16} aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}

type SlideProps = {
  slide: ShowcaseSlide;
  index: number;
  total: number;
  position: MotionValue<number>;
  active: boolean;
  onSelect: (index: number) => void;
};

function Slide({ slide, index, total, position, active, onSelect }: SlideProps) {
  const distance = useTransform(position, (value) => wrapDistance(index - value, total));
  const { rotateY, scale, x, zIndex, opacity, shade } = useCoverflow(distance);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (active) return;
    event.preventDefault();
    onSelect(index);
  };

  const cardClass =
    "relative block size-full overflow-hidden border border-white/15 shadow-[0_20px_60px_rgb(0_0_0/0.55)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white";
  const label = `${index + 1} de ${total}`;
  const common = { tabIndex: active ? 0 : -1, onClick: handleClick, draggable: false, className: cardClass };

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      aria-hidden={!active}
      className="absolute inset-0"
      style={{ zIndex, opacity }}
    >
      <motion.div className="size-full will-change-transform" style={{ transformPerspective: 600, x, rotateY, scale }}>
        {slide.kind === "instagram" ? (
          <a href={slide.href} target="_blank" rel="noopener noreferrer" {...common}>
            <SlideContent slide={slide} index={index} total={total} />
          </a>
        ) : (
          <Link href={slide.href} {...common}>
            <SlideContent slide={slide} index={index} total={total} />
          </Link>
        )}
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0b0018]" style={{ opacity: shade }} />
      </motion.div>
    </motion.div>
  );
}

/** Coverflow infinito: arrastar, setas do teclado, botões ou clique no cartão lateral. */
const NO_POSTS: readonly InstagramPost[] = [];

export function ShowcaseCarousel({ posts = NO_POSTS }: { posts?: readonly InstagramPost[] }) {
  const slides = useMemo(() => buildShowcase(featureSlides, posts), [posts]);
  const total = slides.length;
  const position = useMotionValue(0);
  const target = useRef(0);
  const dragStart = useRef(0);
  const dragged = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const [rawActive, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  const goTo = useCallback(
    (next: number) => {
      target.current = next;
      setActive(mod(next, total));
      if (reduceMotion) {
        position.set(next);
        return;
      }
      animate(position, next, { type: "spring", stiffness: 170, damping: 26 });
    },
    [position, reduceMotion, total],
  );

  const step = (delta: number) => goTo(target.current + delta);
  const select = (index: number) => goTo(Math.round(position.get() + wrapDistance(index - position.get(), total)));

  const cardWidth = () => trackRef.current?.offsetWidth ?? 320;

  const handlePanStart = () => {
    position.stop();
    dragStart.current = position.get();
    dragged.current = false;
  };

  const handlePan = (_: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 6) dragged.current = true;
    position.set(dragStart.current - info.offset.x / cardWidth());
  };

  const handlePanEnd = (_: PointerEvent, info: PanInfo) => {
    const projected = position.get() - (info.velocity.x / cardWidth()) * 0.25;
    goTo(Math.round(projected));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  if (total === 0) return null;
  // A lista pode mudar entre renderizações (cache do Instagram renovado); o índice sempre cai dentro dela.
  const active = mod(rawActive, total);
  const current = slides[active];

  return (
    <div role="region" aria-roledescription="carrossel" aria-label="Soluções e publicações" onKeyDown={handleKeyDown}>
      <motion.div
        className="cursor-grab touch-pan-y py-6 select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent_0%,#000_12%,#000_88%,transparent_100%)] md:[mask-image:linear-gradient(to_right,transparent_6%,#000_25%,#000_75%,transparent_94%)]"
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        onClickCapture={(event) => {
          if (!dragged.current) return;
          event.preventDefault();
          event.stopPropagation();
          dragged.current = false;
        }}
      >
        <div ref={trackRef} className="relative mx-auto aspect-[4/5] w-60 sm:w-80">
          <div className="contents">
            {slides.map((slide, index) => (
              <Slide
                key={slide.id}
                slide={slide}
                index={index}
                total={total}
                position={position}
                active={index === active}
                onSelect={select}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Anterior"
          className="grid size-11 place-items-center border border-white/25 text-white transition-colors hover:bg-white/10"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => select(index)}
              aria-label={`Ir para ${index + 1} de ${total}`}
              aria-current={index === active ? "true" : undefined}
              className="grid size-6 place-items-center"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-[width,background-color] duration-300",
                  index === active ? "w-5 bg-brand-neon" : "w-1.5 bg-white/35",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Próximo"
          className="grid size-11 place-items-center border border-white/25 text-white transition-colors hover:bg-white/10"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {`${active + 1} de ${total}: ${current.kind === "feature" ? current.title : current.alt}`}
      </p>
    </div>
  );
}
