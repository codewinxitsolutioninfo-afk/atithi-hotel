export function Emblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1d68f" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#g)" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="url(#g)" strokeWidth="0.6" strokeDasharray="2 3" />
      {/* flame */}
      <path d="M32 14c5 7 7 11 7 15a7 7 0 0 1-14 0c0-4 2-8 7-15z" fill="url(#g)" />
      <path d="M32 22c2.4 3.4 3.3 5.4 3.3 7.2a3.3 3.3 0 0 1-6.6 0c0-1.8.9-3.8 3.3-7.2z" fill="#0e0a07" />
      {/* diya */}
      <path d="M16 38h32c-1.5 7-7.5 11-16 11s-14.5-4-16-11z" fill="url(#g)" />
      <path d="M22 52h20" stroke="url(#g)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ compact = false, sub = "Restaurant & Banquets" }: { compact?: boolean; sub?: string }) {
  return (
    <span className="flex items-center gap-3">
      <Emblem className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-semibold tracking-wide text-cream md:text-[1.7rem]">Atithi</span>
        <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.35em] text-gold">
          {sub}
        </span>
      </span>
    </span>
  );
}
