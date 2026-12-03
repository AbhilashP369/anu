"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send, X } from "lucide-react";
import { INVITATION_CONFIG } from "@/config/invitation";
import { EditorialSectionBackdrop } from "./IndianOrnaments";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const WISHES_STORAGE_KEY = "kanamkombil-wishes-v1";

interface WishItem {
  id: string;
  name: string;
  message: string;
  createdAt: number;
}

function createWishId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function WishCard({
  wish,
  onRemove,
}: {
  wish: WishItem;
  onRemove: (id: string) => void;
}) {
  return (
    <article className="relative flex w-[250px] shrink-0 flex-col justify-between border border-[#D6C9B2] bg-[#FAF7F0] p-4 pr-9 shadow-[0_10px_28px_-18px_rgba(36,27,21,0.2)] sm:w-[290px]">
      <button
        type="button"
        onClick={() => onRemove(wish.id)}
        aria-label={`Remove wish from ${wish.name}`}
        title="Remove wish"
        className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#766151] transition-colors hover:bg-[#EFE8DA] hover:text-[#B55B41]"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <p className="text-xs leading-relaxed text-[#4A382C] sm:text-sm">
        &ldquo;{wish.message}&rdquo;
      </p>

      <p className="font-serif-editorial mt-3 text-base font-medium text-[#241B15]">
        — {wish.name}
      </p>
    </article>
  );
}

export function RsvpSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [lastSender, setLastSender] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WishItem[];
        if (Array.isArray(parsed)) {
          setWishes(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes, hydrated]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    const newWish: WishItem = {
      id: createWishId(),
      name: trimmedName,
      message: trimmedMessage,
      createdAt: Date.now(),
    };

    setWishes((prev) => [newWish, ...prev]);
    setLastSender(trimmedName);
    setName("");
    setMessage("");
    setSubmitted(true);
  };

  const handleRemoveWish = (id: string) => {
    setWishes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setName("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-t border-[#E7DEC8] bg-[#EFE8DA] py-16 text-[#241B15] sm:py-24 lg:py-28"
    >
      <div className="paper-grain pointer-events-none absolute inset-0" />
      <EditorialSectionBackdrop variant="beige" />

      <div className="relative mx-auto max-w-xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          className="text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C59B5F]/60" />
            <span className="text-[10px] font-medium tracking-[0.3em] text-[#B55B41] uppercase">
              Warm Wishes
            </span>
            <span className="h-px w-8 bg-[#C59B5F]/60" />
          </div>

          <h2 className="font-serif-editorial text-4xl font-light text-[#241B15] sm:text-5xl">
            Leave a <span className="italic text-[#8C6D46]">Message</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A382C]/85">
            Share a note, blessing, or warm wish for Anu, Benny, Laly, Linu &amp;
            Arunjith as we begin this new chapter at{" "}
            {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix}.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
          className="mt-8 border border-[#D6C9B2] bg-[#FAF7F0] p-5 sm:mt-10 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="py-6 text-center"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B5F] bg-[#F6F1E7] text-[#B55B41]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-serif-editorial text-3xl font-light text-[#241B15]">
                  Thank You, {lastSender}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A382C]/85">
                  Your message has been added below with warmth. We look forward
                  to seeing you on {INVITATION_CONFIG.event.date} at{" "}
                  {INVITATION_CONFIG.event.time} in{" "}
                  {INVITATION_CONFIG.event.shortLocation}.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 text-[11px] font-medium tracking-[0.22em] text-[#8C6D46] uppercase underline underline-offset-4 transition-colors hover:text-[#B55B41]"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="guest-name"
                    className="mb-2 block text-[10px] font-medium tracking-[0.24em] text-[#766151] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border-b border-[#D6C9B2] bg-transparent py-2.5 text-base text-[#241B15] placeholder:text-[#766151]/50 focus:border-[#B55B41] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-message"
                    className="mb-2 block text-[10px] font-medium tracking-[0.24em] text-[#766151] uppercase"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="guest-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message for the family..."
                    className="w-full resize-y border border-[#D6C9B2] bg-[#F6F1E7]/50 p-3.5 text-base leading-relaxed text-[#241B15] placeholder:text-[#766151]/50 focus:border-[#B55B41] focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="pt-1">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#241B15] px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-[#FAF7F0] uppercase transition-colors duration-300 hover:bg-[#B55B41]"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Moving Wish Cards Strip */}
      {wishes.length > 0 && (
        <div
          aria-label="Submitted wishes"
          className="relative mx-auto mt-10 max-w-5xl px-4 sm:mt-12 sm:px-8"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-6 bg-[#C59B5F]/50" />
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#8C6D46] uppercase">
              Wishes Shared ({wishes.length})
            </span>
            <span className="h-px w-6 bg-[#C59B5F]/50" />
          </div>

          {wishes.length === 1 ? (
            <div className="flex justify-center">
              <motion.div
                animate={{ x: [-8, 8, -8] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <WishCard wish={wishes[0]} onRemove={handleRemoveWish} />
              </motion.div>
            </div>
          ) : (
            <div className="wishes-marquee-wrapper relative overflow-x-auto overflow-y-hidden py-1 sm:overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[#EFE8DA] to-transparent sm:block" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[#EFE8DA] to-transparent sm:block" />

              <div className="animate-wishes-marquee gap-4">
                {wishes.map((wish) => (
                  <WishCard
                    key={`primary-${wish.id}`}
                    wish={wish}
                    onRemove={handleRemoveWish}
                  />
                ))}
                {wishes.map((wish) => (
                  <WishCard
                    key={`loop-${wish.id}`}
                    wish={wish}
                    onRemove={handleRemoveWish}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Minimal Editorial Footer */}
      <footer className="relative mx-auto mt-14 max-w-xl px-4 text-center text-xs text-[#766151] sm:mt-16 sm:px-8">
        <p className="font-serif-editorial text-lg text-[#4A382C]">
          {INVITATION_CONFIG.family.closingLine}
        </p>
        <p className="mt-2 tracking-[0.24em] uppercase">
          {INVITATION_CONFIG.houseName} {INVITATION_CONFIG.houseSuffix} ·{" "}
          {INVITATION_CONFIG.event.shortLocation} ·{" "}
          {INVITATION_CONFIG.event.shortDate}
        </p>

        <div className="mx-auto my-5 h-px w-14 bg-[#C59B5F]/35" />

        <p className="text-[11px] tracking-[0.16em] text-[#766151]/85">
          Digital Invitation by{" "}
          <a
            href="https://inviteus.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#8C6D46] underline decoration-[#C59B5F]/50 underline-offset-4 transition-colors hover:text-[#B55B41]"
          >
            InviteUs
          </a>
        </p>
      </footer>
    </section>
  );
}
