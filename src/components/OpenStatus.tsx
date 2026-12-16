"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

function isOpenNow() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const mins = now.getHours() * 60 + now.getMinutes();
  const [oh, om] = site.hours.open.split(":").map(Number);
  const [ch, cm] = site.hours.close.split(":").map(Number);
  return mins >= oh * 60 + om && mins < ch * 60 + cm;
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOpen(isOpenNow());
    const id = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(id);
  }, []);
  if (open === null) return null;
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-medium ${className}`}>
      <span className="relative flex h-2.5 w-2.5">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-400" : "bg-red-400"}`} />
      </span>
      {open ? t.common.openNow : t.common.closed}
    </span>
  );
}
