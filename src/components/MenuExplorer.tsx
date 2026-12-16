"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Flame, Search, Sparkles, Star, Leaf } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { menu } from "@/data/menu";
import { useI18n } from "@/i18n/I18nProvider";

function VegMark({ label }: { label: string }) {
  return (
    <span role="img" aria-label={label} className="inline-flex h-4 w-4 shrink-0 items-center justify-center border-2 border-emerald-500" title={label}>
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
    </span>
  );
}

const tagIcon = { "Chef's Special": Sparkles, Spicy: Flame, Bestseller: Star, "Jain available": Leaf } as const;

export default function MenuExplorer() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState(menu[0].id);
  const [q, setQ] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);

  const query = q.trim().toLowerCase();
  const results = useMemo(
    () =>
      query
        ? menu.flatMap((c) =>
            c.dishes
              .filter((d) => `${d.name[locale]} ${d.desc[locale]} ${d.name.en}`.toLowerCase().includes(query))
              .map((d) => ({ ...d, cat: c.title[locale] })),
          )
        : [],
    [query, locale],
  );
  const cat = menu.find((c) => c.id === active)!;

  useEffect(() => {
    tabsRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <div>
      <div className="relative mx-auto mb-10 max-w-xl">
        <Search className="absolute top-1/2 left-5 -translate-y-1/2 text-gold" size={18} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.menuPage.search}
          aria-label={t.menuPage.search}
          type="search"
          className="w-full rounded-full border border-gold/25 bg-espresso/80 py-4 pr-5 pl-12 text-cream placeholder:text-cream/40 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        />
      </div>

      {query ? (
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 text-sm text-cream/50">
            {results.length} {t.menuPage.results} “{q}”
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {results.map((d) => (
              <motion.div key={d.cat + d.name.en} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-gold/15 bg-espresso/60 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <VegMark label={t.common.vegetarian} />
                    <h3 className="font-display text-xl text-cream">{d.name[locale]}</h3>
                  </div>
                  <span className="font-sans font-semibold text-gold">₹{d.price}</span>
                </div>
                <p className="mt-1 text-sm text-cream/55">{d.desc[locale]}</p>
                <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-gold/70 uppercase">{d.cat}</p>
              </motion.div>
            ))}
          </div>
          {results.length === 0 && <p className="text-center text-cream/60">{t.menuPage.noResults}</p>}
        </div>
      ) : (
        <>
          <div ref={tabsRef} className="relative z-20 md:sticky md:top-[72px] -mx-5 mb-12 overflow-x-auto bg-ink/85 px-5 py-3 backdrop-blur-lg [scrollbar-width:none] md:mx-0 md:rounded-full md:border md:border-gold/15">
            <div className="flex w-max gap-1 md:mx-auto">
              {menu.map((c) => (
                <button
                  key={c.id}
                  data-id={c.id}
                  onClick={() => setActive(c.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition ${active === c.id ? "text-ink" : "text-cream/70 hover:text-cream"}`}
                >
                  {active === c.id && <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-gold" />}
                  <span className="relative">{c.title[locale]}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/20 lg:sticky lg:top-40">
                <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.2 }}>
                  <Image src={cat.image} alt={`${cat.title[locale]} – ${t.meta.siteName}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="absolute bottom-0 p-8">
                  <p className="text-xs tracking-[0.3em] text-gold uppercase">{cat.subtitle[locale]}</p>
                  <h2 className="mt-2 font-display text-5xl text-cream">{cat.title[locale]}</h2>
                </div>
              </div>

              <ul className="divide-y divide-gold/10">
                {cat.dishes.map((d, i) => (
                  <motion.li
                    key={d.name.en}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                    className="group py-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <VegMark label={t.common.vegetarian} />
                      <h3 className="font-display text-2xl text-cream transition group-hover:text-gold">{d.name[locale]}</h3>
                      <span className="mx-2 flex-1 border-b border-dashed border-gold/25" />
                      <span className="font-sans text-xl font-semibold text-gold">₹{d.price}</span>
                    </div>
                    <p className="mt-2 pl-7 text-sm text-cream/55">{d.desc[locale]}</p>
                    {d.tags && (
                      <div className="mt-3 flex flex-wrap gap-2 pl-7">
                        {d.tags.map((tag) => {
                          const Icon = tagIcon[tag];
                          return (
                            <span key={tag} className="inline-flex items-center gap-1 rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-gold-light uppercase">
                              <Icon size={11} /> {t.menuPage.tags[tag]}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
