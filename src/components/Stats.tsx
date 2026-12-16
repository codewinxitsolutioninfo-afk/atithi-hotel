"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const statValues = [
  { to: 4.2, decimals: 1, suffix: "★" },
  { to: 1781, suffix: "+" },
  { to: 500, suffix: "+" },
  { to: 4 },
];

export default function Stats() {
  const { t } = useI18n();
  const stats = statValues.map((s, i) => ({ ...s, label: t.stats[i] }));
  return (
    <section className="relative border-y border-gold/15 bg-espresso">
      <div className="pattern-mandala absolute inset-0 opacity-50" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 divide-gold/10 px-5 md:grid-cols-4 md:divide-x md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-12 text-center md:py-16">
            <p className="font-display text-5xl font-semibold text-gold md:text-6xl">
              <Counter to={s.to} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-xs tracking-[0.2em] text-cream/55 uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
