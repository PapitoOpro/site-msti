import { cn } from "@/lib/cn";

type BulletListProps = { items: string[]; className?: string; tone?: "light" | "dark" };

export function BulletList({ items, className, tone = "light" }: BulletListProps) {
  return (
    <ul className={cn("grid gap-2 leading-relaxed", tone === "dark" ? "text-white/80" : "text-body", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span aria-hidden="true" className={cn("mt-2.5 size-1.5 shrink-0", tone === "dark" ? "bg-brand-neon" : "bg-brand-violet")} />
          {item}
        </li>
      ))}
    </ul>
  );
}
