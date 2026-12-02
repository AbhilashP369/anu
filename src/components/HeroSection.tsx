"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { INVITATION_CONFIG } from "@/config/invitation";
import { IndianArtBackground } from "./IndianArtBackground";
import {
  BotanicalSprig,
  HouseArchitecturalLine,
  JaliCornerMotif,
} from "./IndianOrnaments";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
  isOpened: boolean;
}

export function HeroSection({ isOpened }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineLine1Words = INVITATION_CONFIG.headlineLines[0].split(" ");
  const headlineLine2Words = INVITATION_CONFIG.headlineLines[1].split(" ");

  const eventTokens = [
    { text: INVITATION_CONFIG.event.date, isSeparator: false },
    { text: "·", isSeparator: true },
    { text: INVITATION_CONFIG.event.time, isSeparator: false },
    { text: "·", isSeparator: true },
    { text: INVITATION_CONFIG.event.location, isSeparator: false },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#F6F1E7]"
    >
      {/* Step 1 & 2: Warm ivory stage + architectural house line drawing */}
      {isOpened && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9, delay: 1.5, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
        >
          <div className="w-full max-w-xl">
            <HouseArchitecturalLine
              className="h-auto w-full"
              strokeColor="#8C6D46"
            />
          </div>
        </motion.div>
      )}

      {/* Step 3: Digital Indian art illustration masked reveal + multi-plane scroll parallax */}
      <motion.div
        initial={{
          clipPath: "inset(20% 26% 20% 26% round 280px 280px 14px 14px)",
          opacity: 0,
        }}
        animate={
          isOpened
            ? {
                clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
                opacity: 1,
              }
            : {
                clipPath: "inset(20% 26% 20% 26% round 280px 280px 14px 14px)",
                opacity: 0,
              }
        }
        transition={{
          duration: 1.35,
          delay: 0.95,
          ease: EASE_EDITORIAL,
        }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          initial={{ scale: 1.07 }}
          animate={isOpened ? { scale: 1.0 } : { scale: 1.07 }}
          transition={{ duration: 2.0, delay: 0.95, ease: EASE_EDITORIAL }}
          className="h-full w-full"
        >
          <IndianArtBackground
            scrollYProgress={scrollYProgress}
            isRevealed={isOpened}
          />
        </motion.div>
      </motion.div>

      {/* Subtle Indian arch-inspired editorial frame & botanical accents */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={isOpened ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.1, delay: 1.75, ease: "easeOut" }}
        className="pointer-events-none absolute inset-2.5 z-20 sm:inset-6 md:inset-8"
      >
        <div className="relative h-full w-full rounded-t-[110px] border border-[#DEC092]/24 sm:rounded-t-[220px] md:rounded-t-[280px]">
          <div className="absolute inset-1.5 rounded-t-[104px] border border-[#DEC092]/12 sm:inset-2 sm:rounded-t-[214px] md:rounded-t-[274px]" />

          <JaliCornerMotif className="absolute bottom-2.5 left-2.5 h-8 w-8 -rotate-90 text-[#DEC092]/38 sm:bottom-3 sm:left-3 sm:h-12 sm:w-12" />
          <JaliCornerMotif className="absolute right-2.5 bottom-2.5 h-8 w-8 rotate-180 text-[#DEC092]/38 sm:right-3 sm:bottom-3 sm:h-12 sm:w-12" />

          <BotanicalSprig className="absolute bottom-10 left-5 hidden h-28 w-20 text-[#DEC092]/30 lg:block" />
          <BotanicalSprig
            flip
            className="absolute right-5 bottom-10 hidden h-28 w-20 text-[#DEC092]/30 lg:block"
          />
        </div>
      </motion.div>

      {/* Hero Editorial Content */}
      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-5 pt-24 pb-24 text-center text-[#FAF7F0] sm:px-10 sm:pt-20 sm:pb-20">
        {/* Step 5a: Small top label */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 1.65, ease: EASE_EDITORIAL }}
          className="mb-5 flex items-center gap-2.5 sm:mb-7 sm:gap-4"
        >
          <span className="h-px w-4 bg-[#DEC092]/60 sm:w-10" />
          <span className="text-[9px] font-medium tracking-[0.24em] whitespace-nowrap text-[#DEC092] uppercase sm:text-xs sm:tracking-[0.34em]">
            {INVITATION_CONFIG.topLabel}
          </span>
          <span className="h-px w-4 bg-[#DEC092]/60 sm:w-10" />
        </motion.div>

        {/* Step 4: Main headline with staggered word animations */}
        <h1 className="font-serif-editorial mb-4 text-[2.4rem] leading-[1.06] font-light tracking-[-0.015em] text-[#FAF7F0] sm:mb-5 sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          <span className="block">
            {headlineLine1Words.map((word, index) => (
              <span
                key={`l1-${word}-${index}`}
                className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={
                    isOpened
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: 1.8 + index * 0.09,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>

          <span className="mt-1 block italic text-[#F3E5CE]">
            {headlineLine2Words.map((word, index) => (
              <span
                key={`l2-${word}-${index}`}
                className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={
                    isOpened
                      ? { y: "0%", opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: 2.08 + index * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* Step 5b: Supporting headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 2.28, ease: EASE_EDITORIAL }}
          className="mb-3 text-[10px] font-medium tracking-[0.24em] text-[#DEC092]/95 uppercase sm:mb-4 sm:text-xs sm:tracking-[0.32em]"
        >
          {INVITATION_CONFIG.supportingHeadline}
        </motion.p>

        {/* Step 5c: Editorial description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 2.42, ease: EASE_EDITORIAL }}
          className="mb-6 max-w-xl text-sm leading-relaxed font-light text-[#FAF7F0]/86 sm:mb-9 sm:text-base sm:leading-relaxed"
        >
          {INVITATION_CONFIG.description}
        </motion.p>

        {/* Subtle house & host whisper line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 2.56, ease: EASE_EDITORIAL }}
          className="mb-4 flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#DEC092]/90 uppercase sm:mb-5 sm:gap-2.5 sm:text-xs sm:tracking-[0.24em]"
        >
          <span className="font-serif-editorial text-sm tracking-[0.16em] text-[#FAF7F0] sm:tracking-[0.18em]">
            {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix}
          </span>
          <span className="text-[#C59B5F]">•</span>
          <span>{INVITATION_CONFIG.family.host}</span>
        </motion.div>

        {/* Step 6: Event details revealed sequentially */}
        <div
          aria-label="Event details"
          className="mb-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 border-y border-[#DEC092]/25 px-4 py-2.5 text-[11px] tracking-[0.14em] text-[#FAF7F0]/92 uppercase sm:mb-10 sm:gap-x-4 sm:px-8 sm:py-3 sm:text-[13px] sm:tracking-[0.18em]"
        >
          {eventTokens.map((token, idx) => (
            <motion.span
              key={`${token.text}-${idx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: 0.55,
                delay: 2.68 + idx * 0.1,
                ease: EASE_EDITORIAL,
              }}
              className={
                token.isSeparator
                  ? "text-[#C59B5F]"
                  : "font-normal tracking-[0.2em]"
              }
            >
              {token.text}
            </motion.span>
          ))}
        </div>

        {/* Step 7: CTA with subtle scale and refined hover animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            isOpened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: 0.75, delay: 3.15, ease: EASE_EDITORIAL }}
        >
          <motion.a
            href="#location"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="group relative inline-flex min-h-[46px] items-center gap-3 overflow-hidden rounded-full border border-[#DEC092]/65 bg-[#241B15]/45 px-7 py-3 text-[10px] font-medium tracking-[0.22em] text-[#FAF7F0] uppercase backdrop-blur-sm transition-colors duration-400 hover:border-[#C59B5F] hover:bg-[#C59B5F] hover:text-[#241B15] sm:gap-3.5 sm:px-9 sm:py-4 sm:text-[11px] sm:tracking-[0.26em]"
          >
            <span>{INVITATION_CONFIG.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#details"
        aria-label="Scroll to invitation details"
        initial={{ opacity: 0 }}
        animate={isOpened ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 3.45 }}
        className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#DEC092]/75 transition-colors hover:text-[#FAF7F0] sm:bottom-7 sm:gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
