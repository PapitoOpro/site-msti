import type { LucideIcon } from "lucide-react";
import { solutions } from "./solutions";

/**
 * Carrossel da home: o que a empresa entrega, intercalado com publicações do Instagram.
 *
 * Publicações: coloque a imagem em /public/instagram (proporção 4:5, ex.: 1080×1350) e acrescente a entrada abaixo.
 * Lista vazia = pendente; o carrossel mostra só as soluções.
 */
export type InstagramPost = {
  /** Caminho em /public, ex.: "/instagram/implantacao-loja.jpg". */
  image: string;
  /** Descrição da imagem para leitores de tela. */
  alt: string;
  /** Link da publicação, ex.: "https://www.instagram.com/p/XXXX/". */
  href: string;
};

export const instagramPosts: readonly InstagramPost[] = [];

export type ShowcaseSlide =
  | { kind: "feature"; id: string; title: string; description: string; icon: LucideIcon; href: string }
  | ({ kind: "instagram"; id: string } & InstagramPost);

const featureSlides: ShowcaseSlide[] = solutions.map((solution) => ({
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

export const showcaseSlides: readonly ShowcaseSlide[] = buildShowcase(featureSlides, instagramPosts);
