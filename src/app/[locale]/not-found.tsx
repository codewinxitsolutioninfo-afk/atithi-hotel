"use client";
import Link from "next/link";
import { Emblem } from "@/components/Logo";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { t, href } = useI18n();
  return (
    <section className="pattern-mandala flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <title>{`404 | ${t.meta.notFound.title}`}</title>
      <meta name="robots" content="noindex" />
      <Emblem className="h-20 w-20 animate-float" />
      <p className="mt-8 font-display text-8xl font-semibold text-gold">404</p>
      <h1 className="mt-2 font-display text-4xl text-cream">{t.notFound.title}</h1>
      <p className="mt-4 text-cream/60">{t.notFound.text}</p>
      <Link href={href("/")} className="mt-8 rounded-full bg-gold px-8 py-4 font-semibold text-ink">{t.notFound.back}</Link>
    </section>
  );
}
