"use client";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

export default function CtaBand() {
  const { t, href } = useI18n();
  return (
    <section className="relative overflow-hidden py-32">
      <Image src="/images/festive-entrance.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink/75" />
      <div className="grain absolute inset-0" />
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center">
        <p className="font-deva text-2xl text-gold">{t.cta.welcome}</p>
        <h2 className="mt-4 font-display text-5xl leading-tight font-medium text-cream md:text-7xl">
          {t.cta.title} <em className="text-gradient-gold font-semibold">{t.cta.accent}</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-cream/70">
          {t.cta.text}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href={href("/contact#reserve")} className="rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:bg-gold-light">
            {t.common.reserveTable}
          </Link>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-8 py-4 font-semibold text-cream transition hover:border-gold hover:text-gold">
            <Phone size={18} /> {site.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
