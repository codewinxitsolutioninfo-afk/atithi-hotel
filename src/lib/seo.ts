import type { Metadata } from "next";
import { defaultLocale, localeMeta, localePath, locales, type Locale } from "@/i18n/config";
import { site } from "@/data/site";

export const absoluteUrl = (path: string) => `${site.url}${path}`;

/** hreflang alternates + canonical for one route, e.g. "/menu" */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].hreflang] = absoluteUrl(localePath(l, path));
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return { canonical: absoluteUrl(localePath(locale, path)), languages };
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/og.jpg",
  keywords,
  absoluteTitle = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: localeMeta[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].og),
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function breadcrumbJsonLd(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(localePath(locale, it.path)),
    })),
  };
}
