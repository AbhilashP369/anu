"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Navigation,
  Copy,
  Check,
  ExternalLink,
  X,
} from "lucide-react";
import { INVITATION_CONFIG } from "@/config/invitation";
import { CountdownTimer } from "./CountdownTimer";
import { BotanicalSprig, EditorialSectionBackdrop } from "./IndianOrnaments";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function InvitationDetails() {
  const [copied, setCopied] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(INVITATION_CONFIG.event.mapsQuery);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const details = [
    {
      icon: Calendar,
      label: "The Date",
      value: INVITATION_CONFIG.event.date,
      sub: INVITATION_CONFIG.event.day,
    },
    {
      icon: Clock,
      label: "Ceremony Time",
      value: INVITATION_CONFIG.event.time,
      sub: "Morning Onwards",
    },
    {
      icon: MapPin,
      label: "Venue",
      value: `${INVITATION_CONFIG.houseName} ${INVITATION_CONFIG.houseSuffix}`,
      sub: INVITATION_CONFIG.event.location,
      href: "#location",
    },
  ];

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-[#F6F1E7] py-16 text-[#241B15] sm:py-24 lg:py-32"
    >
      <div className="paper-grain pointer-events-none absolute inset-0" />
      <EditorialSectionBackdrop variant="ivory" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-8 lg:px-10">
        {/* Editorial introduction + Real Home Arch Showcase */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Arched Home Showcase (second on mobile, left on laptop) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="order-2 mx-auto w-full max-w-lg lg:order-1 lg:col-span-6 lg:max-w-none"
          >
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label="View full house image"
              className="group relative block w-full cursor-pointer overflow-hidden rounded-t-[90px] border border-[#C59B5F]/25 bg-[#FAF7F0]/70 p-1.5 text-left shadow-[0_24px_60px_-28px_rgba(36,27,21,0.14)] transition-colors hover:border-[#C59B5F]/50 sm:rounded-t-[130px] sm:p-2"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-t-[84px] sm:rounded-t-[122px]">
                <motion.img
                  src="/images/home-render.jpg"
                  alt={`${INVITATION_CONFIG.houseName} ${INVITATION_CONFIG.houseSuffix} new home in ${INVITATION_CONFIG.event.location}`}
                  initial={{ scale: 1.04 }}
                  whileInView={{ scale: 1.0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.4, ease: EASE_EDITORIAL }}
                  className="h-full w-full object-cover object-center sepia-[0.08] brightness-[0.98] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Soft faded edge & bottom vignette */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_26px_rgba(246,241,231,0.75)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F6F1E7] via-[#F6F1E7]/50 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-2 text-center">
                  <span className="text-[9px] font-medium tracking-[0.26em] text-[#4A382C] uppercase sm:text-[10px]">
                    {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix} ·{" "}
                    {INVITATION_CONFIG.event.shortLocation}
                  </span>
                </div>
              </div>
            </button>
          </motion.div>

          {/* Welcoming Story (first on mobile, right on laptop) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
            className="order-1 mx-auto max-w-2xl text-center lg:order-2 lg:col-span-6 lg:text-left"
          >
            <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-[#C59B5F]/60" />
              <span className="text-[10px] font-medium tracking-[0.3em] text-[#B55B41] uppercase">
                The Celebration
              </span>
              <span className="h-px w-8 bg-[#C59B5F]/60" />
            </div>

            <h2 className="font-serif-editorial mb-4 text-3xl leading-tight font-light text-[#241B15] sm:mb-5 sm:text-5xl">
              Gathered in Warmth at{" "}
              <span className="italic text-[#8C6D46]">
                {INVITATION_CONFIG.houseName}
              </span>
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-[#4A382C]/88 sm:text-base sm:leading-relaxed">
              {INVITATION_CONFIG.detailsIntro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Program Date Countdown */}
        <CountdownTimer />

        {/* Three-pillar event strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {details.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative flex flex-col items-center rounded-t-[80px] border border-[#D6C9B2] bg-[#FAF7F0]/75 px-5 py-8 text-center transition-colors duration-300 hover:border-[#C59B5F] sm:rounded-t-[100px] sm:px-6 sm:py-10"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B5F]/40 bg-[#F6F1E7] text-[#B55B41] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-4 w-4 stroke-[1.5]" />
                </div>
                <span className="mb-2 text-[10px] font-medium tracking-[0.26em] text-[#766151] uppercase">
                  {item.label}
                </span>
                <p className="font-serif-editorial text-2xl font-medium text-[#241B15]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs tracking-wide text-[#4A382C]/80">
                  {item.sub}
                </p>

                {item.href && (
                  <a
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.22em] text-[#B55B41] uppercase transition-colors hover:text-[#241B15]"
                  >
                    <span>See Map Below</span>
                    <Navigation className="h-3 w-3" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Prominent Location & Interactive Google Map Section */}
        <motion.div
          id="location"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative mt-14 overflow-hidden border border-[#C59B5F]/55 bg-[#FAF7F0] shadow-[0_24px_60px_-24px_rgba(36,27,21,0.14)] sm:mt-20"
        >
          <div className="pointer-events-none absolute inset-2 z-10 border border-[#C59B5F]/22 sm:inset-2.5" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Top Location Details & Actions */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-6 bg-[#C59B5F]/70" />
                  <span className="text-[10px] font-medium tracking-[0.28em] text-[#B55B41] uppercase">
                    Location &amp; Directions
                  </span>
                </div>

                <h3 className="font-serif-editorial text-3xl font-light text-[#241B15] sm:text-4xl">
                  Find Us in{" "}
                  <span className="italic text-[#8C6D46]">Kulamavu</span>
                </h3>

                <div className="mt-6 space-y-2 border-l-2 border-[#C59B5F]/60 pl-4">
                  <p className="font-serif-editorial text-2xl text-[#241B15]">
                    {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix}
                  </p>
                  <p className="text-sm text-[#4A382C]">
                    {INVITATION_CONFIG.event.location}
                  </p>
                  <p className="text-xs tracking-[0.18em] text-[#766151] uppercase">
                    {INVITATION_CONFIG.event.date} ·{" "}
                    {INVITATION_CONFIG.event.time}
                  </p>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#4A382C]/80 sm:text-sm">
                  Use Google Maps below for turn-by-turn navigation straight to
                  Kulamavu, Idukki. We cannot wait to welcome you at our
                  doorstep.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row lg:flex-col">
                <a
                  href={INVITATION_CONFIG.event.mapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#241B15] px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#FAF7F0] uppercase transition-colors duration-300 hover:bg-[#B55B41] sm:flex-1 lg:flex-none"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C59B5F]/60 bg-transparent px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#4A382C] uppercase transition-colors duration-300 hover:border-[#241B15] hover:text-[#241B15] sm:flex-1 lg:flex-none"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B55B41]" />
                      <span>Location Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Map Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Embedded Google Map */}
            <div className="relative h-[280px] border-t border-[#D6C9B2] bg-[#EAE0D0] sm:h-[360px] lg:col-span-7 lg:h-auto lg:min-h-[440px] lg:border-t-0 lg:border-l">
              <iframe
                title={`Google Map showing ${INVITATION_CONFIG.houseName} ${INVITATION_CONFIG.houseSuffix} housewarming location`}
                src={INVITATION_CONFIG.event.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </motion.div>

        {/* Family Invitation Card */}
        <motion.div
          id="family"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative mt-14 overflow-hidden border border-[#D6C9B2] bg-[#FAF7F0] px-5 py-10 sm:mt-20 sm:px-14 sm:py-16"
        >
          <div className="pointer-events-none absolute inset-2 border border-[#C59B5F]/25 sm:inset-3" />
          <BotanicalSprig className="pointer-events-none absolute -bottom-4 left-2 hidden h-32 w-24 text-[#C59B5F]/25 sm:block" />
          <BotanicalSprig
            flip
            className="pointer-events-none absolute right-2 -bottom-4 hidden h-32 w-24 text-[#C59B5F]/25 sm:block"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="text-[10px] font-medium tracking-[0.3em] text-[#8C6D46] uppercase">
              Hosted With Love By
            </span>

            <h3 className="font-serif-editorial mt-3 text-3xl font-light text-[#241B15] sm:text-4xl">
              {INVITATION_CONFIG.family.host}
            </h3>
            <p className="mt-1 text-xs tracking-[0.22em] text-[#766151] uppercase">
              {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix}
            </p>

            <div className="mx-auto my-8 h-px w-24 bg-[#C59B5F]/45" />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
              <div>
                <span className="text-[10px] tracking-[0.25em] text-[#766151] uppercase">
                  Parents
                </span>
                <p className="font-serif-editorial mt-1.5 text-2xl text-[#241B15]">
                  {INVITATION_CONFIG.family.father} &amp;{" "}
                  {INVITATION_CONFIG.family.mother}
                </p>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.25em] text-[#766151] uppercase">
                  Sister &amp; Brother-in-law
                </span>
                <p className="font-serif-editorial mt-1.5 text-2xl text-[#241B15]">
                  {INVITATION_CONFIG.family.sister} &amp;{" "}
                  {INVITATION_CONFIG.family.brotherInLaw}
                </p>
              </div>
            </div>

            {/* Gathering Schedule */}
            <div className="mt-10 border-t border-[#E7DEC8] pt-8">
              <span className="text-[10px] font-medium tracking-[0.28em] text-[#B55B41] uppercase">
                Morning Flow
              </span>
              <div className="mt-6 grid grid-cols-1 gap-6 text-left sm:grid-cols-3">
                {INVITATION_CONFIG.schedule.map((slot) => (
                  <div
                    key={slot.time}
                    className="border-l border-[#C59B5F]/45 pl-4"
                  >
                    <span className="text-[11px] font-medium tracking-[0.18em] text-[#8C6D46] uppercase">
                      {slot.time}
                    </span>
                    <p className="font-serif-editorial mt-1 text-lg text-[#241B15]">
                      {slot.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A382C]/80">
                      {slot.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Home Image Lightbox Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Home image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1410]/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden border border-[#C59B5F]/40 bg-[#FAF7F0] p-2 shadow-2xl sm:p-3"
            >
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#241B15]/85 text-[#FAF7F0] shadow-md transition-colors hover:bg-[#B55B41] sm:top-5 sm:right-5"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src="/images/home-render.jpg"
                alt={`${INVITATION_CONFIG.houseName} ${INVITATION_CONFIG.houseSuffix} new home in ${INVITATION_CONFIG.event.location}`}
                className="max-h-[80svh] w-full object-contain"
              />

              <p className="py-2 text-center text-[10px] font-medium tracking-[0.24em] text-[#4A382C] uppercase sm:text-xs">
                {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix} ·{" "}
                {INVITATION_CONFIG.event.location}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
