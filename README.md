# Atithi Restaurant & Banquets — Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · Lenis smooth scroll

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Deploy: push to GitHub and import into Vercel (zero config), or run `npm run build && npm start` on any Node 20+ host.

## Languages & URLs

Every page exists in English, Marathi and Hindi, each with its own crawlable URL:

| Page | English | Marathi | Hindi |
|---|---|---|---|
| Home | `/en` | `/mr` | `/hi` |
| Menu | `/en/menu` | `/mr/menu` | `/hi/menu` |
| Banquets & Lawns | `/en/banquets` | `/mr/banquets` | `/hi/banquets` |
| Gallery | `/en/gallery` | `/mr/gallery` | `/hi/gallery` |
| Contact | `/en/contact` | `/mr/contact` | `/hi/contact` |

Visiting `/` (or any path without a language) redirects to the visitor's saved choice, then their browser language, then English. The language switcher (navbar + mobile menu) remembers the choice in a cookie.

## SEO built in
- All 15 pages are statically pre-rendered HTML (fast, fully crawlable)
- Unique, translated `<title>` and meta description per page and language
- `<html lang="en-IN | mr-IN | hi-IN">`, canonical URL and `hreflang` alternates (+ `x-default`) on every page
- Open Graph + Twitter cards with per-language `og:locale`
- Structured data (JSON-LD): Restaurant/EventVenue with address, hours, rating, amenities; WebSite; BreadcrumbList; Menu with every dish and price; FAQPage (banquets); ImageGallery; ContactPage with ReserveAction
- `sitemap.xml` listing every language URL with `hreflang` links, `robots.txt`, web manifest, icons
- One `<h1>` per page, proper heading order, translated image alt text, `<address>` for contact details
- Localized 404 pages, `noindex` on 404

**Before going live:** set `url` in `src/data/site.ts` to the real domain (canonical, sitemap and hreflang URLs are built from it), then submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console and add the verification code in `src/app/[locale]/layout.tsx`.

## Folder structure
```
src/
  proxy.ts                    language detection + redirect
  app/
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png globals.css
    [locale]/
      layout.tsx              <html lang>, fonts, site-wide JSON-LD
      page.tsx                home
      menu/ banquets/ gallery/ contact/   one folder per page
      not-found.tsx  [...rest]/           localized 404
  i18n/
    config.ts                 locales, hreflang codes, path helpers
    dictionaries/en.ts mr.ts hi.ts   ALL page text, one file per language
    get-dictionary.ts  I18nProvider.tsx
  lib/seo.ts                  metadata + hreflang + breadcrumb helpers
  data/                       site details, menu (3 languages), gallery
  components/                 UI sections
```

To add another language: add it to `src/i18n/config.ts`, copy `dictionaries/en.ts`, translate it, and add the language to the names in `src/data/menu.ts` and `gallery.ts`.

## Pages
- `/` Home: animated preloader, Ken Burns hero slideshow, story, live counters, signature dishes (3D tilt), pinned horizontal "spaces" scroll, reviews, parallax gallery, CTA
- `/menu` Category tabs, live dish search, veg marks, tags (Bestseller, Spicy, Chef's Special)
- `/banquets` Event types, hall / lawns / private dining, process, FAQ, event enquiry form
- `/gallery` Filterable masonry gallery with keyboard lightbox
- `/contact` Contact cards, live open/closed status (IST), Google Map, table reservation form

Reservation and enquiry forms open WhatsApp with the details pre-filled, so no backend is needed.
Also included: SEO metadata, Open Graph image, Restaurant JSON-LD schema, sitemap.xml, robots.txt, 404 page, reduced-motion support, floating WhatsApp / call / back-to-top buttons.

## Edit content
- `src/data/site.ts` — phone, WhatsApp number, address, hours, ratings, social / Zomato / Swiggy links, domain
- `src/i18n/dictionaries/*.ts` — all page text in English, Marathi and Hindi
- `src/data/menu.ts` — **dishes and prices are sample data; replace with the real menu** (names in all 3 languages)
- `src/data/gallery.ts` — gallery photos (images live in `public/images/`)

Lines marked `TODO` in `site.ts` need the real URLs (domain, Facebook page, exact Zomato and Swiggy listings).
