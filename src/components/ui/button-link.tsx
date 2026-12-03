import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "light";

const base =
  "inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-2.5 rounded-[var(--radius-card)] px-5 py-3 text-sm font-semibold transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-violet text-white hover:bg-brand-indigo",
  secondary: "border border-line bg-white text-ink hover:border-brand-violet/40",
  light: "bg-white text-brand-indigo hover:bg-ice",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string): string {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
    </Link>
  );
}
