"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Award,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  FastForward,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { ElfAvatar } from "@/components/ElfAvatars";
import {
  GoldenBellsSvg,
  PeppermintStickSvg,
} from "@/components/ChristmasOrnaments";
import { downloadGiftTagPng } from "@/lib/giftTagPng";
import { ELF_PROFILES, QUICK_OBJECTIONS } from "@/lib/presets";
import {
  playButtonTick,
  playDeliveryFanfare,
  playElfPop,
  playUnwrapChime,
} from "@/lib/soundEffects";
import type {
  DebateMessage,
  DeliberationResponse,
  ElfName,
  VibeOption,
  WorkshopBribe,
} from "@/types/workshop";

interface DeliberationRoomProps {
  deliberationId: number;
  result: DeliberationResponse | null;
  isLoading: boolean;
  error: string | null;
  recipient: string;
  budget: number;
  vibe: VibeOption;
  isSaved: boolean;
  soundEnabled: boolean;
  onSaveToNiceList: () => void;
  onVetoAndRetry: (objectionReason: string) => void;
  onBribeElves: (bribe: WorkshopBribe, suggestedVibe?: VibeOption) => void;
  onRetryLast: () => void;
}

interface BribeOption {
  bribe: WorkshopBribe;
  label: string;
  suggestedVibe?: VibeOption;
}

const WORKSHOP_BRIBES: BribeOption[] = [
  {
    bribe: "pip_espresso",
    label: "☕ Pip's Espresso",
    suggestedVibe: "Maximum Chaos",
  },
  {
    bribe: "barnaby_calculator",
    label: "📊 Barnaby's Calculator",
    suggestedVibe: "Balanced",
  },
  {
    bribe: "clara_cocoa",
    label: "🧣 Clara's Cocoa",
  },
];

const MOOD_STAGES = [
  { label: "Checking List 📋", threshold: 1 },
  { label: "Chuckling 🔔", threshold: 3 },
  { label: "Ho-Ho-Approved! 🎅", threshold: 6 },
] as const;

const CONFETTI_PIECES = [
  { x: -135, y: -95, color: "#FBBF24", rot: -45 },
  { x: -95, y: -125, color: "#EF4444", rot: 65 },
  { x: -45, y: -135, color: "#34D399", rot: -110 },
  { x: 10, y: -140, color: "#FDE68A", rot: 35 },
  { x: 65, y: -130, color: "#FB7185", rot: 95 },
  { x: 115, y: -105, color: "#F59E0B", rot: -75 },
  { x: 140, y: -55, color: "#A78BFA", rot: 120 },
  { x: -140, y: -40, color: "#FCD34D", rot: -30 },
  { x: -115, y: 25, color: "#10B981", rot: 85 },
  { x: 120, y: 20, color: "#EF4444", rot: -90 },
  { x: -75, y: 55, color: "#FBBF24", rot: 40 },
  { x: 80, y: 50, color: "#34D399", rot: -60 },
];

function LanternSvg() {
  return (
    <svg viewBox="0 0 36 52" className="h-11 w-8 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" aria-hidden="true">
      <line x1="18" y1="0" x2="18" y2="10" stroke="#92400E" strokeWidth="2" />
      <path d="M10,12 L26,12 L22,17 L14,17 Z" fill="#78350F" />
      <rect x="11" y="17" width="14" height="22" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
      <ellipse cx="18" cy="28" rx="4" ry="7" fill="#F59E0B" />
      <ellipse cx="18" cy="29" rx="2" ry="4" fill="#FEF08A" />
      <path d="M9,39 L27,39 L24,44 L12,44 Z" fill="#78350F" />
    </svg>
  );
}

