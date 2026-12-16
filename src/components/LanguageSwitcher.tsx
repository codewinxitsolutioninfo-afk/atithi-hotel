"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { localeMeta, locales, switchLocalePath, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

const remember = (l: Locale) => {
  document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
};

/** Dropdown for the desktop navbar */
export default function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.language}
        className="flex h-11 items-center gap-2 rounded-full border border-gold/30 px-3.5 text-sm text-cream/85 transition hover:border-gold hover:text-gold"
      >
        <Languages size={16} />
        <span className="hidden sm:inline">{localeMeta[locale].native}</span>
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-gold/20 bg-espresso/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
          >
            {locales.map((l) => (
              <li key={l} role="option" aria-selected={l === locale}>
                <Link
                  href={switchLocalePath(pathname, l)}
                  hrefLang={localeMeta[l].hreflang}
                  lang={localeMeta[l].htmlLang}
                  onClick={() => {
                    remember(l);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
                    l === locale ? "bg-gold/15 text-gold" : "text-cream/80 hover:bg-cream/5 hover:text-cream"
                  }`}
                >
                  <span>
                    {localeMeta[l].native}
                    {l !== "en" && <span className="ml-2 text-xs text-cream/40">{localeMeta[l].label}</span>}
                  </span>
                  {l === locale && <Check size={14} />}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Inline pill row for the mobile menu */
export function LanguagePills() {
  const { locale } = useI18n();
  const pathname = usePathname();
  return (
    <div className="flex gap-2">
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={localeMeta[l].hreflang}
          lang={localeMeta[l].htmlLang}
          onClick={() => remember(l)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            l === locale ? "border-gold bg-gold text-ink" : "border-gold/30 text-cream/80"
          }`}
        >
          {localeMeta[l].native}
        </Link>
      ))}
    </div>
  );
}
