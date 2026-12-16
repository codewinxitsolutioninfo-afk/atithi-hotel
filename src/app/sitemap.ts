import type { MetadataRoute } from "next";
import { navLinks } from "@/data/site";
import { defaultLocale, localeMeta, localePath, locales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

const priority: Record<string, number> = { "/": 1, "/menu": 0.9, "/banquets": 0.9, "/contact": 0.8, "/gallery": 0.7 };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return navLinks.flatMap(({ href }) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((l) => [localeMeta[l].hreflang, absoluteUrl(localePath(l, href))]),
    );
    languages["x-default"] = absoluteUrl(localePath(defaultLocale, href));
    return locales.map((l) => ({
      url: absoluteUrl(localePath(l, href)),
      lastModified,
      changeFrequency: href === "/menu" ? ("weekly" as const) : ("monthly" as const),
      priority: priority[href] ?? 0.5,
      alternates: { languages },
      images: href === "/gallery" ? [absoluteUrl("/og.jpg")] : undefined,
    }));
  });
}
