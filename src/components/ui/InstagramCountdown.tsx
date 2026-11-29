"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const INSTAGRAM_URL = "https://www.instagram.com/horeva.officiel/";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function computeTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function Digit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 rounded-sm border border-gold-400/40 bg-gradient-to-b from-navy-800/90 to-navy-950/90 shadow-gold overflow-hidden flex items-center justify-center">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gold-400/15" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: "-60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "60%", opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-transparent bg-clip-text bg-gradient-gold [font-variant-numeric:lining-nums_tabular-nums]"
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 text-[10px] sm:text-xs tracking-[0.25em] uppercase text-cream/60">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="font-display text-3xl sm:text-4xl text-gold-400/50 pb-8 select-none">:</span>
  );
}

export function InstagramCountdown({ target }: { target: string }) {
  const targetTime = new Date(target).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetTime));
    const id = setInterval(() => setTimeLeft(computeTimeLeft(targetTime)), 1000);
    return () => clearInterval(id);
  }, [targetTime]);

  const isOver =
    timeLeft !== null &&
    timeLeft.days + timeLeft.hours + timeLeft.minutes + timeLeft.seconds === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3, duration: 0.8 }}
      className="mt-14 mx-auto max-w-2xl rounded-sm border border-gold-400/30 bg-navy-900/60 backdrop-blur-md px-5 py-8 sm:px-10 sm:py-10 shadow-luxury-lg"
    >
      <div className="flex items-center justify-center gap-3 mb-3">
        <span className="hidden sm:block h-px w-12 bg-gold-400/50" />
        <span className="whitespace-nowrap text-gold-400 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase">
          Jeu concours · Jusqu&apos;au 21 décembre midi
        </span>
        <span className="hidden sm:block h-px w-12 bg-gold-400/50" />
      </div>

      <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-cream mb-8">
        {isOver ? "Le jeu concours est terminé" : "Gagnez une Rolex"}
      </h2>

      {!isOver && (
        <div className="flex items-start justify-center gap-2 sm:gap-4">
          <Digit value={timeLeft?.days ?? null} label="Jours" />
          <Separator />
          <Digit value={timeLeft?.hours ?? null} label="Heures" />
          <Separator />
          <Digit value={timeLeft?.minutes ?? null} label="Minutes" />
          <Separator />
          <Digit value={timeLeft?.seconds ?? null} label="Secondes" />
        </div>
      )}

      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 inline-flex items-center gap-3 border border-gold-400 px-6 py-3 text-sm tracking-wider text-gold-400 hover:bg-gold-400 hover:text-navy-900 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
        </svg>
        {isOver ? "Voir le résultat sur Instagram" : "Participer sur @horeva.officiel"}
      </a>
    </motion.div>
  );
}
