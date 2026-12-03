"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  forwardRef,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export interface BackgroundMusicHandle {
  startPlayback: () => void;
}

interface BackgroundMusicProps {
  visible: boolean;
}

const TARGET_VOLUME = 0.35;
const FADE_DURATION_MS = 1400;

export const BackgroundMusic = forwardRef<
  BackgroundMusicHandle,
  BackgroundMusicProps
>(function BackgroundMusic({ visible }, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeInVolume = useCallback(
    (audio: HTMLAudioElement) => {
      cancelFade();
      audio.volume = 0;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / FADE_DURATION_MS, 1);
        audio.volume = Number((progress * TARGET_VOLUME).toFixed(3));
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const stopPlayback = useCallback(() => {
    const audio = audioRef.current;
    cancelFade();
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
  }, [cancelFade]);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.muted = false;

    if (audio.readyState === 0) {
      audio.load();
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeInVolume(audio);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      fadeInVolume(audio);
    }
  }, [fadeInVolume]);

  useImperativeHandle(
    ref,
    () => ({
      startPlayback,
    }),
    [startPlayback]
  );

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      startPlayback();
    } else {
      stopPlayback();
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlaying = () => setIsPlaying(true);
    const handlePause = () => {
      cancelFade();
      setIsPlaying(false);
    };
    const handleEnded = () => {
      // Fallback loop guard if native loop is interrupted
      audio.currentTime = 0;
      audio.play().catch(() => setIsPlaying(false));
    };

    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopPlayback();
      }
    };

    const handlePageHide = () => {
      stopPlayback();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("beforeunload", handlePageHide);

    return () => {
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("beforeunload", handlePageHide);
      cancelFade();
      audio.pause();
    };
  }, [cancelFade, stopPlayback]);

  return (
    <>
      <audio ref={audioRef} loop preload="auto" aria-hidden="true">
        <source src="/audio/background-music.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            onClick={toggleAudio}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label={
              isPlaying ? "Stop background music" : "Play background music"
            }
            title={isPlaying ? "Music On (Click to stop)" : "Music Off (Click to play)"}
            className="fixed right-4 bottom-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C59B5F]/55 bg-[#241B15]/85 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-[#FAF7F0] uppercase shadow-[0_12px_30px_-10px_rgba(36,27,21,0.45)] backdrop-blur-md transition-colors duration-300 hover:border-[#DEC092] hover:bg-[#B55B41] sm:right-6 sm:bottom-6"
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#DEC092]" />
                <span className="hidden sm:inline">Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#DEC092]/75" />
                <span className="hidden sm:inline">Music Off</span>
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
});
