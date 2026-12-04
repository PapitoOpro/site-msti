import { segments } from "@/config/segments";
import { SegmentCard } from "./segment-card";

/** Três segmentos lado a lado no desktop; no celular e no tablet, rolagem horizontal com encaixe. */
export function SegmentsGrid() {
  return (
    <div
      role="region"
      aria-label="Segmentos atendidos"
      tabIndex={0}
      className="-mx-4 mt-11 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-4 [scrollbar-width:thin] sm:-mx-5 sm:px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
    >
      {segments.map((segment) => (
        <div key={segment.slug} className="w-[86%] shrink-0 snap-start sm:w-[58%] lg:w-auto">
          <SegmentCard segment={segment} />
        </div>
      ))}
    </div>
  );
}
