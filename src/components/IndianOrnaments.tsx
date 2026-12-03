"use client";

import { motion } from "framer-motion";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HouseArchitecturalLine({
  className = "",
  strokeColor = "#8C6D46",
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 640 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon ground line */}
      <motion.path
        d="M40 318 H600"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: 0.9, delay: 0.05, ease: ARCHITECTURAL_EASE }}
      />

      {/* Main pitched Kerala-modern roof silhouette */}
      <motion.path
        d="M92 178 L320 62 L548 178"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.05, delay: 0.15, ease: ARCHITECTURAL_EASE }}
      />

      {/* Inner eaves overhang line */}
      <motion.path
        d="M126 178 L320 82 L514 178"
        stroke={strokeColor}
        strokeWidth="0.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 0.95, delay: 0.28, ease: ARCHITECTURAL_EASE }}
      />

      {/* Outer courtyard walls */}
      <motion.path
        d="M142 178 V318 M498 178 V318"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 0.8, delay: 0.35, ease: ARCHITECTURAL_EASE }}
      />

      {/* Veranda horizontal beam */}
      <motion.path
        d="M142 214 H498"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.65 }}
        transition={{ duration: 0.75, delay: 0.45, ease: ARCHITECTURAL_EASE }}
      />

      {/* Central Indian-inspired arched doorway */}
      <motion.path
        d="M276 318 V242 C276 212 364 212 364 242 V318"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.95, delay: 0.48, ease: ARCHITECTURAL_EASE }}
      />

      {/* Subtle flanking courtyard pillars & window bays */}
      <motion.path
        d="M188 238 H234 V288 H188 Z M406 238 H452 V288 H406 Z"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 0.85, delay: 0.58, ease: ARCHITECTURAL_EASE }}
      />

      {/* Geometric ridge ornament */}
      <motion.path
        d="M320 42 V62 M312 52 L320 44 L328 52"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.8 }}
        transition={{ duration: 0.6, delay: 0.7, ease: ARCHITECTURAL_EASE }}
      />
    </svg>
  );
}

export function BotanicalSprig({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <path
        d="M18 148 C30 112 54 78 96 22"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M37 112 C22 104 16 92 18 80 C29 84 37 96 37 112 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M48 94 C64 90 78 94 84 104 C70 108 56 104 48 94 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M61 74 C48 64 44 52 48 40 C58 46 63 58 61 74 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M75 54 C90 50 102 54 108 62 C96 66 84 62 75 54 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <circle cx="98" cy="20" r="2.2" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function JaliCornerMotif({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 78 V14 C2 7.37 7.37 2 14 2 H78" stroke="currentColor" strokeWidth="1" />
      <path d="M10 78 V22 C10 15.37 15.37 10 22 10 H78" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <path d="M18 18 L26 10 L34 18 L26 26 Z" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
      <circle cx="26" cy="18" r="1.5" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

export function ArchMonogram({
  letter = "K",
  className = "",
}: {
  letter?: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M4 44 V18 C4 9.16 11.16 2 20 2 C28.84 2 36 9.16 36 18 V44 H4 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M8 44 V19 C8 12.37 13.37 7 20 7 C26.63 7 32 12.37 32 19 V44"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.55"
        />
      </svg>
      <span className="font-serif-editorial absolute pt-1.5 text-sm font-medium tracking-wider">
        {letter}
      </span>
    </div>
  );
}

export function GraceCross({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5V29.5M5.5 10.5H18.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="10.5" r="1.4" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function EditorialSectionBackdrop({
  variant = "ivory",
}: {
  variant?: "ivory" | "beige";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft warm radial light washes to break up flat margins */}
      <div
        className={`absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full blur-3xl ${
          variant === "ivory" ? "bg-[#C59B5F]/10" : "bg-[#B55B41]/8"
        }`}
      />
      <div
        className={`absolute -right-24 -bottom-24 h-[460px] w-[460px] rounded-full blur-3xl ${
          variant === "ivory" ? "bg-[#B55B41]/8" : "bg-[#C59B5F]/12"
        }`}
      />

      {/* Subtle architectural side framing lines on tablet/desktop */}
      <div className="absolute inset-y-6 right-5 left-5 hidden border-x border-[#C59B5F]/18 md:block lg:right-10 lg:left-10" />
      <div className="absolute inset-y-10 right-7 left-7 hidden border-x border-[#C59B5F]/10 xl:block lg:right-12 lg:left-12" />

      {/* Delicate botanical flourishes in outer margins */}
      <BotanicalSprig className="absolute top-20 -left-4 hidden h-48 w-36 text-[#C59B5F]/22 lg:block" />
      <BotanicalSprig
        flip
        className="absolute top-24 -right-4 hidden h-48 w-36 text-[#C59B5F]/22 lg:block"
      />
      <BotanicalSprig className="absolute bottom-20 -left-4 hidden h-44 w-32 rotate-12 text-[#C59B5F]/18 xl:block" />
      <BotanicalSprig
        flip
        className="absolute -right-4 bottom-24 hidden h-44 w-32 -rotate-12 text-[#C59B5F]/18 xl:block"
      />
    </div>
  );
}


