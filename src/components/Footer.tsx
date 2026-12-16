"use client";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Facebook, Instagram } from "./SocialIcons";
import Logo from "./Logo";
import { mapsLink, navLinks, site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
  const { t, href } = useI18n();
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-espresso">
      <div className="pattern-mandala absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-display text-[22vw] leading-none font-bold whitespace-nowrap text-cream/[0.03] select-none">
        Atithi
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Logo sub={t.common.brandSub} />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
            {t.footer.about} <span className="font-deva text-gold">अतिथि देवो भव</span>.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-ink">
              <Instagram size={18} />
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold hover:text-ink">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream">{t.footer.explore}</h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/60">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={href(l.href)} className="transition hover:pl-1 hover:text-gold">{t.nav[l.key]}</Link>
              </li>
            ))}
            <li><Link href={href("/contact#reserve")} className="transition hover:pl-1 hover:text-gold">{t.common.reserveTable}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream">{t.footer.visit}</h2>
          <address className="not-italic"><ul className="mt-5 space-y-4 text-sm text-cream/60">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state} {site.address.pin}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-gold" />
              <a href={site.phoneHref} className="hover:text-cream">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="shrink-0 text-gold" />
              {t.common.hoursLabel}
            </li>
          </ul></address>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream">{t.footer.orderOnline}</h2>
          <p className="mt-5 text-sm text-cream/60">{t.footer.orderText}</p>
          <div className="mt-5 flex flex-col gap-3">
            <a href={site.social.zomato} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#E23744] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-110">
              {t.common.orderZomato}
            </a>
            <a href={site.social.swiggy} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#FC8019] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-110">
              {t.common.orderSwiggy}
            </a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-gold/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-cream/40 md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} {site.name}, Latur. {t.footer.rights}</p>
          <p>{t.footer.pureVeg}</p>
        </div>
      </div>
    </footer>
  );
}
