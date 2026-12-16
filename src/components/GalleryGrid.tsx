"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { photos, type Photo } from "@/data/gallery";
import { useI18n } from "@/i18n/I18nProvider";

const tags = ["All", "Food", "Ambience", "Events", "Outdoors"] as const;

export default function GalleryGrid() {
  const { t, locale } = useI18n();
  const [tag, setTag] = useState<(typeof tags)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo<Photo[]>(() => (tag === "All" ? photos : photos.filter((p) => p.tag === tag)), [tag]);

  const step = useCallback(
    (d: number) => setOpen((v) => (v === null ? v : (v + d + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {tags.map((tg) => (
          <button
            key={tg}
            onClick={() => setTag(tg)}
            aria-pressed={tag === tg}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${tag === tg ? "text-ink" : "border border-gold/20 text-cream/70 hover:text-cream"}`}
          >
            {tag === tg && <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-gold" />}
            <span className="relative">{t.gallery.filters[tg]}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.button
              layout
              key={p.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.03, 0.4) }}
              onClick={() => setOpen(i)}
              className={`group relative mb-5 block w-full overflow-hidden rounded-2xl border border-gold/10 break-inside-avoid ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
            >
              <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/90 via-transparent opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="flex w-full items-center justify-between p-5 text-left">
                  <div>
                    <p className="text-[0.65rem] tracking-[0.3em] text-gold uppercase">{t.gallery.filters[p.tag]}</p>
                    <p className="font-display text-xl text-cream">{p.alt[locale]}</p>
                  </div>
                  <ZoomIn className="text-gold" size={22} />
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-lg"
            onClick={() => setOpen(null)}
          >
            <button className="absolute top-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-cream hover:bg-gold hover:text-ink" aria-label={t.gallery.close}>
              <X />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-cream hover:bg-gold hover:text-ink md:left-8" aria-label={t.gallery.prev}>
              <ChevronLeft />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-cream hover:bg-gold hover:text-ink md:right-8" aria-label={t.gallery.next}>
              <ChevronRight />
            </button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={list[open].src}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="relative h-[78vh] w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={list[open].src} alt={list[open].alt[locale]} fill sizes="90vw" className="object-contain" />
                <figcaption className="absolute -bottom-10 w-full text-center text-sm text-cream/70">
                  {list[open].alt[locale]} · {open + 1} / {list.length}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
