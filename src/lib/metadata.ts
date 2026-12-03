import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = { title: string; description: string; path: string };

/** Imagem gerada em src/app/opengraph-image.tsx. */
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${siteConfig.name}: ${siteConfig.slogan}` };

/** Metadados por página mantendo Open Graph completo (o objeto openGraph do layout não é mesclado, inclusive a imagem). */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      images: [ogImage],
    },
  };
}
