import type { MetadataRoute } from "next";
import { segmentHref, segments } from "@/config/segments";
import { getSiteUrl, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const pages = siteConfig.navigation.map((item) => ({
    url: new URL(item.href, siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const segmentPages = segments.map((segment) => ({
    url: new URL(segmentHref(segment.slug), siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...segmentPages];
}
