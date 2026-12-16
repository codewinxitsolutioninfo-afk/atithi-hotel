"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import OpenStatus from "./OpenStatus";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

const slideImages = ["/images/entrance-night.webp", "/images/dining-hall.webp", "/images/paneer-chilli.webp", "/images/banquet-hall.webp"];

export default function Hero() {
  const { t, href } = useI18n();
  const slides = slideImages.map((src, k) => ({ src, caption: t.hero.slides[k] }));
  const words = t.hero.words;
  const [i, setI] = useState(0);
  // shorter intro when the preloader has already played this session
  const [base] = useState(() =>
    typeof window !== "undefined" && sessionStorage.getItem("atithi-loaded") ? 0.2 : 2.1,
  );
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: 7, ease: "linear" } }}
          >
            <Image src={slides[i].src} alt={`${slides[i].caption} – ${t.meta.siteName}`} fill priority={i === 0} fetchPriority={i === 0 ? "high" : "auto"} sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pt-28 pb-16 md:justify-center md:px-8 md:pt-20 md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: base, duration: 0.8 }}
          className="mb-6 flex flex-wrap items-center gap-4"
        >
          <span className="rounded-full border border-gold/40 bg-ink/40 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-gold uppercase backdrop-blur">
            {t.common.pureVegLatur}
          </span>
          <OpenStatus className="rounded-full bg-ink/40 px-3 py-1.5 text-cream/80 backdrop-blur" />
        </motion.div>

        <h1 className="font-display text-[3.2rem] leading-[0.95] font-medium text-cream sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          <span className="flex flex-wrap gap-x-[0.25em]">
            {words.map((w, idx) => (
              <span key={w + idx} className="overflow-hidden pb-2">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: base + 0.1 + idx * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>{" "}
              </span>
            ))}
          </span>{" "}
          <span className="block overflow-hidden pb-3">
            <motion.em
              className="text-gradient-gold inline-block font-semibold"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: base + 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.hero.accent}
            </motion.em>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: base + 0.8, duration: 0.8 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg"
        >
          {t.hero.textBefore} <span className="font-deva text-gold">अतिथि देवो भव</span>
          {t.hero.textAfter}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: base + 0.95, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href={href("/contact#reserve")}
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:bg-gold-light"
          >
            {t.common.reserveTable}
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </Link>
          <Link
            href={href("/menu")}
            className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-8 py-4 font-semibold text-cream backdrop-blur transition hover:border-gold hover:text-gold"
          >
            {t.common.exploreMenu}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: base + 1.2, duration: 1 }}
          className="mt-14 hidden flex-wrap gap-8 sm:flex"
        >
          {site.ratings.map((r) => (
            <div key={r.platform} className="flex items-center gap-3">
              <span className="font-display text-4xl font-semibold text-cream">{r.score}</span>
              <span className="text-xs leading-tight text-cream/60">
                <span className="flex text-gold">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={11} fill={k < Math.round(r.score) ? "currentColor" : "none"} />
                  ))}
                </span>
                {r.platform} · {t.testimonials.counts[r.platform]}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* slide indicators */}
      <div className="absolute right-5 bottom-10 z-10 hidden flex-col items-end gap-3 md:right-8 md:flex">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="font-display text-lg text-cream/80 italic"
          >
            {slides[i].caption}
          </motion.p>
        </AnimatePresence>
        <div className="flex gap-2">
          {slides.map((s, k) => (
            <button
              key={s.src}
              onClick={() => setI(k)}
              aria-label={`${t.hero.slideAria} ${k + 1}`}
              className="relative h-1 w-10 overflow-hidden rounded-full bg-cream/20"
            >
              {k === i && (
                <motion.span
                  className="absolute inset-0 origin-left bg-gold"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.5, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:flex flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-cream/50 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: base + 1.4 }}
      >
        {t.hero.scroll}
        <span className="relative h-12 w-px overflow-hidden bg-cream/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
