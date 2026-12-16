import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

import type { Metadata } from "next";
import Image from "next/image";
import { Cake, Briefcase, Car, Check, Gem, Heart, Music, PartyPopper, Baby, Utensils, Sparkles, Flower2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ReservationForm from "@/components/ReservationForm";
import Faq from "@/components/Faq";

export async function generateMetadata({ params }: PageProps<"/[locale]/banquets">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/banquets", title: t.meta.banquets.title, description: t.meta.banquets.description, image: "/images/banquet-hall.webp" });
}

const eventIcons = [Gem, Heart, Cake, Baby, Music, Briefcase, PartyPopper, Flower2];
const venueImages = [
  { img: "/images/banquet-hall.webp", img2: "/images/banquet-stage.webp" },
  { img: "/images/lawns.webp", img2: "/images/lawn-dining.webp" },
  { img: "/images/restaurant-ambience.webp", img2: "/images/celebration-cake.webp" },
];
const featureIcons = [Utensils, Sparkles, Car];

export default async function BanquetsPage({ params }: PageProps<"/[locale]/banquets">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const b = t.banquets;
  const events = b.events.map((title, i) => ({ title, icon: eventIcons[i] }));
  const venues = b.venues.map((v, i) => ({ ...v, ...venueImages[i] }));
  const steps = b.steps.map((s, i) => ({ ...s, n: `0${i + 1}` }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: b.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbJsonLd(locale, [{ name: t.common.breadcrumbHome, path: "/" }, { name: t.nav.banquets, path: "/banquets" }])]} />
      <PageHero
        eyebrow={b.eyebrow}
        title={b.title}
        accent={b.accent}
        image="/images/banquet-hall.webp"
        text={b.text}
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow={b.occasionsEyebrow} title={b.occasionsTitle} accent={b.occasionsAccent} />
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {events.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-gold/15 bg-espresso/60 p-8 text-center transition duration-500 hover:-translate-y-2 hover:border-gold/60 hover:bg-gold/10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 text-gold transition duration-500 group-hover:rotate-[360deg] group-hover:bg-gold group-hover:text-ink">
                    <e.icon size={26} />
                  </span>
                  <p className="mt-5 font-display text-xl text-cream">{e.title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-28 pb-28 md:space-y-40 md:pb-40">
        {venues.map((v, i) => (
          <div key={v.title} className={`mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal x={i % 2 ? 60 : -60} y={0} className="relative h-[460px] md:h-[560px]">
              <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-gold/20">
                <Image src={v.img} alt={`${v.title}, ${t.meta.siteName}, Latur`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-[1.5s] hover:scale-105" />
              </div>
              <div className={`absolute -bottom-10 hidden h-48 w-40 overflow-hidden rounded-2xl border-4 border-ink shadow-2xl md:block ${i % 2 ? "-left-8" : "-right-8"}`}>
                <Image src={v.img2} alt="" fill sizes="160px" className="object-cover" />
              </div>
            </Reveal>
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">{v.kicker}</p>
              <h2 className="mt-4 font-display text-5xl font-medium text-cream md:text-6xl">{v.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/65">{v.text}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {v.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-cream/80">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold"><Check size={14} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </section>

      <section className="relative border-y border-gold/15 bg-espresso py-24 md:py-32">
        <div className="pattern-mandala absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow={b.stepsEyebrow} title={b.stepsTitle} accent={b.stepsAccent} />
          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="relative">
                  <p className="font-display text-7xl font-semibold text-gold/25">{s.n}</p>
                  <h3 className="-mt-6 font-display text-3xl text-cream">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-cream/70">
            {b.features.map((label, i) => {
              const Icon = featureIcons[i];
              return <span key={label} className="flex items-center gap-2 rounded-full border border-gold/20 px-5 py-2.5"><Icon size={16} className="text-gold" /> {label}</span>;
            })}
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading align="left" eyebrow={b.planEyebrow} title={b.planTitle} accent={b.planAccent} text={b.planText} />
            <div className="mt-12">
              <h2 className="mb-4 font-display text-2xl text-gold">{b.faqTitle}</h2>
              <Faq items={b.faqs} />
            </div>
          </div>
          <Reveal>
            <ReservationForm defaultMode="event" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
