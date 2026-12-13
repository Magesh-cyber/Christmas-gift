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
    <header className="relative z-30 border-b border-amber-500/20 bg-[#071713]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#D97706] bg-gradient-to-br from-[#FAF7F2] to-amber-100 text-[#B91C1C] shadow-md">
            <Gift className="h-5 w-5" aria-hidden="true" />
            <GoldenBellsSvg className="absolute -top-2.5 -right-2.5 h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/50 bg-[#D97706]/20 px-2.5 py-0.5 font-display text-[10px] font-bold tracking-[0.18em] text-amber-200 uppercase">
                <Sparkles className="h-3 w-3 text-amber-300" aria-hidden="true" />
                North Pole Workshop
              </span>
              <PeppermintStickSvg className="h-5 w-5 -rotate-12" />
            </div>
            <h1 className="text-gold-emboss mt-1 font-display text-xl font-bold tracking-wide text-[#FAF7F2] sm:text-2xl">
              Santa&apos;s Workshop Gift Finder
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReplayIntro}
            title="View Workshop Doors"
            aria-label="Workshop Doors"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400/35 bg-[#FAF7F2]/10 px-3 py-2 text-xs font-semibold text-amber-100 backdrop-blur-sm transition hover:border-amber-300/70 hover:bg-[#FAF7F2]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span aria-hidden="true">🚪</span>
            <span className="hidden md:inline">Doors</span>
          </button>

          {/* Brass Sound Effects Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 py-2 text-xs font-bold tracking-wide shadow-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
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
            <span>
              {soundEnabled ? "Sound Effects ON" : "Sound Effects OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenNiceList}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#D97706]/70 bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#1E293B] shadow-md transition hover:border-[#D97706] hover:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            <ScrollText
              className="h-4 w-4 text-[#B91C1C] transition-transform group-hover:scale-105"
              aria-hidden="true"
            />
            <span className="font-serif font-bold">Nice List</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071713] px-2.5 py-0.5 font-mono text-xs font-medium text-[#FAF7F2]">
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
