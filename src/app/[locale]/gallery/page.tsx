import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { photos } from "@/data/gallery";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/gallery", title: t.meta.gallery.title, description: t.meta.gallery.description, image: "/images/festive-entrance.webp" });
}

export default async function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: t.meta.gallery.title,
    inLanguage: locale,
    image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: absoluteUrl(p.src), caption: p.alt[locale] })),
  };

  return (
    <>
      <JsonLd data={[gallerySchema, breadcrumbJsonLd(locale, [{ name: t.common.breadcrumbHome, path: "/" }, { name: t.nav.gallery, path: "/gallery" }])]} />
      <PageHero eyebrow={t.galleryStrip.eyebrow} title={t.nav.gallery} image="/images/festive-entrance.webp" text={t.meta.gallery.description} />
      <section className="py-20 md:py-28" aria-label={t.nav.gallery}>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
