import { cn } from "@/lib/cn";

type TechBackdropProps = { variant?: "dark" | "light"; className?: string };

/** Grid de fundo que acende perto do cursor. O pai precisa de `relative isolate` e `data-pointer`. */
export function TechBackdrop({ variant = "dark", className }: TechBackdropProps) {
  const light = variant === "light";
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10", className)}>
      <div className={cn("absolute inset-0", light ? "tech-grid-light" : "tech-grid")} />
      <div className={cn("absolute inset-0", light ? "tech-grid-light-glow" : "tech-grid-glow")} />
    </div>
  );
}
