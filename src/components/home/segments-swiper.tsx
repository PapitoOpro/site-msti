"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { segments } from "@/config/segments";
import { SegmentCard } from "./segment-card";

const controlClasses =
  "grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand-violet hover:text-brand-violet disabled:pointer-events-none disabled:opacity-35";

export function SegmentsSwiper() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const syncEdges = (instance: SwiperInstance) => setEdges({ start: instance.isBeginning, end: instance.isEnd });

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" className={controlClasses} onClick={() => swiper?.slidePrev()} disabled={edges.start} aria-label="Segmento anterior">
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" className={controlClasses} onClick={() => swiper?.slideNext()} disabled={edges.end} aria-label="Próximo segmento">
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <Swiper
        modules={[A11y, Keyboard]}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{
          prevSlideMessage: "Segmento anterior",
          nextSlideMessage: "Próximo segmento",
          slideLabelMessage: "{{index}} de {{slidesLength}}",
        }}
        spaceBetween={16}
        slidesPerView={1.08}
        breakpoints={{ 640: { slidesPerView: 1.6 }, 1024: { slidesPerView: 2.35, spaceBetween: 20 } }}
        onSwiper={(instance) => {
          setSwiper(instance);
          syncEdges(instance);
        }}
        onSlideChange={syncEdges}
        onResize={syncEdges}
        className="!overflow-visible"
      >
        {segments.map((segment) => (
          <SwiperSlide key={segment.slug} className="!h-auto">
            <SegmentCard segment={segment} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
