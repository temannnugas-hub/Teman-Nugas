"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const AUDIO_SRC = "/audio/bgm-lofi.mp3";
const TARGET_VOLUME = 0.30;

interface AmbientMusicContextValue {
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  toggle: () => void;
  stop: () => void;
}

const AmbientMusicContext = createContext<AmbientMusicContextValue | null>(
  null
);

export function useAmbientMusic(): AmbientMusicContextValue {
  const ctx = useContext(AmbientMusicContext);
  if (!ctx) {
    throw new Error(
      "useAmbientMusic must be used inside <AmbientMusicProvider>"
    );
  }
  return ctx;
}

/**
 * Clean, popup-free background music provider using HTML5 Audio.
 * Uses preload="none" so 0 KB of audio is downloaded until the user clicks ON.
 */
export function AmbientMusicProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const wantedPlayingRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);

  const cancelFade = () => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      durationMs: number,
      onDone?: () => void
    ) => {
      cancelFade();
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 2);
        try {
          audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
        } catch {
          // Ignore on devices where volume is hardware-controlled
        }

        if (t < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    []
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onWaiting = () => {
      if (wantedPlayingRef.current) setIsLoading(true);
    };
    const onPlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setHasError(false);
    };
    const onPause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };
    const onError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setHasError(true);
      wantedPlayingRef.current = false;
    };

    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, []);

  // Pause cleanly when tab is hidden / mobile browser minimized, resume on return
  useEffect(() => {
    const onVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden && wantedPlayingRef.current && !audio.paused) {
        pausedByVisibilityRef.current = true;
        cancelFade();
        audio.pause();
      } else if (
        !document.hidden &&
        wantedPlayingRef.current &&
        pausedByVisibilityRef.current
      ) {
        pausedByVisibilityRef.current = false;
        audio
          .play()
          .then(() => fadeVolume(audio, 0.02, TARGET_VOLUME, 500))
          .catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [fadeVolume]);

  useEffect(() => {
    return () => {
      cancelFade();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    wantedPlayingRef.current = false;
    pausedByVisibilityRef.current = false;
    setIsLoading(false);

    if (!audio) {
      setIsPlaying(false);
      return;
    }

    const startVol = audio.volume || TARGET_VOLUME;
    fadeVolume(audio, startVol, 0, 320, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }, [fadeVolume]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (wantedPlayingRef.current) {
      stop();
      return;
    }

    wantedPlayingRef.current = true;
    pausedByVisibilityRef.current = false;
    setHasError(false);
    setIsLoading(true);

    try {
      audio.volume = 0.02;
    } catch {
      // Ignore on iOS where volume is read-only
    }

    // Call play() synchronously inside user click gesture for mobile compatibility
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (wantedPlayingRef.current) {
            fadeVolume(audio, 0.02, TARGET_VOLUME, 650);
          }
        })
        .catch(() => {
          wantedPlayingRef.current = false;
          setIsLoading(false);
          setIsPlaying(false);
          setHasError(true);
        });
    }
  }, [fadeVolume, stop]);

  return (
    <AmbientMusicContext.Provider
      value={{
        isPlaying,
        isLoading,
        hasError,
        toggle,
        stop,
      }}
    >
      {children}
      {/* Hidden native audio element with preload="none" (zero initial load weight) */}
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" playsInline />
    </AmbientMusicContext.Provider>
  );
}
