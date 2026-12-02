"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 36, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 36, mass: 0.4 });

  useEffect(() => {
    const mediaFine = window.matchMedia("(pointer: fine)");
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!mediaFine.matches || mediaReduced.matches) {
      return;
    }

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='button']")
      );
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.55 : 1,
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div
        className={`h-7 w-7 rounded-full border transition-colors duration-200 ${
          interactive
            ? "border-[#C59B5F] bg-[#C59B5F]/10"
            : "border-[#C59B5F]/55 bg-transparent"
        }`}
      />
    </motion.div>
  );
}

