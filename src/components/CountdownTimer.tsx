"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { INVITATION_CONFIG } from "@/config/invitation";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => {
      setTimeLeft(calculateTimeLeft(INVITATION_CONFIG.event.targetIso));
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days) : "--" },
    { label: "Hours", value: timeLeft ? pad(timeLeft.hours) : "--" },
    { label: "Minutes", value: timeLeft ? pad(timeLeft.minutes) : "--" },
    { label: "Seconds", value: timeLeft ? pad(timeLeft.seconds) : "--" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Countdown to Housewarming"
      className="mx-auto mt-10 max-w-2xl border border-[#C59B5F]/45 bg-[#FAF7F0]/85 px-4 py-6 text-center shadow-[0_14px_40px_-24px_rgba(36,27,21,0.12)] sm:mt-12 sm:px-8 sm:py-7"
    >
      <div className="mb-4 flex items-center justify-center gap-3">
        <span className="h-px w-6 bg-[#C59B5F]/55" />
        <span className="text-[10px] font-medium tracking-[0.28em] text-[#8C6D46] uppercase">
          Counting Down To The Day
        </span>
        <span className="h-px w-6 bg-[#C59B5F]/55" />
      </div>

      {timeLeft?.isPast ? (
        <p className="font-serif-editorial py-2 text-2xl italic text-[#B55B41] sm:text-3xl">
          The Celebration Has Begun
        </p>
      ) : (
        <div className="grid grid-cols-4 divide-x divide-[#D6C9B2]/75">
          {units.map((unit) => (
            <div key={unit.label} className="px-1 sm:px-4">
              <p className="font-serif-editorial text-2xl font-light tabular-nums text-[#241B15] sm:text-4xl">
                {unit.value}
              </p>
              <span className="mt-1 block text-[8px] font-medium tracking-[0.12em] text-[#766151] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
