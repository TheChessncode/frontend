"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date("2035-01-01T00:00:00");
const STUDENT_GOAL = 1000000;
const CURRENT_STUDENTS = 4;

export default function StudentCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const progress = (CURRENT_STUDENTS / STUDENT_GOAL) * 100;

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const now = new Date();
      if (now >= TARGET_DATE) {
        return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      let months =
        (TARGET_DATE.getFullYear() - now.getFullYear()) * 12 +
        (TARGET_DATE.getMonth() - now.getMonth());

      const tempDate = new Date(now);
      tempDate.setMonth(tempDate.getMonth() + months);

      if (tempDate > TARGET_DATE) {
        months -= 1;
        tempDate.setMonth(tempDate.getMonth() - 1);
      }

      const diffMs = TARGET_DATE.getTime() - tempDate.getTime();

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      return { months, days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-primary)] opacity-30"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-primary)]"></span>
        </span>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
          Target 2035 Countdown
        </p>
      </div>

      <div className="mb-4 grid w-full max-w-3xl grid-cols-5 gap-2 sm:gap-3.5">
        <TimeUnit value={timeLeft.months} label="Months" />
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Mins" />
        <TimeUnit value={timeLeft.seconds} label="Secs" />
      </div>

      <div className="w-full max-w-xl space-y-2.5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-3.5 sm:p-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Current cohort:</span>
            <span className="text-sm font-bold text-[var(--text-primary)] sm:text-base">Gamma · {CURRENT_STUDENTS} Scholars</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Goal:</span>
            <span className="text-sm font-extrabold text-[var(--brand-primary)] sm:text-base">1M Scholars</span>
          </div>
        </div>

        {/* Compact Progress Bar */}
        <div className="relative h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(progress, 0.4)}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full rounded-full bg-[var(--brand-primary)]"
          />
        </div>

        {/* Oren Haran Quote */}
        <div className="flex flex-col items-center border-t border-[var(--border-primary)] pt-2">
          <p className="text-center text-[11px] italic text-[var(--text-secondary)] sm:text-xs">
            &quot;The electric light did not come from the continuous improvement of candles&quot;
          </p>
          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--brand-primary)]">
            — Oren Haran
          </p>
        </div>
      </div>
    </div>
  );
}

function TimeUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="group flex flex-col items-center justify-center rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] px-1 py-2 transition-colors hover:border-[var(--brand-primary)]/40 sm:py-3">
      <div className="relative h-6 sm:h-8 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-base font-black tracking-tight tabular-nums text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand-primary)] sm:text-xl md:text-2xl"
          >
            {value.toString().padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}
