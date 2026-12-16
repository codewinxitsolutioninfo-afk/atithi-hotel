"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Instagram } from "./SocialIcons";
import SectionHeading from "./SectionHeading";
import { site } from "@/data/site";
import { photos } from "@/data/gallery";
import { useI18n } from "@/i18n/I18nProvider";

const colA = ["/images/mocktails.webp", "/images/banquet-stage.webp", "/images/sev-puri.webp"];
const colB = ["/images/lawn-dining.webp", "/images/kadhai-paneer.webp", "/images/night-signage.webp"];
const colC = ["/images/celebration-cake.webp", "/images/restaurant-ambience.webp", "/images/masala-chaas.webp"];

function Col({ imgs, y }: { imgs: string[]; y: MotionValue<number> }) {
  const { locale } = useI18n();
  const alt = (src: string) => photos.find((p) => p.src === src)?.alt[locale] ?? "";
  return (
    <motion.div style={{ y }} className="flex flex-col gap-5">
      {imgs.map((src) => (
        <div key={src} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/10">
          <Image src={src} alt={alt(src)} fill sizes="33vw" className="object-cover transition duration-1000 group-hover:scale-110" />
        </div>
      ))}
    </motion.div>
  );
}

export default function GalleryStrip() {
  const { t, href } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const b = useTransform(scrollYProgress, [0, 1], [-60, 120]);
  const c = useTransform(scrollYProgress, [0, 1], [40, -200]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={t.galleryStrip.eyebrow} title={t.galleryStrip.title} accent={t.galleryStrip.accent} />
        <div className="mt-16 grid h-[720px] grid-cols-2 gap-5 overflow-hidden md:grid-cols-3">
          <Col imgs={colA} y={a} />
          <Col imgs={colB} y={b} />
          <div className="hidden md:block">
            <Col imgs={colC} y={c} />
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <Link href={href("/gallery")} className="rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:bg-gold-light">
            {t.galleryStrip.open}
          </Link>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-8 py-4 font-semibold text-gold transition hover:bg-gold hover:text-ink">
            <Instagram size={18} /> {t.galleryStrip.follow}
          </a>
        </div>
      </div>
    </section>
  );
}
