import type { Metadata } from "next";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Stats from "@/components/Stats";
import SignatureDishes from "@/components/SignatureDishes";
import Spaces from "@/components/Spaces";
import Testimonials from "@/components/Testimonials";
import GalleryStrip from "@/components/GalleryStrip";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/", title: t.meta.home.title, description: t.meta.home.description, keywords: t.meta.keywords, absoluteTitle: true });
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Stats />
      <SignatureDishes />
      <Spaces />
      <Testimonials />
      <Marquee reverse />
      <GalleryStrip />
      <CtaBand />
    </>
  );
}
