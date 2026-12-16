import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, MapPin, Navigation, Phone, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ReservationForm from "@/components/ReservationForm";
import OpenStatus from "@/components/OpenStatus";
import JsonLd from "@/components/JsonLd";
import { Instagram } from "@/components/SocialIcons";
import { mapsEmbed, mapsLink, site, whatsappLink } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/contact", title: t.meta.contact.title, description: t.meta.contact.description, image: "/images/entrance-night.webp" });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const c = t.contact;

  const cards = [
    { icon: Phone, title: c.call, lines: [site.phone], href: site.phoneHref, cta: c.callCta },
    { icon: MessageCircle, title: c.whatsapp, lines: c.whatsappLines, href: whatsappLink(t.common.whatsappHello), cta: c.whatsappCta },
    { icon: MapPin, title: c.find, lines: [site.address.line1, `${site.address.line2}, ${site.address.city} ${site.address.pin}`], href: mapsLink, cta: c.findCta },
    { icon: Clock, title: c.hoursTitle, lines: [t.common.days, t.common.hours], href: undefined, cta: undefined },
  ];

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: t.meta.contact.title,
    url: absoluteUrl(`/${locale}/contact`),
    inLanguage: locale,
    about: { "@id": `${site.url}/#restaurant` },
    mainEntity: {
      "@type": "Restaurant",
      "@id": `${site.url}/#restaurant`,
      name: site.name,
      telephone: site.phone,
      potentialAction: { "@type": "ReserveAction", target: absoluteUrl(`/${locale}/contact#reserve`) },
    },
  };

  return (
    <>
      <JsonLd data={[contactSchema, breadcrumbJsonLd(locale, [{ name: t.common.breadcrumbHome, path: "/" }, { name: t.nav.contact, path: "/contact" }])]} />
      <PageHero eyebrow={c.eyebrow} title={c.title} accent={c.accent} image="/images/entrance-night.webp" text={c.text} />

      <section className="py-20 md:py-28">
        <address className="mx-auto grid max-w-7xl gap-5 px-5 not-italic sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col rounded-2xl border border-gold/15 bg-espresso/60 p-7 transition hover:-translate-y-1 hover:border-gold/50">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold transition group-hover:bg-gold group-hover:text-ink">
                  <card.icon size={22} />
                </span>
                <h2 className="mt-5 font-display text-2xl text-cream">{card.title}</h2>
                <div className="mt-2 flex-1 text-sm leading-relaxed text-cream/60">
                  {card.lines.map((l) => <p key={l}>{l}</p>)}
                  {i === 3 && <OpenStatus className="mt-3 text-cream/80" />}
                </div>
                {card.href && (
                  <a href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-5 text-sm font-semibold text-gold hover:underline">
                    {card.cta} →
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </address>
      </section>

      <section id="reserve" className="scroll-mt-24 pb-24 md:pb-32">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading align="left" eyebrow={c.reserveEyebrow} title={c.reserveTitle} accent={c.reserveAccent} text={c.reserveText} />
            <Reveal delay={0.1}>
              <div className="relative mt-10 h-[380px] overflow-hidden rounded-[2rem] border border-gold/20">
                <iframe
                  title={c.mapTitle}
                  src={`${mapsEmbed}&hl=${locale}`}
                  className="absolute inset-0 h-full w-full grayscale-[60%] invert-[90%] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink"><Navigation size={16} /> {c.directions}</a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold"><Instagram size={16} /> {c.instagram}</a>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <ReservationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
