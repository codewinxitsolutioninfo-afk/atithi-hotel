export const locales = ["en", "mr", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; native: string; htmlLang: string; og: string; hreflang: string }> = {
  en: { label: "English", native: "English", htmlLang: "en-IN", og: "en_IN", hreflang: "en-IN" },
  mr: { label: "Marathi", native: "मराठी", htmlLang: "mr-IN", og: "mr_IN", hreflang: "mr-IN" },
  hi: { label: "Hindi", native: "हिन्दी", htmlLang: "hi-IN", og: "hi_IN", hreflang: "hi-IN" },
};

export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Build a locale-prefixed path: localePath("mr", "/menu") -> "/mr/menu" */
export const localePath = (locale: Locale, path = "/") => `/${locale}${path === "/" ? "" : path}`;

/** Swap the locale segment of a pathname */
export const switchLocalePath = (pathname: string, to: Locale) => {
  const parts = pathname.split("/");
  if (hasLocale(parts[1] ?? "")) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
};
