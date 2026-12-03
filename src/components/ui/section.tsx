import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

type SectionProps = {
  children: ReactNode;
  tone?: "white" | "ice";
  className?: string;
  id?: string;
  labelledBy?: string;
};

export function Section({ children, tone = "white", className, id, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-18 sm:py-26", tone === "ice" ? "bg-ice" : "bg-white", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-11 max-w-[680px]", className)}>
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
        {title}
      </h2>
      {description ? <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-body">{description}</p> : null}
    </div>
  );
}

type EyebrowProps = { children: ReactNode; tone?: "brand" | "onDark"; className?: string };

export function Eyebrow({ children, tone = "brand", className }: EyebrowProps) {
  return <p className={cn("text-sm font-bold", tone === "onDark" ? "text-[#d9adff]" : "text-brand-violet", className)}>{children}</p>;
}
