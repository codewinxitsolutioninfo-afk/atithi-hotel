"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitcher, { LanguagePills } from "./LanguageSwitcher";

export default function Navbar() {
  const pathname = usePathname();
  const { t, href } = useI18n();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 400 && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,padding,border] duration-500 ${
          scrolled ? "border-b border-gold/10 bg-ink/80 py-3 backdrop-blur-xl" : "py-6"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href={href("/")} aria-label={t.nav.homeAria}>
            <Logo compact={scrolled} sub={t.common.brandSub} />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const active = pathname === href(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={href(l.href)}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                      active ? "text-gold" : "text-cream/80 hover:text-cream"
                    }`}
                  >
                    {t.nav[l.key]}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-gold"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-sm text-cream/80 transition hover:text-gold xl:flex"
            >
              <Phone size={16} /> {site.phone}
            </a>
            <LanguageSwitcher />
            <Link
              href={href("/contact#reserve")}
              className="group relative hidden overflow-hidden rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-ink sm:inline-flex"
            >
              <span className="absolute inset-0 -translate-x-full bg-cream transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">{t.common.reserveTable}</span>
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-cream lg:hidden"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="pattern-mandala fixed inset-0 z-40 flex flex-col justify-center bg-espresso px-8 lg:hidden"
          >
            <ul className="space-y-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07 }}
                >
                  <Link
                    href={href(l.href)}
                    className={`font-display text-5xl font-medium ${pathname === href(l.href) ? "text-gold" : "text-cream"}`}
                  >
                    {t.nav[l.key]}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-12 space-y-3 text-cream/70"
            >
              <a href={site.phoneHref} className="flex items-center gap-2 text-lg">
                <Phone size={18} className="text-gold" /> {site.phone}
              </a>
              <p className="text-sm">{t.common.hoursLabel}</p>
              <div className="pt-4">
                <LanguagePills />
              </div>
              <Link
                href={href("/contact#reserve")}
                className="mt-4 inline-flex rounded-full bg-gold px-7 py-3 font-semibold text-ink"
              >
                {t.common.reserveTable}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
