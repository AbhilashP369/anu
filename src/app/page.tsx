"use client";

import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import {
  BackgroundMusic,
  type BackgroundMusicHandle,
} from "@/components/BackgroundMusic";
import { EditorialCursor } from "@/components/EditorialCursor";
import { MinimalNav } from "@/components/MinimalNav";
import { OpeningCardScene } from "@/components/OpeningCardScene";
import { HeroSection } from "@/components/HeroSection";
import { InvitationDetails } from "@/components/InvitationDetails";
import { RsvpSection } from "@/components/RsvpSection";

export default function HomePage() {
  const [cardOpened, setCardOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle | null>(null);

  const handleReplayCard = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCardOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <EditorialCursor />
      <BackgroundMusic ref={musicRef} visible={cardOpened} />

      <AnimatePresence mode="wait">
        {!cardOpened && (
          <OpeningCardScene
            key="opening-card"
            onStartOpen={() => musicRef.current?.startPlayback()}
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
