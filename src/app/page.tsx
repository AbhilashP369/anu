"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { EditorialCursor } from "@/components/EditorialCursor";
import { MinimalNav } from "@/components/MinimalNav";
import { OpeningCardScene } from "@/components/OpeningCardScene";
import { HeroSection } from "@/components/HeroSection";
import { InvitationDetails } from "@/components/InvitationDetails";
import { RsvpSection } from "@/components/RsvpSection";

export default function HomePage() {
  const [cardOpened, setCardOpened] = useState(false);

  const handleReplayCard = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCardOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <EditorialCursor />

      <AnimatePresence mode="wait">
        {!cardOpened && (
          <OpeningCardScene
            key="opening-card"
            onOpen={() => setCardOpened(true)}
          />
        )}
      </AnimatePresence>

      <MinimalNav visible={cardOpened} onReplayCard={handleReplayCard} />

      <main className={!cardOpened ? "h-[100svh] overflow-hidden" : ""}>
        <HeroSection key={cardOpened ? "hero-open" : "hero-closed"} isOpened={cardOpened} />
        <InvitationDetails />
        <RsvpSection />
      </main>
    </MotionConfig>
  );
}
