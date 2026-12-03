"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { NavItem } from "@/config/site";
import { buttonClasses } from "@/components/ui/button-link";
import { cn } from "@/lib/cn";

type SiteNavProps = { items: NavItem[]; cta: NavItem };

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ items, cta }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm font-semibold lg:flex">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className="transition-colors hover:text-brand-violet aria-[current=page]:text-brand-violet"
          >
            {item.label}
          </Link>
        ))}
        <Link href={cta.href} className={buttonClasses("primary", "min-h-11 bg-brand-indigo px-4 hover:bg-brand-violet")}>
          {cta.label}
        </Link>
      </nav>

      <button
        type="button"
        className="grid size-11 place-items-center rounded-[var(--radius-card)] text-ink lg:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav
        id={panelId}
        aria-label="Navegação principal (móvel)"
        hidden={!open}
        className="absolute inset-x-4 top-[calc(100%+8px)] grid gap-1 border border-line bg-white p-4 shadow-[0_18px_50px_rgb(38_0_89/0.12)] lg:hidden"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={cn("rounded-[var(--radius-card)] px-3 py-3 font-semibold hover:bg-ice aria-[current=page]:text-brand-violet")}
          >
            {item.label}
          </Link>
        ))}
        <Link href={cta.href} onClick={close} className={buttonClasses("primary", "mt-2")}>
          {cta.label}
        </Link>
      </nav>
    </>
  );
}
