"use client";

import React from "react";
import { Loader2, Volume2, VolumeX } from "lucide-react";
import { useAmbientMusic } from "@/components/providers/AmbientMusicProvider";

interface SoundToggleProps {
  compact?: boolean;
  className?: string;
}

/**
 * Editorial Opt-In Music Toggle (mute by default, popup-free).
 * Plays /audio/bgm-lofi.mp3 directly via AmbientMusicProvider.
 */
export function SoundToggle({
  compact = false,
  className = "",
}: SoundToggleProps) {
  const { isPlaying, isLoading, toggle } = useAmbientMusic();
  const isActive = isPlaying || isLoading;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isActive}
      aria-label={
        isActive ? "Matikan musik latar" : "Putar musik latar Light Chill Lo-Fi"
      }
      title={
        isPlaying
          ? "Light Chill Lo-Fi: ON — Klik untuk matikan"
          : isLoading
            ? "Memuat musik..."
            : "Light Chill Lo-Fi: OFF — Klik untuk putar"
      }
      className={`group inline-flex items-center gap-2 border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 active:scale-95 ${
        isPlaying
          ? "border-tn-mint/60 bg-tn-mint/10 text-white shadow-[0_0_20px_-6px_rgba(74,201,172,0.45)]"
          : isLoading
            ? "border-tn-blue/60 bg-tn-blue/10 text-white"
            : "border-white/15 bg-white/[0.03] text-zinc-300 hover:border-tn-lilac/60 hover:text-white"
      } ${className}`}
    >
      {/* Animated 4-bar GPU equalizer or loading spinner */}
      {isLoading && !isPlaying ? (
        <Loader2 className="h-3.5 w-3.5 text-tn-blue animate-spin" />
      ) : (
        <span
          aria-hidden="true"
          className="flex items-end gap-[2px] h-3.5 w-3.5 justify-center"
        >
          <span
            className={`w-[2px] rounded-full transition-colors ${
              isPlaying
                ? "h-full bg-tn-blue animate-tn-eq-1"
                : "h-1.5 bg-zinc-500 group-hover:bg-zinc-300"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-colors ${
              isPlaying
                ? "h-full bg-tn-lilac animate-tn-eq-2"
                : "h-2.5 bg-zinc-500 group-hover:bg-zinc-300"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-colors ${
              isPlaying
                ? "h-full bg-tn-mint animate-tn-eq-3"
                : "h-2 bg-zinc-500 group-hover:bg-zinc-300"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-colors ${
              isPlaying
                ? "h-full bg-tn-cream animate-tn-eq-4"
                : "h-1 bg-zinc-500 group-hover:bg-zinc-300"
            }`}
          />
        </span>
      )}

      {!compact && (
        <span className="hidden xl:inline-flex items-center gap-1.5">
          {isPlaying ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-tn-mint" />
              <span className="text-tn-mint">Audio On</span>
            </>
          ) : isLoading ? (
            <span className="text-tn-blue">Loading</span>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
              <span>Audio</span>
            </>
          )}
        </span>
      )}
    </button>
  );
}
