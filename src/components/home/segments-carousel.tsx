"use client";

import dynamic from "next/dynamic";
import { segments } from "@/config/segments";
import { SegmentCard } from "./segment-card";

/** Fallback estático (SSR/sem JS) com a mesma proporção dos slides. */
function StaticSegments() {
  return (
    <div>
      <div className="mb-6 h-11" aria-hidden="true" />
      <div className="flex gap-4 lg:gap-5">
        {segments.map((segment) => (
          <div key={segment.slug} className="w-[92.6%] shrink-0 sm:w-[61%] lg:w-[41.5%]">
            <SegmentCard segment={segment} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Swiper lê relógio na renderização; carregá-lo só no cliente evita bloquear o prerender.
export const SegmentsCarousel = dynamic(() => import("./segments-swiper").then((mod) => mod.SegmentsSwiper), {
  ssr: false,
  loading: StaticSegments,
});
