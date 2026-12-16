"use client";
import { AnimatePresence, motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

// Real Google reviews from the restaurant's Google listing live in the dictionaries (testimonials.reviews).
// Add more quotes there (with the guest's permission) as you collect them.

export default function Testimonials() {
  const { t } = useI18n();
  const reviews = t.testimonials.reviews;
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, [reviews.length]);
  const r = reviews[i];

  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} accent={t.testimonials.accent} />
        <div className="relative mt-16 min-h-[220px] text-center">
          <Quote className="mx-auto text-gold/40" size={56} />
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
              transition={{ duration: 0.7 }}
            >
              <blockquote className="mt-6 font-display text-3xl leading-snug text-cream italic md:text-5xl">“{r.text}”</blockquote>
              <div className="mt-8 flex items-center justify-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-3 font-semibold text-cream">{r.name}</p>
              <p className="text-xs tracking-[0.2em] text-cream/50 uppercase">{t.testimonials.source}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {reviews.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`${t.testimonials.reviewAria} ${k + 1}`}
              className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2 bg-cream/30"}`}
            />
          ))}
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          {site.ratings.map((rt, k) => (
            <motion.div
              key={rt.platform}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: k * 0.1, duration: 0.7 }}
              className="rounded-2xl border border-gold/15 bg-espresso/70 p-6 text-center backdrop-blur"
            >
              <p className="text-sm tracking-[0.2em] text-cream/60 uppercase">{rt.platform}</p>
              <p className="mt-2 font-display text-5xl font-semibold text-gold">{rt.score}<span className="text-2xl text-cream/40">/5</span></p>
              <p className="mt-1 text-xs text-cream/50">{t.testimonials.counts[rt.platform]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
