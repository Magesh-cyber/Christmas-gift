"use client";

import { Gift, ScrollText, Sparkles, Volume2, VolumeX } from "lucide-react";
import {
  GoldenBellsSvg,
  PeppermintStickSvg,
} from "@/components/ChristmasOrnaments";

interface WorkshopHeaderProps {
  savedCount: number;
  savedTotal: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayIntro: () => void;
  onOpenNiceList: () => void;
}

export function WorkshopHeader({
  savedCount,
  savedTotal,
  soundEnabled,
  onToggleSound,
  onReplayIntro,
  onOpenNiceList,
}: WorkshopHeaderProps) {
  return (
    <header className="relative z-30 border-b border-amber-500/20 bg-[#071713]/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#D97706] bg-gradient-to-br from-[#FAF7F2] to-amber-100 text-[#B91C1C] shadow-md sm:h-11 sm:w-11">
            <Gift className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <GoldenBellsSvg className="absolute -top-2.5 -right-2.5 h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full border border-[#D97706]/50 bg-[#D97706]/20 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.14em] text-amber-200 uppercase sm:px-2.5 sm:text-[10px] sm:tracking-[0.18em]">
                <Sparkles className="h-2.5 w-2.5 shrink-0 text-amber-300 sm:h-3 sm:w-3" aria-hidden="true" />
                <span className="truncate">North Pole Workshop</span>
              </span>
              <PeppermintStickSvg className="hidden h-5 w-5 -rotate-12 sm:block" />
            </div>
            <h1 className="text-gold-emboss mt-0.5 truncate font-display text-base font-bold tracking-wide text-[#FAF7F2] sm:mt-1 sm:text-2xl">
              Santa&apos;s Workshop Gift Finder
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onReplayIntro}
            title="View Workshop Doors"
            aria-label="Workshop Doors"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-full border border-amber-400/35 bg-[#FAF7F2]/12 px-2.5 py-2 text-xs font-semibold text-amber-100 transition hover:border-amber-300/70 hover:bg-[#FAF7F2]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:px-3"
          >
            <span aria-hidden="true">🚪</span>
            <span className="hidden md:inline">Doors</span>
          </button>

          {/* Brass Sound Effects Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Sound Effects ON" : "Sound Effects OFF"}
            className={`inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border-2 px-3 py-2 text-xs font-bold tracking-wide shadow-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:gap-2 sm:px-3.5 ${
              soundEnabled
                ? "border-[#F59E0B] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 text-[#2C1810] hover:brightness-105"
                : "border-amber-700/60 bg-gradient-to-b from-stone-700 to-stone-800 text-amber-100/80 hover:text-amber-50"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#2C1810]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-amber-300" aria-hidden="true" />
            )}
            <span className="sm:hidden">{soundEnabled ? "SFX" : "Mute"}</span>
            <span className="hidden sm:inline">
              {soundEnabled ? "Sound Effects ON" : "Sound Effects OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenNiceList}
            className="group inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border-2 border-[#D97706]/70 bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#1E293B] shadow-md transition hover:border-[#D97706] hover:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] sm:gap-2.5 sm:px-4 sm:text-sm"
          >
            <ScrollText
              className="h-4 w-4 shrink-0 text-[#B91C1C] transition-transform group-hover:scale-105"
              aria-hidden="true"
            />
            <span className="hidden font-serif font-bold min-[400px]:inline sm:inline">
              Nice List
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#071713] px-2 py-0.5 font-mono text-xs font-medium text-[#FAF7F2] sm:gap-1.5 sm:px-2.5">
              <span>{savedCount}</span>
              {savedCount > 0 && (
                <>
                  <span className="text-[#FAF7F2]/40">·</span>
                  <span className="text-amber-300">${savedTotal}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
