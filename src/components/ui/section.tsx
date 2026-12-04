import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Reveal } from "./reveal";
import { TechBackdrop } from "@/components/effects/tech-backdrop";

type SectionProps = {
  children: ReactNode;
  tone?: "white" | "ice";
  className?: string;
  id?: string;
  labelledBy?: string;
  /** Entrada ao rolar (padrão). Desligue em seções que já animam o próprio conteúdo. */
  reveal?: boolean;
  /** Grid claro que reage ao cursor, como nas superfícies escuras. */
  backdrop?: boolean;
};

export function Section({ children, tone = "white", className, id, labelledBy, reveal = true, backdrop = false }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-pointer={backdrop ? "" : undefined}
      className={cn("py-18 sm:py-26", tone === "ice" ? "bg-ice" : "bg-white", backdrop && "relative isolate overflow-hidden", className)}
    >
      {backdrop ? <TechBackdrop variant="light" /> : null}
      <Container>{reveal ? <Reveal>{children}</Reveal> : children}</Container>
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
      {eyebrow ? (
        <Eyebrow line className="mb-4">
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2 id={id} className="type-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02]">
        {title}
      </h2>
      {description ? <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-body">{description}</p> : null}
    </div>
  );
}

type EyebrowProps = { children: ReactNode; tone?: "brand" | "onDark"; line?: boolean; className?: string };

export function Eyebrow({ children, tone = "brand", line = false, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-sm font-bold",
        tone === "onDark" ? "text-[#d9adff]" : "text-brand-violet",
        line && "flex items-center gap-3 before:h-px before:w-10 before:bg-current",
        className,
      )}
    >
      {children}
    </p>
  );
}
