"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const spaceMeta = [
  { img: "/images/dining-hall.webp", href: "/menu" },
  { img: "/images/restaurant-ambience.webp", href: "/contact#reserve" },
  { img: "/images/banquet-hall.webp", href: "/banquets" },
  { img: "/images/lawns.webp", href: "/banquets" },
];

type Space = { title: string; kicker: string; text: string; img: string; href: string };


function Card({ s, i }: { s: Space; i: number }) {
  const { t, href } = useI18n();
  return (
    <div className="group relative h-[70vh] min-h-[460px] w-[85vw] shrink-0 overflow-hidden rounded-[2rem] border border-gold/15 sm:w-[60vw] lg:w-[42vw]">
      <Image src={s.img} alt={`${s.title} – ${t.meta.siteName}`} fill sizes="(min-width:1024px) 42vw, 85vw" className="object-cover transition duration-[1.4s] group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <span aria-hidden className="absolute top-6 left-7 font-display text-8xl leading-none text-cream/15">0{i + 1}</span>
      <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">{s.kicker}</p>
        <h3 className="mt-3 font-display text-4xl text-cream md:text-5xl">{s.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70 md:text-base">{s.text}</p>
        <Link href={href(s.href)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
          {t.common.learnMore} <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

export default function Spaces() {
  const { t } = useI18n();
  const spaces: Space[] = t.spaces.items.map((s, i) => ({ ...s, ...spaceMeta[i] }));
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 40));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  return (
    <section ref={ref} className="relative h-[300vh] bg-espresso">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="pattern-mandala absolute inset-0 opacity-30" />
        <div className="relative mx-auto mb-10 w-full max-w-7xl px-5 md:px-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-xs font-semibold tracking-[0.35em] text-gold uppercase">{t.spaces.eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl font-medium sm:text-5xl md:text-6xl">
            {t.spaces.title} <em className="text-gradient-gold font-semibold">{t.spaces.accent}</em>
          </h2>
        </div>
        <motion.div ref={track} style={{ x }} className="relative flex w-max gap-6 pl-5 md:gap-8 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {spaces.map((s, i) => (
            <Card key={s.title} s={s} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
