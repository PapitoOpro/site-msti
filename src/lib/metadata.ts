import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = { title: string; description: string; path: string };

/** Metadados por página mantendo Open Graph completo (o objeto openGraph do layout não é mesclado). */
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
    },
  };
}
