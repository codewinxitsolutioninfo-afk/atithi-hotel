"use client";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, CheckCircle2, Clock, Send, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

type Mode = "table" | "event";

const field =
  "w-full rounded-xl border border-gold/20 bg-ink/60 px-4 py-3.5 text-cream placeholder:text-cream/35 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";

const label = "mb-2 block text-xs font-semibold tracking-[0.2em] text-cream/60 uppercase";

const today = () => new Date().toISOString().slice(0, 10);

export default function ReservationForm({ defaultMode = "table" }: { defaultMode?: Mode }) {
  const { t, locale } = useI18n();
  const f = t.form;
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const phone = get("phone").replace(/\D/g, "");
    if (get("name").length < 2) return setError(f.errName);
    if (phone.length < 10) return setError(f.errPhone);
    setError("");

    const lines =
      mode === "table"
        ? [
            "🙏 *Table Reservation Request*",
            `Name: ${get("name")}`,
            `Phone: ${get("phone")}`,
            `Date: ${get("date")}`,
            `Time: ${get("time")}`,
            `Guests: ${get("guests")}`,
            get("occasion") && `Occasion: ${get("occasion")}`,
            get("notes") && `Notes: ${get("notes")}`,
            `(Website · ${locale.toUpperCase()})`,
          ]
        : [
            "🎉 *Banquet / Event Enquiry*",
            `Name: ${get("name")}`,
            `Phone: ${get("phone")}`,
            `Event: ${get("event")}`,
            `Venue: ${get("venue")}`,
            `Date: ${get("date")}`,
            `Expected guests: ${get("guests")}`,
            get("notes") && `Details: ${get("notes")}`,
            `(Website · ${locale.toUpperCase()})`,
          ];

    window.open(whatsappLink(lines.filter(Boolean).join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-espresso/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-10">
      <div className="mb-8 inline-flex rounded-full border border-gold/20 bg-ink/60 p-1">
        {(["table", "event"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setSent(false);
            }}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${mode === m ? "text-ink" : "text-cream/70 hover:text-cream"}`}
          >
            {mode === m && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-gold" />}
            <span className="relative">{m === "table" ? f.tabTable : f.tabEvent}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
              <CheckCircle2 size={72} className="text-gold" />
            </motion.div>
            <h3 className="mt-6 font-display text-4xl text-cream">{f.sentTitle}</h3>
            <p className="mt-3 max-w-sm text-cream/65">
              {f.sentText}
            </p>
            <button onClick={() => setSent(false)} className="mt-8 text-sm font-semibold text-gold underline-offset-4 hover:underline">
              {f.another}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key={mode}
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <div>
              <label className={label} htmlFor="name">{f.name}</label>
              <input id="name" name="name" required autoComplete="name" placeholder={f.namePh} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="phone">{f.phone}</label>
              <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="98XXXXXXXX" className={field} />
            </div>

            {mode === "event" && (
              <>
                <div>
                  <label className={label} htmlFor="event">{f.occasion}</label>
                  <select id="event" name="event" className={field} defaultValue={f.eventOptions[0]}>
                    {f.eventOptions.map((o) => (
                      <option key={o} className="bg-espresso">{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label} htmlFor="venue">{f.venue}</label>
                  <select id="venue" name="venue" className={field} defaultValue={f.venueOptions[0]}>
                    {f.venueOptions.map((o) => (
                      <option key={o} className="bg-espresso">{o}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label className={label} htmlFor="date"><CalendarDays size={12} className="mr-1 inline" /> {f.date}</label>
              <input id="date" name="date" type="date" required min={today()} className={`${field} [color-scheme:dark]`} />
            </div>
            {mode === "table" ? (
              <div>
                <label className={label} htmlFor="time"><Clock size={12} className="mr-1 inline" /> {f.time}</label>
                <select id="time" name="time" className={field} defaultValue="8:00 PM">
                  {["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"].map((t) => (
                    <option key={t} className="bg-espresso">{t}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className={label} htmlFor="guests"><Users size={12} className="mr-1 inline" /> {f.expectedGuests}</label>
                <select id="guests" name="guests" className={field} defaultValue={f.guestRanges[2]}>
                  {f.guestRanges.map((g) => (
                    <option key={g} className="bg-espresso">{g}</option>
                  ))}
                </select>
              </div>
            )}

            {mode === "table" && (
              <>
                <div>
                  <label className={label} htmlFor="guests"><Users size={12} className="mr-1 inline" /> {f.guests}</label>
                  <select id="guests" name="guests" className={field} defaultValue="4">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "10", "12", "15+"].map((t) => (
                      <option key={t} className="bg-espresso">{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label} htmlFor="occasion">{f.occasionOpt}</label>
                  <select id="occasion" name="occasion" className={field} defaultValue="">
                    {["", ...f.occasionOptions].map((o) => (
                      <option key={o} value={o} className="bg-espresso">{o || f.justDining}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="sm:col-span-2">
              <label className={label} htmlFor="notes">{mode === "table" ? f.notesTable : f.notesEvent}</label>
              <textarea id="notes" name="notes" rows={3} placeholder={mode === "table" ? f.notesTablePh : f.notesEventPh} className={field} />
            </div>

            {error && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{error}</p>}

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:shadow-[0_0_40px_rgba(201,162,74,0.45)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-full" />
                <Send size={18} /> {mode === "table" ? f.submitTable : f.submitEvent}
              </button>
              <p className="mt-3 text-center text-xs text-cream/45">{f.confirmNote}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
