import type { LucideIcon } from "lucide-react";
import type { InstagramPost } from "./instagram";
import { solutions } from "./solutions";

/** Carrossel da home: o que a empresa entrega, intercalado com publicações escolhidas do Instagram (src/config/instagram.ts). */
export type ShowcaseSlide =
  | { kind: "feature"; id: string; title: string; description: string; icon: LucideIcon; href: string }
  | ({ kind: "instagram"; id: string } & InstagramPost);

export const featureSlides: readonly ShowcaseSlide[] = solutions.map((solution) => ({
  kind: "feature",
  id: solution.slug,
  title: solution.title,
  description: solution.description,
  icon: solution.icon,
  href: `/solucoes#${solution.slug}`,
}));

/** Uma publicação a cada duas soluções, para os dois tipos se alternarem no centro. */
export function buildShowcase(features: readonly ShowcaseSlide[], posts: readonly InstagramPost[]): ShowcaseSlide[] {
  const slides: ShowcaseSlide[] = [];
  const queue = [...posts];
  features.forEach((feature, index) => {
    slides.push(feature);
    const post = index % 2 === 1 ? queue.shift() : undefined;
    if (post) slides.push({ kind: "instagram", id: post.href, ...post });
  });
  for (const post of queue) slides.push({ kind: "instagram", id: post.href, ...post });
  return slides;
}
