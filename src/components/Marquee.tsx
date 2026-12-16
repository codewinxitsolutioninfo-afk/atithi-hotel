"use client";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function Marquee({ reverse = false }: { reverse?: boolean }) {
  const { t } = useI18n();
  const items = [...t.dishes.items.map((d) => d.name), ...t.spaces.items.map((s) => s.title), ...t.banquets.events.slice(0, 3)];
  const row = [...items, ...items];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-gold/15 bg-espresso py-6">
      <div
        className="flex w-max animate-marquee gap-10"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-3xl whitespace-nowrap text-cream/80 italic md:text-4xl">
            {t}
            <Sparkles size={18} className="text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
