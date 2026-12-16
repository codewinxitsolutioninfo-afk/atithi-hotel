import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { menu } from "@/data/menu";
import { site } from "@/data/site";
import PageHero from "@/components/PageHero";
import MenuExplorer from "@/components/MenuExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[locale]/menu">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/menu", title: t.meta.menu.title, description: t.meta.menu.description, image: "/images/paneer-butter-masala.webp" });
}

export default async function MenuPage({ params }: PageProps<"/[locale]/menu">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);

  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${t.meta.siteName} – ${t.nav.menu}`,
    inLanguage: locale,
    url: absoluteUrl(`/${locale}/menu`),
    hasMenuSection: menu.map((c) => ({
      "@type": "MenuSection",
      name: c.title[locale],
      image: absoluteUrl(c.image),
      hasMenuItem: c.dishes.map((d) => ({
        "@type": "MenuItem",
        name: d.name[locale],
        description: d.desc[locale],
        suitableForDiet: "https://schema.org/VegetarianDiet",
        offers: { "@type": "Offer", price: d.price, priceCurrency: "INR" },
      })),
    })),
  };

  return (
    <>
      <JsonLd data={[menuSchema, breadcrumbJsonLd(locale, [{ name: t.common.breadcrumbHome, path: "/" }, { name: t.nav.menu, path: "/menu" }])]} />
      <PageHero eyebrow={t.menuPage.eyebrow} title={t.menuPage.title} accent={t.menuPage.accent} image="/images/tandoori-roti-curry.webp" text={t.menuPage.text} />
      <section className="py-20 md:py-28" aria-label={t.nav.menu}>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MenuExplorer />
          <div className="mt-20 flex flex-col items-center gap-4 rounded-[2rem] border border-gold/15 bg-espresso/60 p-10 text-center">
            <h2 className="font-display text-3xl text-cream">{t.menuPage.craving}</h2>
            <p className="text-cream/60">{t.menuPage.cravingText}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={site.social.zomato} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#E23744] px-7 py-3 font-semibold text-white">{t.common.orderZomato}</a>
              <a href={site.social.swiggy} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#FC8019] px-7 py-3 font-semibold text-white">{t.common.orderSwiggy}</a>
            </div>
            <p className="text-xs text-cream/40">{t.menuPage.disclaimer}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
