import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Manrope, Noto_Sans_Devanagari, Tiro_Devanagari_Marathi } from "next/font/google";
import "../globals.css";
import { site } from "@/data/site";
import { hasLocale, localeMeta, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { I18nProvider } from "@/i18n/I18nProvider";
import { absoluteUrl } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";
import JsonLd from "@/components/JsonLd";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const deva = Tiro_Devanagari_Marathi({ subsets: ["devanagari", "latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-deva", display: "swap" });

const notoDeva = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], variable: "--font-noto-deva", display: "swap" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.home.title, template: `%s | ${t.meta.siteName}` },
    description: t.meta.home.description,
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    category: "restaurant",
    formatDetection: { telephone: true, address: true },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    other: {
      "geo.region": "IN-MH",
      "geo.placename": "Latur",
    },
    // Paste your Google Search Console code here after verifying the domain:
    // verification: { google: "XXXXXXXX" },
  };
}

export const viewport: Viewport = { themeColor: "#0e0a07", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const home = absoluteUrl(localePath(locale, "/"));

  const restaurant = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "EventVenue"],
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    alternateName: [t.meta.siteName, "Atithi Latur"],
    description: t.meta.home.description,
    url: home,
    image: [absoluteUrl("/og.jpg"), absoluteUrl("/images/dining-hall.webp"), absoluteUrl("/images/banquet-hall.webp")],
    logo: absoluteUrl("/icon.svg"),
    telephone: site.phone,
    servesCuisine: ["North Indian", "Biryani", "Maharashtrian", "Chinese", "Vegetarian"],
    priceRange: "₹400–₹600",
    currenciesAccepted: "INR",
    acceptsReservations: true,
    hasMenu: absoluteUrl(localePath(locale, "/menu")),
    inLanguage: localeMeta[locale].htmlLang,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pin,
      addressCountry: "IN",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.open,
        closes: site.hours.close,
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private dining room", value: true },
      { "@type": "LocationFeatureSpecification", name: "Banquet hall", value: true },
      { "@type": "LocationFeatureSpecification", name: "Lawns", value: true },
    ],
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.1", bestRating: "5", reviewCount: "509" },
    sameAs: [site.social.instagram],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: locales.map((l) => localeMeta[l].htmlLang),
    publisher: { "@id": `${site.url}/#restaurant` },
  };

  return (
    <html lang={localeMeta[locale].htmlLang} className={`${cormorant.variable} ${manrope.variable} ${deva.variable} ${notoDeva.variable}`}>
      <body className={`font-sans ${locale !== "en" ? "lang-deva" : ""}`}>
        <JsonLd data={[restaurant, website]} />
        <I18nProvider locale={locale} dict={t}>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </I18nProvider>
      </body>
    </html>
  );
}
