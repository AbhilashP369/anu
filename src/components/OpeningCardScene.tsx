"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { INVITATION_CONFIG } from "@/config/invitation";
import {
  ArchMonogram,
  BotanicalSprig,
  GraceCross,
} from "./IndianOrnaments";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface OpeningCardSceneProps {
  onOpen: () => void;
  onStartOpen?: () => void;
}

export function OpeningCardScene({ onOpen, onStartOpen }: OpeningCardSceneProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartOpen?.();
    setTimeout(() => {
      onOpen();
    }, 820);
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Housewarming Invitation Card"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeOut" } }}
      className="fixed inset-0 z-50 flex min-h-[100svh] items-center justify-center overflow-y-auto bg-[#F6F1E7] px-4 py-6 text-[#241B15] sm:px-6 sm:py-10"
    >
      <div className="paper-grain pointer-events-none fixed inset-0" />

      {/* Full-bleed luxury watercolor & botanical background */}
      <img
        src="/images/opening-bg-mobile.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-90 select-none sm:hidden"
      />
      <img
        src="/images/opening-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden h-full w-full object-cover object-center opacity-90 select-none sm:block"
      />

      {/* Subtle warm radial glow behind the invitation card */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,155,95,0.14)_0%,rgba(246,241,231,0)_65%)]" />

      {/* Refined double-line outer editorial border frame */}
      <div className="pointer-events-none fixed inset-3 border border-[#C59B5F]/30 sm:inset-6" />
      <div className="pointer-events-none fixed inset-4 hidden border border-[#C59B5F]/15 sm:inset-7 sm:block" />

      {/* Interactive Luxury Arch-Folio Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        onClick={handleOpen}
        className="group relative my-auto w-full max-w-[320px] cursor-pointer select-none [perspective:1400px] sm:max-w-[400px] md:max-w-[430px]"
      >
        <div className="relative aspect-[3/4.25] max-h-[84svh] min-h-[430px] w-full overflow-hidden rounded-t-[155px] border border-[#C59B5F]/55 bg-[#EFE6D5] shadow-[0_30px_80px_-20px_rgba(36,27,21,0.22)] sm:aspect-[4/5] sm:rounded-t-[195px]">
          {/* Interior golden peek revealed as doors open */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#6F3927_0%,#2A1711_100%)] p-6 text-center text-[#FAF7F0] sm:p-8">
            <motion.span
              animate={{ opacity: opening ? 1 : 0.4, scale: opening ? 1.04 : 0.96 }}
              transition={{ duration: 0.7 }}
              className="font-serif-editorial text-xl italic tracking-wide text-[#DEC092] sm:text-2xl"
            >
              Welcome Home
            </motion.span>
          </div>

          {/* Left Bi-Fold Card Door */}
          <motion.div
            initial={{ rotateY: 0, x: "0%" }}
            animate={
              opening
                ? { rotateY: -108, x: "-6%", opacity: 0.85 }
                : { rotateY: 0, x: "0%", opacity: 1 }
            }
            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: "left center" }}
            className="paper-grain absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#C59B5F]/45 bg-[#FAF6ED]"
          >
            <div className="absolute inset-2 right-0 rounded-tl-[145px] border-t border-b border-l border-[#C59B5F]/35 sm:inset-2.5 sm:rounded-tl-[185px]" />
            <BotanicalSprig className="absolute bottom-4 left-2 h-20 w-14 text-[#C59B5F]/35 sm:bottom-5 sm:left-3 sm:h-28 sm:w-20" />
          </motion.div>

          {/* Right Bi-Fold Card Door */}
          <motion.div
            initial={{ rotateY: 0, x: "0%" }}
            animate={
              opening
                ? { rotateY: 108, x: "6%", opacity: 0.85 }
                : { rotateY: 0, x: "0%", opacity: 1 }
            }
            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: "right center" }}
            className="paper-grain absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#C59B5F]/45 bg-[#FAF6ED]"
          >
            <div className="absolute inset-2 left-0 rounded-tr-[145px] border-t border-r border-b border-[#C59B5F]/35 sm:inset-2.5 sm:rounded-tr-[185px]" />
            <BotanicalSprig
              flip
              className="absolute right-2 bottom-4 h-20 w-14 text-[#C59B5F]/35 sm:right-3 sm:bottom-5 sm:h-28 sm:w-20"
            />
          </motion.div>

          {/* Center Card Typography & Wax/Foil Seal */}
          <motion.div
            animate={
              opening
                ? { opacity: 0, scale: 1.08 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative z-10 flex h-full flex-col items-center justify-evenly px-4 pt-9 pb-6 text-center sm:px-8 sm:pt-11 sm:pb-8"
          >
            <div className="mt-2 flex flex-col items-center sm:mt-3">
              <div className="-mt-3 mb-2.5 flex items-center gap-2 sm:-mt-4 sm:mb-3">
                <GraceCross className="h-3.5 w-3 text-[#8C6D46]/80 sm:h-4 sm:w-3.5" />
                <div className="h-11 w-11 overflow-hidden rounded-full border border-[#C59B5F]/45 bg-[#FAF6ED] shadow-sm sm:h-14 sm:w-14">
                  <img
                    src="/images/jesus-cross.png"
                    alt="Jesus and the Cross"
                    className="h-full w-full object-cover object-center mix-blend-multiply"
                  />
                </div>
                <GraceCross className="h-3.5 w-3 text-[#8C6D46]/80 sm:h-4 sm:w-3.5" />
              </div>
              <span className="text-[8.5px] font-medium tracking-[0.22em] text-[#8C6D46] uppercase sm:text-[10px] sm:tracking-[0.34em]">
                Housewarming Invitation
              </span>
              <h2 className="font-serif-editorial mt-1 text-[1.55rem] font-light tracking-wide text-[#241B15] sm:mt-2 sm:text-4xl">
                {INVITATION_CONFIG.houseName}{" "}
                <span className="text-lg text-[#8C6D46] sm:text-2xl">
                  {INVITATION_CONFIG.houseSuffix}
                </span>
              </h2>
              <p className="mt-0.5 text-[9.5px] tracking-[0.18em] text-[#766151] uppercase sm:mt-1 sm:text-[11px] sm:tracking-[0.26em]">
                {INVITATION_CONFIG.family.host} &amp; Family
              </p>
              <p className="font-serif-editorial mt-0.5 text-[11px] italic tracking-wide text-[#8C6D46] sm:mt-1 sm:text-sm">
                {INVITATION_CONFIG.openingBlessing}
              </p>
            </div>

            {/* Antique Gold Medallion Seal */}
            <motion.div
              whileHover={{ scale: 1.06 }}
              className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C59B5F]/75 bg-[radial-gradient(circle_at_35%_30%,#DFBE8A_0%,#B7894A_65%,#8E6431_100%)] text-[#FAF7F0] shadow-[0_10px_28px_-6px_rgba(140,109,70,0.55)] sm:h-20 sm:w-20"
            >
              <div className="absolute inset-1.5 rounded-full border border-[#FAF7F0]/35" />
              <ArchMonogram
                letter={INVITATION_CONFIG.monogram}
                className="h-7 w-6 text-[#FAF7F0] sm:h-10 sm:w-8"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-2.5 sm:gap-4">
              <p className="text-[9.5px] tracking-[0.16em] text-[#4A382C]/85 uppercase sm:text-[11px] sm:tracking-[0.26em]">
                {INVITATION_CONFIG.event.shortDate} ·{" "}
                {INVITATION_CONFIG.event.shortLocation}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpen();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8C6D46]/55 bg-[#241B15] px-6 py-2.5 text-[10px] font-medium tracking-[0.22em] text-[#FAF7F0] uppercase transition-all duration-300 group-hover:border-[#B55B41] group-hover:bg-[#B55B41] sm:gap-2.5 sm:px-7 sm:py-3 sm:tracking-[0.26em]"
              >
                <MailOpen className="h-3.5 w-3.5" />
                <span>Open Invitation</span>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
