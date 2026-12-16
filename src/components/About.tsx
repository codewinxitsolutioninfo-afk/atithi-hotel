"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChefHat, Leaf, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";
import { useI18n } from "@/i18n/I18nProvider";

const pillarIcons = [Leaf, ChefHat, HeartHandshake];

export default function About() {
  const { t, href } = useI18n();
  const pillars = t.about.pillars.map((p, i) => ({ ...p, icon: pillarIcons[i] }));
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <div className="relative h-[520px] md:h-[640px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 h-[75%] w-[68%] overflow-hidden rounded-t-full rounded-b-3xl border border-gold/20">
            <Image src="/images/restaurant-interior.webp" alt={t.about.imgInterior} fill sizes="(min-width:1024px) 34vw, 70vw" className="object-cover transition duration-[1.5s] hover:scale-110" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute right-0 bottom-0 h-[55%] w-[52%] overflow-hidden rounded-3xl border-4 border-ink shadow-2xl shadow-black/60">
            <Image src="/images/paneer-butter-masala.webp" alt={t.about.imgDish} fill sizes="(min-width:1024px) 26vw, 50vw" className="object-cover transition duration-[1.5s] hover:scale-110" />
          </motion.div>
          <motion.div
            style={{ rotate }}
            aria-hidden
            className="absolute top-[52%] left-[56%] flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-ink md:h-36 md:w-36"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <defs>
                <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="9.5" letterSpacing="3" fill="#0e0a07" fontWeight="700">
                <textPath href="#circle">{t.about.badge}</textPath>
              </text>
            </svg>
            <Leaf size={30} />
          </motion.div>
        </div>

        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-gold/60" />
              <span className="text-xs font-semibold tracking-[0.35em] text-gold uppercase">{t.about.eyebrow}</span>
            </div>
            <h2 className="font-display text-4xl leading-[1.05] font-medium sm:text-5xl md:text-6xl">
              {t.about.titleA} <em className="text-gradient-gold font-semibold">{t.about.accent}</em>{t.about.titleB}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-cream/70">
              {t.about.text}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.1}>
                <div className="group h-full rounded-2xl border border-gold/15 bg-espresso/60 p-5 transition hover:-translate-y-1 hover:border-gold/50">
                  <p.icon className="text-gold transition group-hover:scale-110" size={26} />
                  <h3 className="mt-4 font-display text-xl text-cream">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/55">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.4}>
            <Link href={href("/banquets")} className="group mt-10 inline-flex items-center gap-2 font-semibold text-gold">
              {t.about.cta} <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
