"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { useI18n } from "@/i18n/I18nProvider";

const dishImages = ["paneer-chilli", "paneer-butter-masala", "paneer-tikka", "dal-makhani", "stuffed-paratha", "veg-seekh-kebab"];

export default function SignatureDishes() {
  const { t, href } = useI18n();
  const dishes = t.dishes.items.map((d, i) => ({ ...d, img: `/images/${dishImages[i]}.webp` }));
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.dishes.eyebrow}
          title={t.dishes.title}
          accent={t.dishes.accent}
          text={t.dishes.text}
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/15">
                <Image src={d.img} alt={`${d.name} – ${t.meta.siteName}, Latur`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-xs tracking-[0.3em] text-gold uppercase">0{i + 1}</p>
                  <h3 className="mt-2 font-display text-3xl text-cream">{d.name}</h3>
                  <p className="mt-1 text-sm text-cream/60">{d.note}</p>
                </div>
                <span aria-hidden className="absolute top-5 right-5 flex h-11 w-11 scale-0 items-center justify-center rounded-full bg-gold text-ink transition duration-500 group-hover:scale-100">
                  <ArrowUpRight size={20} />
                </span>
              </TiltCard>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href={href("/menu")} className="inline-flex rounded-full border border-gold/50 px-8 py-4 font-semibold text-gold transition hover:bg-gold hover:text-ink">
            {t.common.viewMenu}
          </Link>
        </div>
      </div>
    </section>
  );
}
