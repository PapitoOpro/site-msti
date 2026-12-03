import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { segmentHref, type Segment } from "@/config/segments";

export function SegmentCard({ segment }: { segment: Segment }) {
  return (
    <article className="flex h-full flex-col border border-line bg-white p-7 sm:p-9">
      <segment.icon className="size-8 text-brand-violet" aria-hidden="true" />
      <h3 className="type-display mt-10 text-[clamp(2rem,3.4vw,2.75rem)] leading-none">{segment.title}</h3>
      <p className="mt-3 text-body">{segment.audience.join(", ")}</p>
      <p className="mt-6 text-lg leading-relaxed">{segment.summary}</p>
      <ul className="mt-6 grid gap-2 border-t border-line pt-5 text-[15px] leading-relaxed text-body">
        {segment.challenges.map((challenge) => (
          <li key={challenge.text} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-brand-violet" />
            {challenge.text}
          </li>
        ))}
      </ul>
      <Link href={segmentHref(segment.slug)} className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-brand-violet hover:underline">
        Como atendemos {segment.title}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
