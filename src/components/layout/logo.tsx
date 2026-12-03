import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

type LogoProps = { tone?: "dark" | "light"; className?: string };

/** Usa o logotipo configurado; sem logo, exibe marca geométrica provisória + nome. */
export function Logo({ tone = "dark", className }: LogoProps) {
  const { logo, name } = siteConfig;

  return (
    <Link
      href="/"
      aria-label={`${name}: página inicial`}
      className={cn("inline-flex items-center gap-2.5 font-bold tracking-[-0.02em]", tone === "light" ? "text-white" : "text-ink", className)}
    >
      {logo.src ? (
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} priority className="h-9 w-auto" />
      ) : (
        <>
          <span aria-hidden="true" className="relative grid size-9 place-items-center rounded-[var(--radius-card)] bg-brand-violet">
            <span className="size-3 rotate-45 border-2 border-white" />
          </span>
          <span>{name}</span>
        </>
      )}
    </Link>
  );
}
