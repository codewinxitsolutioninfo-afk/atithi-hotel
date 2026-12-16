export const site = {
  name: "Atithi Restaurant & Banquets",
  shortName: "Atithi",
  tagline: "Atithi Devo Bhava",
  description:
    "Pure vegetarian restaurant, café, banquet hall and lawns on Ambajogai Road, Latur. Signature biryanis, tandoor, North Indian and Maharashtrian flavours with warm hospitality.",
  url: "https://atithirestaurant.in", // TODO: replace with the real domain
  phone: "+91 95450 07044",
  phoneHref: "tel:+919545007044",
  whatsapp: "919545007044",
  address: {
    line1: "Property D-1/564, Ganesh Nagar, Ambajogai Road",
    line2: "Opp. Croma, near COCSIT College, New Renapur Naka",
    city: "Latur",
    state: "Maharashtra",
    pin: "413531",
  },
  mapsQuery: "Atithi Restaurant & Banquets, Ambajogai Rd, opp. Croma, Ganesh Nagar, Latur, Maharashtra 413531",
  hours: { open: "11:30", close: "23:00", label: "Open daily · 11:30 AM – 11:00 PM" },
  priceRange: "₹400–600 per person",
  ratings: [
    { platform: "Google", score: 4.1, count: "500+ reviews" },
    { platform: "Zomato", score: 4.2, count: "1,781 votes" },
    { platform: "Swiggy", score: 4.2, count: "864 reviews" },
  ],
  social: {
    instagram: "https://www.instagram.com/atithirestaurantandbanquets/",
    facebook: "https://www.facebook.com/search/top?q=Atithi%20Restaurant%20%26%20Banquets%20Latur", // TODO: replace with the page URL
    zomato: "https://www.zomato.com/latur", // TODO: replace with the exact Zomato listing
    swiggy: "https://www.swiggy.com/city/latur", // TODO: replace with the exact Swiggy listing
  },
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/menu", key: "menu" },
  { href: "/banquets", key: "banquets" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;
