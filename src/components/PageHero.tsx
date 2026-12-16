"use client";
import Image from "next/image";
import { motion } from "motion/react";

export default function PageHero({ title, accent, eyebrow, image, text }: { title: string; accent?: string; eyebrow: string; image: string; text?: string }) {
  return (
    <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden pb-20">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.25 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-4 text-xs font-semibold tracking-[0.35em] text-gold uppercase"
        >
          {eyebrow}
        </motion.p>
        <div className="overflow-hidden pb-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl leading-none font-medium text-cream sm:text-7xl md:text-8xl"
          >
            {title} {accent && <em className="text-gradient-gold font-semibold">{accent}</em>}
          </motion.h1>
        </div>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 max-w-2xl text-lg text-cream/70"
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
