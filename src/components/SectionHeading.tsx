import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <div className={`mb-5 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-gold/60" />
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{eyebrow}</span>
        <span className="h-px w-10 bg-gold/60" />
      </div>
      <h2 className="font-display text-4xl leading-[1.05] font-medium text-cream sm:text-5xl md:text-6xl">
        {title} {accent && <em className="text-gradient-gold font-semibold">{accent}</em>}
      </h2>
      {text && <p className="mt-6 text-base leading-relaxed text-cream/65 md:text-lg">{text}</p>}
    </Reveal>
  );
}
