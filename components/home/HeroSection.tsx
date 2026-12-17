"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { HeartHandshake, ArrowRight, ChevronDown } from "lucide-react";
import { WaitlistModal } from "../ui/WaitlistModal";
import { useRouter } from "next/navigation";
import StudentCountdown from "./StudentCountdown";
import Image from "next/image";

export default function HeroSection() {
  const [text] = useTypewriter({
    words: ["Chess + Coding", "Strategy + Innovation", "Logic + Creativity"],
    loop: true,
    delaySpeed: 2000,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCountdownOpen, setIsCountdownOpen] = useState(false);
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <>
      <section
        className="border-b border-[var(--border-primary)] px-4 py-16 sm:px-6 lg:py-20"
        // style={{
        //   background:
        //     "radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--brand-primary) 12%, transparent), transparent 58%), linear-gradient(180deg, color-mix(in srgb, var(--bg-primary) 94%, var(--brand-primary)), var(--bg-primary))",
        // }}
      >
        <div className="mx-auto w-full max-w-5xl space-y-10 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto flex max-w-4xl flex-col items-center space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 text-left"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-primary)]/70 text-xl font-semibold text-[var(--brand-primary)]"
              >
                <Image alt="logo" src="/favicon.svg" width={30} height={30} />
              </span>
              <span className="border-l border-[var(--brand-primary)]/25 pl-3">
                <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
                  Gamma Cohort
                </span>
                <span className="mt-1 block text-sm text-[var(--text-secondary)]">
                  A new group of scholars is getting started
                </span>
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
                Empowering girls and women through{" "}
                <span className="text-[var(--brand-primary)]">
                  chess and coding
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              <span className="font-semibold text-[var(--text-primary)]">
                {text}
                <Cursor cursorColor="var(--brand-primary)" />
              </span>{" "}
              opens new paths into technology, one thoughtful move at a time.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap"
            >
              <motion.a
                href="mailto:info@chessncode.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-[var(--brand-primary)] px-7 py-3.5 text-base font-bold text-white shadow-md transition-colors hover:bg-[var(--brand-primary-dark)]"
              >
                <HeartHandshake className="w-5 h-5 text-white/90" />
                <span>Sponsor a Scholar</span>
              </motion.a>

              <motion.button
                onClick={() => router.push("/apply")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-7 py-3.5 text-base font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
              >
                <span>Become a scholar</span>
                <ArrowRight className="h-5 w-5 text-[var(--brand-primary)]" />
              </motion.button>

              <motion.a
                href="/tutor-apply"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-primary)] px-7 py-3.5 text-base font-bold text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
              >
                <span>Apply to tutor</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto w-full max-w-4xl border-t border-[var(--border-primary)] pt-6"
          >
            <button
              type="button"
              aria-expanded={isCountdownOpen}
              aria-controls="hero-countdown"
              onClick={() => setIsCountdownOpen((open) => !open)}
              className="group mx-auto flex items-center gap-3 rounded-full border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-5 py-3 text-left transition-colors hover:border-[var(--brand-primary)]/50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--brand-primary)]" />
              </span>
              <span>
                <span className="block text-sm font-bold text-[var(--text-primary)]">
                  {isCountdownOpen ? "Hide the countdown" : "Our 2035 goal"}
                </span>
                <span className="block text-xs text-[var(--text-secondary)]">
                  Gamma Cohort · 4 scholars · 1 million by 2035
                </span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 text-[var(--brand-primary)] transition-transform duration-300 ${isCountdownOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isCountdownOpen && (
                <motion.div
                  id="hero-countdown"
                  initial={{ height: 0, opacity: 0, y: -8 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className="mt-4 rounded-3xl border border-[var(--border-primary)] px-4 py-6 shadow-sm sm:px-8 sm:py-8"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--brand-primary) 12%, transparent), transparent 58%), linear-gradient(180deg, color-mix(in srgb, var(--bg-primary) 94%, var(--brand-primary)), var(--bg-primary))",
                    }}
                  >
                    <StudentCountdown />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Waitlist Modal Component */}
      <WaitlistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
