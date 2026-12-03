"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { INVITATION_CONFIG } from "@/config/invitation";
import { ArchMonogram } from "./IndianOrnaments";

interface MinimalNavProps {
  visible: boolean;
  onReplayCard: () => void;
}

export function MinimalNav({ visible, onReplayCard }: MinimalNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const navItems = [
    { label: "Invitation", href: "#hero" },
    { label: "Details", href: "#details" },
    { label: "Location", href: "#location" },
    { label: "Family", href: "#family" },
    { label: "Message", href: "#rsvp" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#D6C9B2]/60 bg-[#F6F1E7]/88 py-3.5 text-[#241B15] backdrop-blur-md"
          : "bg-gradient-to-b from-[#1D1510]/55 via-[#1D1510]/20 to-transparent py-5 text-[#FAF7F0]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-10">
        <a
          href="#hero"
          className="group inline-flex items-center gap-2 focus:outline-none sm:gap-3"
          aria-label="Kanamkombil Housewarming Home"
        >
          <ArchMonogram
            letter={INVITATION_CONFIG.monogram}
            className={`h-8 w-7 transition-colors duration-300 sm:h-9 sm:w-8 ${
              scrolled
                ? "text-[#8C6D46] group-hover:text-[#B55B41]"
                : "text-[#DEC092] group-hover:text-[#FAF7F0]"
            }`}
          />
          <div className="flex flex-col">
            <span className="font-serif-editorial text-xs tracking-[0.18em] uppercase sm:text-base sm:tracking-[0.22em]">
              {INVITATION_CONFIG.houseName}
            </span>
            <span
              className={`text-[9px] tracking-[0.2em] uppercase transition-colors sm:text-[10px] sm:tracking-[0.26em] ${
                scrolled ? "text-[#766151]" : "text-[#DEC092]/80"
              }`}
            >
              {INVITATION_CONFIG.event.shortDate}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-[#4A382C] hover:text-[#B55B41]"
                  : "text-[#FAF7F0]/85 hover:text-[#DEC092]"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-[#B55B41]" : "bg-[#DEC092]"
                }`}
              />
            </a>
          ))}

          <button
            type="button"
            onClick={onReplayCard}
            title="Replay Opening Card"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
              scrolled
                ? "border-[#8C6D46]/40 text-[#4A382C] hover:border-[#B55B41] hover:text-[#B55B41]"
                : "border-[#DEC092]/35 text-[#DEC092] hover:border-[#FAF7F0] hover:text-[#FAF7F0]"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
            <span>Card</span>
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={onReplayCard}
            aria-label="Replay Opening Card"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              scrolled
                ? "border-[#8C6D46]/40 text-[#241B15]"
                : "border-[#DEC092]/45 text-[#FAF7F0]"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
          </button>
          <a
            href="#location"
            className={`inline-flex h-8 items-center rounded-full border px-3 text-[9px] font-medium tracking-[0.16em] uppercase transition-all duration-300 ${
              scrolled
                ? "border-[#8C6D46]/40 text-[#241B15] hover:bg-[#241B15] hover:text-[#FAF7F0]"
                : "border-[#DEC092]/50 text-[#FAF7F0] hover:bg-[#DEC092] hover:text-[#241B15]"
            }`}
          >
            Location
          </a>
        </div>
      </div>
    </motion.header>
  );
}