function TimberShell({ children }: { children: React.ReactNode }) {
  return (
    <section
      aria-label="The North Pole Deliberation Room"
      className="timber-stage relative flex flex-col overflow-hidden rounded-2xl border-2 border-[#7C4A2D] p-3 sm:p-4 lg:h-full lg:min-h-0"
    >
      {/* Hanging Lanterns on left & right */}
      <div className="pointer-events-none absolute top-0 left-4 z-10 hidden sm:block">
        <LanternSvg />
      </div>
      <div className="pointer-events-none absolute top-0 right-4 z-10 hidden sm:block">
        <LanternSvg />
      </div>

      {/* Suspended Wooden Sign flanked by Peppermint Sticks & Golden Bells */}
      <div className="relative z-10 mb-3 flex shrink-0 flex-col items-center">
        <div className="flex w-48 justify-between px-4">
          <span className="h-2.5 w-0.5 bg-amber-500/70" />
          <span className="h-2.5 w-0.5 bg-amber-500/70" />
        </div>
        <div className="relative flex items-center gap-2 rounded-xl border-2 border-[#D97706]/70 bg-gradient-to-b from-[#5B3522] to-[#3A2014] px-4 py-1.5 text-center shadow-lg sm:px-5">
          <PeppermintStickSvg className="h-6 w-5 -rotate-12" curved={false} />
          <span className="text-gold-emboss font-display text-sm font-bold tracking-wider text-amber-100 sm:text-base">
            The North Pole Deliberation Room
          </span>
          <GoldenBellsSvg className="h-6 w-6" />
        </div>
      </div>

      {/* Parchment Interior (contained height on desktop) */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-xl border border-[#D97706]/35 bg-[#FAF7F2] p-4 text-[#1E293B] shadow-lg sm:p-5 lg:min-h-0">
        {children}
      </div>
    </section>
  );
}

function WaxSealSvg() {
  return (
    <svg
      viewBox="0 0 96 96"
      className="h-20 w-20 drop-shadow-md"
      aria-label="Official crimson snowflake wax seal"
    >
      <defs>
        <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="60%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>
      <path
        d="M48 4 C54 4,58 8,64 9 C70 10,76 12,80 17 C84 22,87 28,89 34 C91 40,92 46,91 52 C90 58,89 65,85 70 C81 75,77 81,71 85 C65 89,58 91,51 92 C44 93,37 91,31 88 C25 85,19 81,15 76 C11 71,7 64,6 57 C5 50,5 43,7 36 C9 29,12 23,17 18 C22 13,28 9,35 7 C40 5,44 4,48 4 Z"
        fill="url(#waxGrad)"
      />
      <circle
        cx="48"
        cy="48"
        r="31"
        fill="none"
        stroke="rgba(254, 226, 226, 0.55)"
        strokeWidth="2"
      />
      <g
        stroke="#FEF2F2"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.95"
      >
        <line x1="48" y1="27" x2="48" y2="69" />
        <line x1="29.8" y1="37.5" x2="66.2" y2="58.5" />
        <line x1="66.2" y1="37.5" x2="29.8" y2="58.5" />
        <polyline points="43,32 48,37 53,32" fill="none" />
        <polyline points="43,64 48,59 53,64" fill="none" />
      </g>
      <circle cx="48" cy="48" r="4.5" fill="#FEF2F2" />
    </svg>
  );
}

const GOLDEN_DUST = [
  { left: "14%", top: "24%", size: 3, dur: 4.2, delay: 0 },
  { left: "26%", top: "62%", size: 2.5, dur: 5.1, delay: 0.6 },
  { left: "38%", top: "18%", size: 3.5, dur: 4.8, delay: 1.1 },
  { left: "52%", top: "42%", size: 2.5, dur: 4.5, delay: 0.3 },
  { left: "64%", top: "22%", size: 3, dur: 5.4, delay: 1.5 },
  { left: "78%", top: "54%", size: 3.5, dur: 4.6, delay: 0.8 },
  { left: "86%", top: "28%", size: 2.5, dur: 5.0, delay: 1.8 },
  { left: "44%", top: "74%", size: 3, dur: 4.9, delay: 0.4 },
];

function GoldFiligreeCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`pointer-events-none h-8 w-8 text-amber-400/55 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4,28 C4,12 12,4 28,4 M10,22 C10,14 14,10 22,10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

function SantaDeliveryBox({
  boxRef,
  isBursting,
  onUnwrap,
}: {
  boxRef?: RefObject<HTMLDivElement | null>;
  isBursting: boolean;
  onUnwrap: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={boxRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      style={{
        background:
          "radial-gradient(ellipse 75% 65% at 52% 40%, #3b1d0e 0%, #1c1610 48%, #071713 100%)",
      }}
      className="relative mt-4 scroll-mt-4 overflow-hidden rounded-2xl border border-[#D97706]/65 px-4 py-6 text-center text-[#FAF7F2] shadow-[0_18px_42px_rgba(0,0,0,0.5)] will-change-transform sm:px-5"
    >
      {/* Subtle Inner Gold Filigree Frame & Corner Flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-xl border border-amber-400/25"
      />
      <GoldFiligreeCorner className="absolute top-3 left-3" />
      <GoldFiligreeCorner className="absolute top-3 right-3 rotate-90" />
      <GoldFiligreeCorner className="absolute bottom-3 left-3 -rotate-90" />
      <GoldFiligreeCorner className="absolute right-3 bottom-3 rotate-180" />

      {/* Drifting Golden Candlelight Dust Particles (trimmed on mobile) */}
      {GOLDEN_DUST.map((particle, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.55 }
              : {
                  y: [0, -14, 0],
                  x: [0, idx % 2 === 0 ? 6 : -6, 0],
                  opacity: [0.25, 0.9, 0.25],
                }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: particle.dur,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className={`pointer-events-none absolute rounded-full bg-amber-200 will-change-transform ${
            idx % 2 === 1 ? "hidden sm:block" : ""
          }`}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center">
        {/* Refined Editorial Crest */}
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-amber-400/70" />
          <span className="font-display text-[11px] font-bold tracking-[0.22em] text-amber-200/95 uppercase sm:text-xs">
            Special Delivery from Santa
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-amber-400/70" />
        </div>

        {/* Centered Luxury Velvet Gift Box */}
        <div className="mt-4 flex flex-col items-center justify-center">
          <motion.button
            type="button"
            onClick={onUnwrap}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className="group relative flex min-h-[44px] cursor-pointer touch-manipulation flex-col items-center focus:outline-none"
          >
            {/* Confetti Burst on Unwrap */}
            {isBursting &&
              CONFETTI_PIECES.map((piece, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 0.7 }}
                  animate={{
                    opacity: 0,
                    x: piece.x,
                    y: piece.y,
                    rotate: piece.rot,
                    scale: 1.35,
                  }}
                  transition={{ duration: 0.48, ease: "easeOut" }}
                  style={{ backgroundColor: piece.color }}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-30 h-3 w-2 rounded-xs"
                />
              ))}

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { y: 10, opacity: 0, scale: 0.92 }}
              animate={
                isBursting
                  ? { scale: [1, 1.15, 0.88], y: [0, -8, 0] }
                  : prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -4, 0],
                      }
              }
              transition={
                isBursting
                  ? { duration: 0.38, ease: "easeOut" }
                  : prefersReducedMotion
                    ? { duration: 0.25 }
                    : {
                        opacity: { duration: 0.35 },
                        scale: { type: "spring", stiffness: 185, damping: 16 },
                        y: { duration: 2.1, repeat: Infinity, ease: "easeInOut" },
                      }
              }
              className="relative will-change-transform"
            >
              {/* Warm Radial Spotlight Pool Beneath Gift Box */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-1/2 h-10 w-40 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.48)_0%,rgba(217,119,6,0.16)_52%,transparent_76%)]"
              />

              {/* Luxury Velvet Crimson Box + Brushed Metallic Gold Foil Ribbon */}
              <svg
                viewBox="0 0 176 164"
                className="relative h-36 w-40 drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="velvetFront" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B91C1C" />
                    <stop offset="55%" stopColor="#7F1D1D" />
                    <stop offset="100%" stopColor="#450A0A" />
                  </linearGradient>
                  <linearGradient id="velvetSide" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#691010" />
                    <stop offset="100%" stopColor="#3B0707" />
                  </linearGradient>
                  <linearGradient id="velvetLidTop" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DC2626" />
                    <stop offset="65%" stopColor="#991B1B" />
                    <stop offset="100%" stopColor="#691010" />
                  </linearGradient>
                  <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="32%" stopColor="#FBBF24" />
                    <stop offset="68%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                  <linearGradient id="goldFoilSide" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#92400E" />
                  </linearGradient>
                </defs>

                {/* Box 3D Side Face */}
                <polygon
                  points="124,70 152,55 152,122 124,138"
                  fill="url(#velvetSide)"
                  stroke="#3B0707"
                  strokeWidth="1.2"
                />
                {/* Box Front Face */}
                <rect
                  x="26"
                  y="70"
                  width="98"
                  height="68"
                  rx="4"
                  fill="url(#velvetFront)"
                  stroke="#450A0A"
                  strokeWidth="1.2"
                />
                {/* Subtle Velvet Edge Sheen */}
                <line
                  x1="28"
                  y1="72"
                  x2="28"
                  y2="135"
                  stroke="rgba(254, 202, 202, 0.2)"
                  strokeWidth="1.5"
                />

                {/* Brushed Metallic Gold Foil Ribbons on Box */}
                <polygon
                  points="134,64 143,59 143,127 134,132"
                  fill="url(#goldFoilSide)"
                />
                <polygon
                  points="124,96 152,81 152,93 124,108"
                  fill="url(#goldFoilSide)"
                />
                <rect x="65" y="70" width="20" height="68" fill="url(#goldFoil)" />
                <rect x="26" y="96" width="98" height="14" fill="url(#goldFoil)" />
                <line
                  x1="67"
                  y1="71"
                  x2="67"
                  y2="137"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1"
                />

                {/* Animated Velvet Lid & Satin Bow */}
                <motion.g
                  animate={
                    isBursting
                      ? { y: -30, x: -12, rotate: -24, opacity: 0 }
                      : { y: 0, x: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.36, ease: "easeOut" }}
                >
                  {/* Lid Top Perspective */}
                  <polygon
                    points="20,54 49,38 158,38 128,54"
                    fill="url(#velvetLidTop)"
                    stroke="#5C1313"
                    strokeWidth="1.2"
                  />
                  {/* Lid Side Face */}
                  <polygon
                    points="128,54 158,38 158,56 128,72"
                    fill="url(#velvetSide)"
                    stroke="#450A0A"
                    strokeWidth="1.2"
                  />
                  {/* Lid Front Lip */}
                  <rect
                    x="20"
                    y="54"
                    width="108"
                    height="18"
                    rx="3"
                    fill="url(#velvetFront)"
                    stroke="#450A0A"
                    strokeWidth="1.2"
                  />
                  {/* Gold Foil Lid Ribbon */}
                  <polygon
                    points="65,54 88,38 106,38 85,54"
                    fill="url(#goldFoil)"
                  />
                  <rect x="65" y="54" width="20" height="18" fill="url(#goldFoil)" />
                  <polygon
                    points="136,49 146,44 146,62 136,67"
                    fill="url(#goldFoilSide)"
                  />

                  {/* Detailed Multi-Loop Satin Bow & Ribbon Tails */}
                  <path
                    d="M84,43 C74,50 64,61 56,64 C63,66 74,56 83,46 Z"
                    fill="url(#goldFoilSide)"
                  />
                  <path
                    d="M86,43 C96,50 107,61 114,64 C107,66 96,56 87,46 Z"
                    fill="url(#goldFoilSide)"
                  />
                  {/* Outer Loops */}
                  <path
                    d="M85,41 C58,14 34,24 46,42 C56,50 76,46 85,41 Z"
                    fill="url(#goldFoil)"
                    stroke="#92400E"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M85,41 C112,14 136,24 124,42 C114,50 94,46 85,41 Z"
                    fill="url(#goldFoil)"
                    stroke="#92400E"
                    strokeWidth="1.2"
                  />
                  {/* Inner Satin Fold Loops */}
                  <path
                    d="M85,41 C68,26 52,32 58,41 C65,45 78,43 85,41 Z"
                    fill="#FEF3C7"
                    opacity="0.72"
                  />
                  <path
                    d="M85,41 C102,26 118,32 112,41 C105,45 92,43 85,41 Z"
                    fill="#FEF3C7"
                    opacity="0.72"
                  />
                  {/* Center Satin Knot */}
                  <ellipse
                    cx="85"
                    cy="41"
                    rx="8"
                    ry="6.5"
                    fill="url(#goldFoil)"
                    stroke="#92400E"
                    strokeWidth="1.4"
                  />
                </motion.g>
              </svg>
            </motion.div>

            <motion.span
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="mt-1.5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-300/75 bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#991B1B] px-5 py-2.5 font-display text-xs font-bold tracking-wider text-[#FAF7F2] shadow-[0_6px_20px_rgba(185,28,28,0.45)] will-change-transform transition group-hover:brightness-110 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
              Click to Unwrap Santa&apos;s Verdict
            </motion.span>
          </motion.button>
        </div>

        {/* Replay Voice Button */}
        <button
          type="button"
          onClick={() => playDeliveryFanfare(true, true)}
          className="mt-4 inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 rounded-full border border-amber-300/35 bg-[#FAF7F2]/12 px-4 py-2 text-xs font-medium tracking-wide text-amber-100 shadow-sm transition hover:border-amber-300/60 hover:bg-[#FAF7F2]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <span>🔊 Merry Christmas!</span>
        </button>
      </div>
    </motion.div>
  );
}

export function DeliberationRoom({
  deliberationId,
  result,
  isLoading,
  error,
  recipient,
  budget,
  vibe,
  isSaved,
  soundEnabled,
  onSaveToNiceList,
  onVetoAndRetry,
  onBribeElves,
  onRetryLast,
}: DeliberationRoomProps) {
  if (isLoading) {
    return (
      <TimberShell>
        <div className="workshop-scroll flex flex-1 flex-col justify-between lg:min-h-0 lg:overflow-y-auto">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1E293B]">
              The elves are debating ideas...
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              For <span className="font-semibold">{recipient}</span> ·{" "}
              <span className="font-mono font-semibold text-[#B91C1C]">
                ${budget}
              </span>{" "}
              ({vibe})
            </p>
          </div>

          <div className="my-5 space-y-3">
            {(["Barnaby", "Clara", "Pip"] as ElfName[]).map((elfName, idx) => {
              const profile = ELF_PROFILES[elfName];
              const activity =
                elfName === "Barnaby"
                  ? "Checking durability and everyday value..."
                  : elfName === "Clara"
                    ? "Looking for thoughtful, personal touches..."
                    : "Cooking up a fun surprise within budget...";
              return (
                <motion.div
                  key={elfName}
                  initial={{ opacity: 0.4, x: -6 }}
                  animate={{ opacity: [0.6, 1, 0.6], x: 0 }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: idx * 0.35,
                  }}
                  className={`flex items-center gap-3.5 rounded-xl border p-4 ${profile.cardBorder} ${profile.cardBg}`}
                >
                  <ElfAvatar elf={elfName} size="md" isActive />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#1E293B]">
                      {profile.name}{" "}
                      <span className="font-normal text-slate-500">
                        · {profile.title}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{activity}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="text-center font-mono text-xs text-slate-500">
            Reviewing pitches...
          </p>
        </div>
      </TimberShell>
    );
  }

  if (error) {
    return (
      <TimberShell>
        <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-[#B91C1C]">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-[#1E293B]">
            Workshop Hiccup
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            {error}
          </p>
          <button
            type="button"
            onClick={onRetryLast}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#991B1B]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try Summoning Again
          </button>
        </div>
      </TimberShell>
    );
  }

  if (!result) {
    return (
      <TimberShell>
        <div className="workshop-scroll flex flex-1 flex-col justify-center lg:min-h-0 lg:overflow-y-auto">
          <div>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
              Meet Santa&apos;s Gift Elves
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Enter who you&apos;re shopping for on the left, and the elves
              will pitch ideas before Santa picks the winner.
            </p>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
            {(["Barnaby", "Clara", "Pip"] as ElfName[]).map((elfName) => {
              const profile = ELF_PROFILES[elfName];
              return (
                <div
                  key={elfName}
                  className={`rounded-xl border p-4 shadow-xs ${profile.cardBorder} ${profile.cardBg}`}
                >
                  <ElfAvatar elf={elfName} size="lg" />
                  <h3 className="mt-3 font-serif text-base font-bold text-[#1E293B]">
                    {profile.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    {profile.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {profile.tagline}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </TimberShell>
    );
  }

  return (
    <ActiveDeliberation
      key={deliberationId}
      result={result}
      isLoading={isLoading}
      recipient={recipient}
      budget={budget}
      vibe={vibe}
      isSaved={isSaved}
      soundEnabled={soundEnabled}
      onSaveToNiceList={onSaveToNiceList}
      onVetoAndRetry={onVetoAndRetry}
      onBribeElves={onBribeElves}
    />
  );
}

interface ActiveDeliberationProps {
  result: DeliberationResponse;
  isLoading: boolean;
  recipient: string;
  budget: number;
  vibe: VibeOption;
  isSaved: boolean;
  soundEnabled: boolean;
  onSaveToNiceList: () => void;
  onVetoAndRetry: (objectionReason: string) => void;
  onBribeElves: (bribe: WorkshopBribe, suggestedVibe?: VibeOption) => void;
}

function ActiveDeliberation({
  result,
  isLoading,
  recipient,
  budget,
  vibe,
  isSaved,
  soundEnabled,
  onSaveToNiceList,
  onVetoAndRetry,
  onBribeElves,
}: ActiveDeliberationProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isDeliveryReady, setIsDeliveryReady] = useState(false);
  const [isBursting, setIsBursting] = useState(false);
  const [isUnwrapped, setIsUnwrapped] = useState(false);
  const [showVetoBox, setShowVetoBox] = useState(false);
  const [customObjection, setCustomObjection] = useState("");
  const [personalNote, setPersonalNote] = useState("");

  const soundRef = useRef(soundEnabled);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const giftRevealRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  // Smoothly scroll to the wrapped present when delivery completes, and keep panel scrolled during debate
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isDeliveryReady && !isUnwrapped && giftRevealRef.current) {
        giftRevealRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        return;
      }
      const el = scrollContainerRef.current;
      if (el) {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: "smooth",
        });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [visibleCount, isDeliveryReady, isUnwrapped, showVetoBox]);

  useEffect(() => {
    const totalMessages = result.debate_messages.length;
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(
      setTimeout(() => {
        playElfPop(0, soundRef.current);
      }, 60),
    );

    for (let i = 2; i <= totalMessages; i += 1) {
      timers.push(
        setTimeout(() => {
          setVisibleCount(i);
          playElfPop(i - 1, soundRef.current);
        }, (i - 1) * 620),
      );
    }

    timers.push(
      setTimeout(() => {
        setIsDeliveryReady(true);
        playDeliveryFanfare(soundRef.current);
      }, totalMessages * 620 + 240),
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [result]);

  const handleSkipAnimation = () => {
    playButtonTick(soundEnabled);
    setVisibleCount(result.debate_messages.length);
    setIsDeliveryReady(true);
    playDeliveryFanfare(soundEnabled, true);
  };

  const handleUnwrapPresent = () => {
    if (isBursting || isUnwrapped) return;
    playUnwrapChime(soundEnabled);
    setIsBursting(true);
    setTimeout(() => {
      setIsUnwrapped(true);
      setIsBursting(false);
    }, 380);
  };

  const handleSubmitObjection = (reason: string) => {
    const trimmed = reason.trim();
    if (!trimmed || isLoading) return;
    playButtonTick(soundEnabled);
    setShowVetoBox(false);
    onVetoAndRetry(trimmed);
  };

  const handleBribeClick = (bribeOption: BribeOption) => {
    if (isLoading) return;
    playButtonTick(soundEnabled);
    onBribeElves(bribeOption.bribe, bribeOption.suggestedVibe);
  };

  const totalMessages = result.debate_messages.length || 6;
  const moodPercent = isUnwrapped
    ? 100
    : Math.min(100, Math.round((visibleCount / totalMessages) * 100));

  const currentMoodIndex = MOOD_STAGES.reduce((acc, stage, idx) => {
    if (visibleCount >= stage.threshold) return idx;
    return acc;
  }, 0);

  const visibleMessages: DebateMessage[] = result.debate_messages.slice(
    0,
    visibleCount,
  );
  const winningElfProfile = ELF_PROFILES[result.santa_verdict.winning_elf];
  const amazonSearchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    result.santa_verdict.search_query,
  )}`;
  const googleShopUrl = `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
    result.santa_verdict.search_query,
  )}`;
  const withinBudget = result.santa_verdict.estimated_price <= budget;

  return (
    <TimberShell>
      {/* Pinned Top: Room Header + Santa's Mood Meter */}
      <div className="shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B]/10 pb-3">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#1E293B] sm:text-xl">
              Gifts for {recipient}
            </h2>
            <p className="text-xs text-slate-500">
              Budget:{" "}
              <span className="font-mono font-semibold text-[#1E293B]">
                ${budget}
              </span>{" "}
              · {vibe}
            </p>
          </div>

          {!isDeliveryReady && (
            <button
              type="button"
              onClick={handleSkipAnimation}
              className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#1E293B]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] shadow-xs transition hover:border-[#D97706] hover:bg-amber-50 sm:min-h-[34px] sm:px-3 sm:py-1.5"
            >
              <FastForward className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              Skip Animation
            </button>
          )}
        </div>

        {/* Santa's Mood Meter */}
        <div className="mt-3 rounded-xl border border-[#D97706]/30 bg-white/90 px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold tracking-wider text-slate-600 uppercase">
              Santa&apos;s Mood Meter
            </span>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-[#B91C1C]">
              {MOOD_STAGES[currentMoodIndex]?.label}
            </span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
            <motion.div
              initial={{ scaleX: 0.16 }}
              animate={{ scaleX: moodPercent / 100 }}
              transition={{ duration: 0.42, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full rounded-full bg-gradient-to-r from-emerald-600 via-[#D97706] to-[#B91C1C] will-change-transform"
            />
          </div>

          <div className="mt-1.5 grid grid-cols-3 gap-1 text-[10px] font-semibold">
            {MOOD_STAGES.map((stage, idx) => {
              const reached = idx <= currentMoodIndex;
              const current = idx === currentMoodIndex;
              return (
                <span
                  key={stage.label}
                  className={`truncate transition-colors ${
                    idx === 0
                      ? "text-left"
                      : idx === 2
                        ? "text-right"
                        : "text-center"
                  } ${
                    current
                      ? "text-[#B91C1C]"
                      : reached
                        ? "text-slate-700"
                        : "text-slate-400"
                  }`}
                >
                  {stage.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contained Scrollable Stage (debate turns + Santa delivery + verdict) */}
      <div
        ref={scrollContainerRef}
        className="workshop-scroll mt-3.5 flex-1 space-y-3 pr-1.5 lg:min-h-0 lg:overflow-y-auto"
      >
        <AnimatePresence initial={false}>
          {visibleMessages.map((msg, index) => {
            const profile = ELF_PROFILES[msg.speaker];
            const isCurrentlySpeaking =
              index === visibleCount - 1 && !isDeliveryReady;

            return (
              <motion.article
                key={`${msg.speaker}-${index}-${msg.pitch_item}`}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className={`relative rounded-xl border p-3.5 shadow-xs ${profile.cardBorder} ${profile.cardBg}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ElfAvatar
                      elf={msg.speaker}
                      size="md"
                      isActive={isCurrentlySpeaking}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1E293B]">
                          {profile.name}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {profile.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${profile.pillBg} ${profile.pillText}`}
                  >
                    <span className="max-w-[180px] truncate sm:max-w-[230px]">
                      {msg.pitch_item}
                    </span>
                    <span className="font-mono font-bold">
                      ${msg.estimated_price}
                    </span>
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.06, duration: 0.22 }}
                  className="relative mt-2.5 rounded-xl border border-black/8 bg-white/90 px-3 py-2 text-[13px] leading-relaxed text-[#1E293B] shadow-2xs"
                >
                  &ldquo;{msg.dialogue}&rdquo;
                </motion.div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {/* Santa Delivery State & Click-to-Unwrap */}
        <AnimatePresence mode="wait">
          {isDeliveryReady && !isUnwrapped && (
            <SantaDeliveryBox
              key="santa-delivery"
              boxRef={giftRevealRef}
              isBursting={isBursting}
              onUnwrap={handleUnwrapPresent}
            />
          )}

          {isUnwrapped && (
            <motion.div
              key="unwrapped-verdict"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 21 }}
              className="rounded-2xl border-2 border-[#D97706] bg-gradient-to-br from-amber-50/90 via-[#FAF7F2] to-rose-50/45 p-4 shadow-lg shadow-[#D97706]/15 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D97706]/25 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D97706] text-white shadow-xs">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold tracking-wider text-[#D97706] uppercase">
                      Santa&apos;s Pick
                    </span>
                    <h3 className="font-serif text-base font-bold text-[#1E293B] sm:text-lg">
                      {result.santa_verdict.winning_gift}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      withinBudget
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {withinBudget ? `Within $${budget} budget` : `$${budget} limit`}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${winningElfProfile.pillBg} ${winningElfProfile.pillText}`}
                  >
                    Won by {result.santa_verdict.winning_elf}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#1E293B]">
                {result.santa_verdict.reasoning}
              </p>

              {/* Elf Pitch Summary Mini-Strip */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  Final Pitches:
                </span>
                {(["Barnaby", "Clara", "Pip"] as ElfName[]).map((elfName) => {
                  const latestPitch = [...result.debate_messages]
                    .reverse()
                    .find((m) => m.speaker === elfName);
                  const prof = ELF_PROFILES[elfName];
                  const isWinner = result.santa_verdict.winning_elf === elfName;
                  return (
                    <span
                      key={elfName}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isWinner
                          ? "border-[#D97706] bg-amber-100/90 text-[#1E293B] shadow-2xs"
                          : `${prof.cardBorder} bg-white/80 text-slate-700`
                      }`}
                    >
                      {isWinner && <span aria-hidden="true">👑</span>}
                      <span>{elfName}:</span>
                      <span className="font-mono font-bold">
                        {latestPitch ? `$${latestPitch.estimated_price}` : "—"}
                      </span>
                    </span>
                  );
                })}
              </div>

              {/* Official Wax-Sealed Parchment Gift Tag */}
              <div className="relative mt-3.5 overflow-hidden rounded-xl border-2 border-[#D97706]/60 bg-[#FAF7F2] p-4 shadow-sm">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-14 h-full w-3 bg-gradient-to-b from-amber-300/45 via-amber-400/35 to-amber-500/45"
                />
                <div className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#B91C1C]/20" />

                <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-[#D97706]/25 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border-2 border-[#D97706] bg-[#071713]"
                    />
                    <span className="font-display text-[10px] font-bold tracking-[0.16em] text-[#B91C1C] uppercase">
                      North Pole Gift Approval
                    </span>
                  </div>
                  <span className="rounded border border-[#B91C1C]/40 bg-rose-50 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#B91C1C] uppercase">
                    Approved by Santa
                  </span>
                </div>

                <div className="relative mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div>
                      <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                        Prepared For
                      </span>
                      <p className="font-serif text-sm font-bold text-[#1E293B]">
                        {recipient}
                      </p>
                    </div>

                    <div>
                      <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                        Winning Gift
                      </span>
                      <p className="font-serif text-lg font-bold leading-snug text-[#B91C1C] sm:text-xl">
                        {result.santa_verdict.winning_gift}
                      </p>
                      {personalNote.trim() && (
                        <p className="mt-1 font-serif text-xs italic text-slate-600">
                          &ldquo;{personalNote.trim()}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-0.5">
                      <div>
                        <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                          Estimated Price
                        </span>
                        <span className="font-mono text-sm font-bold text-[#071713]">
                          ${result.santa_verdict.estimated_price}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                          Signed By
                        </span>
                        <span className="font-script text-2xl leading-none text-[#1E293B]">
                          {result.santa_verdict.winning_elf} the Elf
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end">
                    <WaxSealSvg />
                  </div>
                </div>
              </div>

              {/* Optional Personal Note for Gift Tag & PNG Export */}
              <div className="mt-3">
                <input
                  type="text"
                  maxLength={90}
                  value={personalNote}
                  onChange={(e) => setPersonalNote(e.target.value)}
                  placeholder='Add a personal holiday note to the Gift Tag (e.g., "Do not open before midnight!")...'
                  aria-label="Personal holiday note for gift tag"
                  className="min-h-[44px] w-full rounded-xl border border-[#D97706]/35 bg-white/90 px-3.5 py-2 text-base text-[#1E293B] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20 sm:min-h-0 sm:text-xs"
                />
              </div>

              {/* Verdict Action Buttons */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <a
                  href={amazonSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 rounded-xl bg-[#071713] px-3.5 py-2 text-xs font-bold text-[#FAF7F2] shadow-xs transition hover:bg-[#071713]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Find Gift on Amazon
                </a>

                <a
                  href={googleShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 rounded-xl border border-[#1E293B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#D97706] hover:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
                >
                  <ExternalLink className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  Google Shop
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playButtonTick(soundEnabled);
                    downloadGiftTagPng({
                      recipient,
                      winning_gift: result.santa_verdict.winning_gift,
                      estimated_price: result.santa_verdict.estimated_price,
                      winning_elf: result.santa_verdict.winning_elf,
                      personalNote,
                    });
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-xl border border-[#D97706] bg-amber-50 px-3.5 py-2 text-xs font-bold text-[#1E293B] transition hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
                >
                  <Download className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
                  Download Gift Tag
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playButtonTick(soundEnabled);
                    onSaveToNiceList();
                  }}
                  disabled={isSaved}
                  className={`inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] ${
                    isSaved
                      ? "cursor-default border-emerald-700/30 bg-emerald-50 text-emerald-800"
                      : "border-[#1E293B]/20 bg-white text-[#1E293B] hover:border-[#D97706] hover:bg-amber-50"
                  }`}
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      Saved to Nice List
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                      Save to Nice List
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    playButtonTick(soundEnabled);
                    setShowVetoBox((prev) => !prev);
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-xl border border-[#B91C1C]/30 bg-rose-50/70 px-3.5 py-2 text-xs font-bold text-[#B91C1C] transition hover:border-[#B91C1C] hover:bg-rose-100/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Ask Elves Again
                </button>
              </div>

              {/* Inline Veto Drawer (GPU-composited reveal) */}
              <AnimatePresence>
                {showVetoBox && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="will-change-transform"
                  >
                    <div className="mt-3.5 rounded-xl border border-[#B91C1C]/25 bg-white p-3.5">
                      <p className="text-xs font-bold tracking-wide text-[#B91C1C] uppercase">
                        Veto This Pick — Tell the Elves Why
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {QUICK_OBJECTIONS.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            disabled={isLoading}
                            onClick={() => handleSubmitObjection(chip)}
                            className="min-h-[44px] cursor-pointer touch-manipulation rounded-full border border-[#1E293B]/15 bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:border-[#B91C1C] hover:bg-rose-50 hover:text-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[32px] sm:px-3 sm:py-1"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>

                      <div className="mt-2.5 flex gap-2">
                        <input
                          type="text"
                          value={customObjection}
                          onChange={(e) => setCustomObjection(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleSubmitObjection(customObjection);
                            }
                          }}
                          placeholder="Or type a custom objection..."
                          className="min-h-[44px] w-full rounded-xl border border-[#1E293B]/15 bg-[#FAF7F2] px-3 py-2 text-base text-[#1E293B] placeholder:text-slate-400 focus:border-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/20 sm:min-h-0 sm:py-1.5 sm:text-xs"
                        />
                        <button
                          type="button"
                          disabled={isLoading || !customObjection.trim()}
                          onClick={() => handleSubmitObjection(customObjection)}
                          className="inline-flex min-h-[44px] shrink-0 cursor-pointer touch-manipulation items-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#991B1B] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 sm:px-3 sm:py-1.5"
                        >
                          <Send className="h-3 w-3" aria-hidden="true" />
                          Veto
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pinned Bottom: Nudge the Elves Bar */}
      <div className="mt-3 shrink-0 rounded-xl border border-[#D97706]/30 bg-amber-50/75 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wider text-[#1E293B] uppercase">
            Nudge the Elves
          </span>
          <div className="flex flex-wrap gap-1.5">
            {WORKSHOP_BRIBES.map((bribeOption) => (
              <button
                key={bribeOption.bribe}
                type="button"
                disabled={isLoading}
                onClick={() => handleBribeClick(bribeOption)}
                className="min-h-[44px] cursor-pointer touch-manipulation rounded-full border border-[#D97706]/45 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] shadow-2xs transition hover:border-[#B91C1C] hover:bg-amber-50 hover:text-[#B91C1C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[32px] sm:px-3 sm:py-1 sm:text-[11px]"
              >
                {bribeOption.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </TimberShell>
  );
}
