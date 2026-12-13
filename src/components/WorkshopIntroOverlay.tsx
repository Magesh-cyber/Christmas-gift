"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CrystalSnowflake } from "@/components/CrystalSnowflake";
import {
  GoldenBellsSvg,
  PeppermintStickSvg,
} from "@/components/ChristmasOrnaments";

interface WorkshopIntroOverlayProps {
  isOpen: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBeginOpen: () => void;
  onFinishOpen: () => void;
  onSkip: () => void;
}

const INTRO_SNOW_FLAKES = [
  { left: "5%", size: "15px", dur: "9s", delay: "-1s", drift: "18px" },
  { left: "13%", size: "20px", dur: "11.5s", delay: "-4s", drift: "-20px" },
  { left: "21%", size: "14px", dur: "8.5s", delay: "-2s", drift: "15px" },
  { left: "31%", size: "18px", dur: "10.5s", delay: "-6s", drift: "-18px" },
  { left: "42%", size: "22px", dur: "12s", delay: "-3s", drift: "22px" },
  { left: "53%", size: "15px", dur: "9.2s", delay: "-5s", drift: "-16px" },
  { left: "63%", size: "19px", dur: "11.4s", delay: "-1.5s", drift: "19px" },
  { left: "73%", size: "14px", dur: "8.8s", delay: "-7s", drift: "-14px" },
  { left: "84%", size: "18px", dur: "10.2s", delay: "-2.5s", drift: "17px" },
  { left: "93%", size: "16px", dur: "9.5s", delay: "-4.5s", drift: "-15px" },
];

const SEAM_SPARKLES = [
  { x: -190, y: -140, size: 7, delay: 0.02 },
  { x: 185, y: -135, size: 6, delay: 0.04 },
  { x: -240, y: -20, size: 8, delay: 0.06 },
  { x: 245, y: -15, size: 7, delay: 0.03 },
  { x: -165, y: 120, size: 6, delay: 0.07 },
  { x: 170, y: 130, size: 8, delay: 0.05 },
  { x: -95, y: -185, size: 5, delay: 0.08 },
  { x: 95, y: -180, size: 6, delay: 0.02 },
  { x: -110, y: 180, size: 7, delay: 0.04 },
  { x: 115, y: 175, size: 6, delay: 0.06 },
  { x: -280, y: 65, size: 5, delay: 0.09 },
  { x: 275, y: 70, size: 5, delay: 0.07 },
];

function StonePillar({ side }: { side: "left" | "right" }) {
  const isRight = side === "right";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative hidden h-full w-24 shrink-0 overflow-hidden sm:block md:w-36 lg:w-48 ${
        isRight ? "border-l border-black/50" : "border-r border-black/50"
      }`}
    >
      <svg
        viewBox="0 0 180 900"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id={`stoneLit-${side}`}
            x1={isRight ? "0%" : "100%"}
            y1="25%"
            x2={isRight ? "100%" : "0%"}
            y2="75%"
          >
            <stop offset="0%" stopColor="#9C7A5B" />
            <stop offset="45%" stopColor="#6E523E" />
            <stop offset="100%" stopColor="#3B2A20" />
          </linearGradient>
          <linearGradient id={`snowCap-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Stone Pillar Base */}
        <rect x="0" y="0" width="180" height="900" fill={`url(#stoneLit-${side})`} />

        {/* Chiseled Ashlar Masonry Blocks */}
        {[0, 145, 290, 435, 580, 730].map((y, idx) => (
          <g key={y}>
            <rect
              x="6"
              y={y + 4}
              width="168"
              height="136"
              rx="6"
              fill={idx % 2 === 0 ? "rgba(255,236,210,0.06)" : "rgba(0,0,0,0.14)"}
              stroke="rgba(25,14,9,0.55)"
              strokeWidth="3"
            />
            <line
              x1="12"
              y1={y + 9}
              x2="168"
              y2={y + 9}
              stroke="rgba(254,243,199,0.16)"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Lower Stone Plinth & Thick Snow Drift */}
        <rect
          x="0"
          y="675"
          width="180"
          height="225"
          fill="#4A362B"
          stroke="#261A14"
          strokeWidth="3"
        />
        <path
          d="M0,664 Q44,642 90,656 T180,662 L180,694 Q130,702 88,690 T0,692 Z"
          fill={`url(#snowCap-${side})`}
        />
      </svg>

      {/* Wall-Mounted Brass Coach Lantern */}
      <div
        className={`absolute top-12 z-20 ${
          isRight ? "left-2 md:left-4" : "right-2 md:right-4"
        }`}
      >
        <CoachLantern side={side} />
      </div>
    </div>
  );
}

function CoachLantern({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Warm Candlelight Spill onto Stone & Door */}
      <motion.span
        animate={{ opacity: [0.78, 0.98, 0.84], scale: [0.97, 1.05, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.55)_0%,rgba(245,158,11,0.28)_40%,transparent_72%)] blur-xl"
      />

      <svg
        viewBox="0 0 110 175"
        className="relative h-36 w-24 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] md:h-44 md:w-28"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`lanternBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="38%" stopColor="#D97706" />
            <stop offset="78%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
          <radialGradient id={`candleFlame-${side}`} cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Wall Mount Backplate */}
        <rect
          x={side === "left" ? 10 : 78}
          y="18"
          width="22"
          height="58"
          rx="4"
          fill={`url(#lanternBrass-${side})`}
          stroke="#451A03"
          strokeWidth="1.5"
        />
        <path
          d={
            side === "left"
              ? "M28,36 Q48,20 55,34"
              : "M82,36 Q62,20 55,34"
          }
          fill="none"
          stroke={`url(#lanternBrass-${side})`}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Lantern Finial & Domed Roof */}
        <circle cx="55" cy="26" r="4.5" fill={`url(#lanternBrass-${side})`} />
        <path
          d="M20,56 L55,30 L90,56 Z"
          fill={`url(#lanternBrass-${side})`}
          stroke="#451A03"
          strokeWidth="1.5"
        />
        {/* Snow Dusting on Roof */}
        <path
          d="M27,50 Q55,38 83,50"
          fill="none"
          stroke="rgba(248,250,252,0.85)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect
          x="16"
          y="56"
          width="78"
          height="9"
          rx="3"
          fill={`url(#lanternBrass-${side})`}
          stroke="#451A03"
          strokeWidth="1.4"
        />

        {/* Beveled Glass Cage */}
        <polygon
          points="24,65 86,65 77,128 33,128"
          fill="rgba(254, 243, 199, 0.28)"
          stroke={`url(#lanternBrass-${side})`}
          strokeWidth="2.5"
        />
        <line x1="42" y1="65" x2="45" y2="128" stroke={`url(#lanternBrass-${side})`} strokeWidth="2.2" />
        <line x1="68" y1="65" x2="65" y2="128" stroke={`url(#lanternBrass-${side})`} strokeWidth="2.2" />

        {/* Glowing Candle & Flickering Flame */}
        <rect x="50" y="106" width="10" height="20" rx="2" fill="#FFFBEB" />
        <motion.ellipse
          cx="55"
          cy="94"
          rx="14"
          ry="18"
          fill={`url(#candleFlame-${side})`}
          animate={{ scaleY: [0.95, 1.08, 0.98], opacity: [0.85, 1, 0.9] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <path
          d="M55,81 C60,90 61,99 55,104 C49,99 50,90 55,81 Z"
          fill="#FFFBEB"
        />

        {/* Lantern Base & Bottom Finial */}
        <polygon
          points="28,128 82,128 72,142 38,142"
          fill={`url(#lanternBrass-${side})`}
          stroke="#451A03"
          strokeWidth="1.5"
        />
        <circle cx="55" cy="148" r="5" fill={`url(#lanternBrass-${side})`} />
      </svg>
    </div>
  );
}

function OrnateStrapHinge({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 210 74"
      className={`pointer-events-none h-12 w-36 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] sm:h-14 sm:w-44 md:h-16 md:w-48 ${
        side === "right" ? "-scale-x-100" : ""
      }`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`hingeBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="40%" stopColor="#D97706" />
          <stop offset="85%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
      </defs>

      {/* Hinge Barrel */}
      <rect x="0" y="10" width="14" height="54" rx="4" fill={`url(#hingeBrass-${side})`} stroke="#3B1A06" strokeWidth="1.5" />
      <line x1="2" y1="24" x2="12" y2="24" stroke="#451A03" strokeWidth="1.5" />
      <line x1="2" y1="50" x2="12" y2="50" stroke="#451A03" strokeWidth="1.5" />

      {/* Main Strap Bar */}
      <path
        d="M14,29 L160,29 L174,21 L202,37 L174,53 L160,45 L14,45 Z"
        fill={`url(#hingeBrass-${side})`}
        stroke="#3B1A06"
        strokeWidth="1.4"
      />

      {/* Upper & Lower Scroll Tendrils */}
      <path
        d="M66,29 C66,10 92,4 102,16 C108,23 96,30 89,22"
        fill="none"
        stroke={`url(#hingeBrass-${side})`}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M66,45 C66,64 92,70 102,58 C108,51 96,44 89,52"
        fill="none"
        stroke={`url(#hingeBrass-${side})`}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M126,29 C132,14 150,12 154,23"
        fill="none"
        stroke={`url(#hingeBrass-${side})`}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M126,45 C132,60 150,62 154,51"
        fill="none"
        stroke={`url(#hingeBrass-${side})`}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Rivets */}
      <circle cx="32" cy="37" r="2.6" fill="#451A03" />
      <circle cx="56" cy="37" r="2.6" fill="#451A03" />
      <circle cx="114" cy="37" r="2.6" fill="#451A03" />
      <circle cx="152" cy="37" r="2.6" fill="#451A03" />
    </svg>
  );
}

function CarvedFleurPanelSvg({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 220 300"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`woodRelief-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A5132" />
          <stop offset="50%" stopColor="#5C2B17" />
          <stop offset="100%" stopColor="#260E06" />
        </linearGradient>
      </defs>

      {/* Recessed Carved Wood Panel Frame */}
      <rect
        x="10"
        y="10"
        width="200"
        height="280"
        rx="8"
        fill="#2C1209"
        stroke="#6B341E"
        strokeWidth="4"
      />
      <rect
        x="20"
        y="20"
        width="180"
        height="260"
        rx="5"
        fill="#39180C"
        stroke="#7C3F25"
        strokeWidth="2"
      />

      {/* Central Symmetrical Fleur-de-Lis & Acanthus Scrollwork Relief */}
      <g
        fill={`url(#woodRelief-${side})`}
        stroke="#1C0903"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        {/* Top Crown Finial */}
        <path d="M110,38 C98,60 95,86 110,104 C125,86 122,60 110,38 Z" />
        {/* Upper Side Acanthus Scrolls */}
        <path d="M106,96 C78,76 48,88 54,116 C60,138 86,126 78,108 C73,100 88,98 102,108 Z" />
        <path d="M114,96 C142,76 172,88 166,116 C160,138 134,126 142,108 C147,100 132,98 118,108 Z" />

        {/* Middle Fleur-de-Lis Medallion */}
        <path d="M110,114 C94,138 92,168 110,192 C128,168 126,138 110,114 Z" />
        <path d="M106,158 C78,136 52,152 62,178 C70,196 92,182 86,166 C82,158 94,160 104,170 Z" />
        <path d="M114,158 C142,136 168,152 158,178 C150,196 128,182 134,166 C138,158 126,160 116,170 Z" />

        {/* Lower Flourish Scrolls */}
        <path d="M104,200 C74,196 52,218 64,242 C74,258 98,242 88,224 C84,218 96,214 106,218 Z" />
        <path d="M116,200 C146,196 168,218 156,242 C146,258 122,242 132,224 C136,218 124,214 114,218 Z" />
        <path d="M110,204 C98,224 98,248 110,262 C122,248 122,224 110,204 Z" />

        {/* Corner Carved Leaves */}
        <path d="M32,262 C36,242 52,238 62,256 Z" />
        <path d="M188,262 C184,242 168,238 158,256 Z" />
      </g>

      {/* Snow Drift Resting on Bottom Panel Sill */}
      <path
        d="M14,272 Q42,258 76,270 Q94,276 106,278 L14,282 Z"
        fill="#F1F5F9"
        opacity="0.9"
      />
    </svg>
  );
}

function BrassLockPlateAndHandle({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <>
      {/* Tall Vertical Brass Escutcheon Lock Plate + Knob + Keyhole */}
      <div
        className={`pointer-events-none absolute top-[48%] z-20 -translate-y-1/2 ${
          isLeft ? "right-2 sm:right-4" : "left-2 sm:left-4"
        }`}
      >
        <svg viewBox="0 0 46 150" className="h-28 w-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)] sm:h-36 sm:w-11" aria-hidden="true">
          <defs>
            <linearGradient id={`lockBrass-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <radialGradient id={`knobBrass-${side}`} cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <path
            d="M23,4 L36,18 L36,132 L23,146 L10,132 L10,18 Z"
            fill={`url(#lockBrass-${side})`}
            stroke="#451A03"
            strokeWidth="1.5"
          />
          <circle cx="23" cy="18" r="1.8" fill="#451A03" />
          <circle cx="23" cy="132" r="1.8" fill="#451A03" />
          {/* Round Brass Knob */}
          <circle cx="23" cy="54" r="11" fill={`url(#knobBrass-${side})`} stroke="#451A03" strokeWidth="1.4" />
          {/* Keyhole */}
          <circle cx="23" cy="88" r="4" fill="#1C0A04" />
          <polygon points="21,90 25,90 26,104 20,104" fill="#1C0A04" />
        </svg>
      </div>

      {/* Horizontal Brass Pull Handle */}
      <div
        className={`pointer-events-none absolute top-[62%] z-20 ${
          isLeft ? "right-14 sm:right-20" : "left-14 sm:left-20"
        }`}
      >
        <svg viewBox="0 0 130 38" className="h-7 w-24 drop-shadow-[0_5px_8px_rgba(0,0,0,0.65)] sm:h-9 sm:w-32" aria-hidden="true">
          <defs>
            <linearGradient id={`pullBrass-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="19" r="11" fill={`url(#pullBrass-${side})`} stroke="#451A03" strokeWidth="1.4" />
          <circle cx="112" cy="19" r="11" fill={`url(#pullBrass-${side})`} stroke="#451A03" strokeWidth="1.4" />
          <rect x="20" y="13" width="90" height="12" rx="6" fill={`url(#pullBrass-${side})`} stroke="#451A03" strokeWidth="1.2" />
          {/* Snow dusting on pull handle */}
          <path d="M38,14 Q65,10 92,14" fill="none" stroke="rgba(248,250,252,0.8)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
}

function HangingColorPapersAndLights() {
  const pennants = [
    { x: 38, y: 38, color: "#DC2626", fold: "#991B1B", rot: 4 },
    { x: 102, y: 50, color: "#F59E0B", fold: "#B45309", rot: 2 },
    { x: 168, y: 58, color: "#15803D", fold: "#064E3B", rot: 1 },
    { x: 236, y: 60, color: "#FAF7F2", fold: "#CBD5E1", rot: 0 },
    { x: 304, y: 58, color: "#7E22CE", fold: "#4C1D95", rot: -1 },
    { x: 372, y: 50, color: "#DC2626", fold: "#991B1B", rot: -2 },
    { x: 438, y: 38, color: "#F59E0B", fold: "#B45309", rot: -4 },

    { x: 562, y: 38, color: "#15803D", fold: "#064E3B", rot: 4 },
    { x: 628, y: 50, color: "#DC2626", fold: "#991B1B", rot: 2 },
    { x: 696, y: 58, color: "#F59E0B", fold: "#B45309", rot: 1 },
    { x: 764, y: 60, color: "#FAF7F2", fold: "#CBD5E1", rot: 0 },
    { x: 832, y: 58, color: "#7E22CE", fold: "#4C1D95", rot: -1 },
    { x: 898, y: 50, color: "#15803D", fold: "#064E3B", rot: -2 },
    { x: 962, y: 38, color: "#DC2626", fold: "#991B1B", rot: -4 },
  ];

  const bulbs = [
    { x: 55, y: 18, color: "#FDE047", glow: "rgba(253,224,71,0.85)", delay: "0s", dur: "2.3s" },
    { x: 120, y: 26, color: "#F87171", glow: "rgba(248,113,113,0.8)", delay: "-0.7s", dur: "2.8s" },
    { x: 190, y: 29, color: "#34D399", glow: "rgba(52,211,153,0.75)", delay: "-1.3s", dur: "2.5s" },
    { x: 260, y: 25, color: "#FBBF24", glow: "rgba(251,191,36,0.85)", delay: "-0.4s", dur: "3.0s" },
    { x: 330, y: 18, color: "#FDE047", glow: "rgba(253,224,71,0.85)", delay: "-1.8s", dur: "2.4s" },
    { x: 400, y: 15, color: "#F87171", glow: "rgba(248,113,113,0.8)", delay: "-0.9s", dur: "2.7s" },
    { x: 600, y: 15, color: "#34D399", glow: "rgba(52,211,153,0.75)", delay: "-1.5s", dur: "2.6s" },
    { x: 670, y: 18, color: "#FDE047", glow: "rgba(253,224,71,0.85)", delay: "-0.5s", dur: "2.9s" },
    { x: 740, y: 25, color: "#F87171", glow: "rgba(248,113,113,0.8)", delay: "-1.1s", dur: "2.4s" },
    { x: 810, y: 29, color: "#FBBF24", glow: "rgba(251,191,36,0.85)", delay: "-1.9s", dur: "3.1s" },
    { x: 880, y: 26, color: "#34D399", glow: "rgba(52,211,153,0.75)", delay: "-0.8s", dur: "2.5s" },
    { x: 945, y: 18, color: "#FDE047", glow: "rgba(253,224,71,0.85)", delay: "-1.4s", dur: "2.7s" },
  ];

  const hangingDrops = [
    { x: 82, len: 52, color: "#DC2626", accent: "#FDE68A" },
    { x: 146, len: 74, color: "#F59E0B", accent: "#FAF7F2" },
    { x: 854, len: 74, color: "#15803D", accent: "#FDE68A" },
    { x: 918, len: 52, color: "#DC2626", accent: "#FAF7F2" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-0 left-0 z-25 overflow-visible"
    >
      <svg
        viewBox="0 0 1000 130"
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-28"
      >
        {/* Evergreen Pine Garland Swags along Top Lintel */}
        <path
          d="M0,10 Q245,42 500,12 Q755,42 1000,10"
          fill="none"
          stroke="#052E16"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M0,10 Q245,42 500,12 Q755,42 1000,10"
          fill="none"
          stroke="#15803D"
          strokeWidth="10"
          strokeDasharray="10 6"
          strokeLinecap="round"
        />

        {/* Twine Strings for Hanging Color Paper Bunting */}
        <path
          d="M12,24 Q245,76 476,24"
          fill="none"
          stroke="#D97706"
          strokeWidth="1.6"
        />
        <path
          d="M524,24 Q755,76 988,24"
          fill="none"
          stroke="#D97706"
          strokeWidth="1.6"
        />

        {/* Colorful Hanging Paper Pennant Flags */}
        {pennants.map((p, idx) => (
          <g
            key={idx}
            transform={`translate(${p.x}, ${p.y}) rotate(${p.rot})`}
          >
            {/* Paper triangle left & shaded fold right */}
            <polygon
              points="-18,0 0,0 0,34"
              fill={p.color}
              stroke="rgba(0,0,0,0.28)"
              strokeWidth="0.8"
            />
            <polygon
              points="0,0 18,0 0,34"
              fill={p.fold}
              stroke="rgba(0,0,0,0.28)"
              strokeWidth="0.8"
            />
            {/* Gold foil trim dot */}
            <circle cx="0" cy="12" r="2.2" fill="#FDE68A" opacity="0.85" />
          </g>
        ))}

        {/* Hanging Paper Star Streamers on Outer Sides */}
        {hangingDrops.map((drop, idx) => (
          <g key={idx} transform={`translate(${drop.x}, 18)`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2={drop.len}
              stroke="rgba(253,230,138,0.75)"
              strokeWidth="1.3"
            />
            {/* Hanging diamond/folded color paper lantern ornament */}
            <polygon
              points={`0,${drop.len} -11,${drop.len + 14} 0,${drop.len + 28} 11,${drop.len + 14}`}
              fill={drop.color}
              stroke={drop.accent}
              strokeWidth="1.4"
            />
            <line
              x1="0"
              y1={drop.len}
              x2="0"
              y2={drop.len + 28}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Warm Twinkling Fairy Light Bulbs woven through Garland */}
        {bulbs.map((bulb, idx) => {
          const style = {
            "--bulb-glow": bulb.glow,
            animationDelay: bulb.delay,
            animationDuration: bulb.dur,
          } as CSSProperties;
          return (
            <g key={idx} transform={`translate(${bulb.x}, ${bulb.y})`}>
              <circle
                cx="0"
                cy="3"
                r="9"
                fill={bulb.glow}
                className="fairy-bulb-halo"
                style={style}
              />
              <ellipse
                cx="0"
                cy="2"
                rx="3.8"
                ry="5.2"
                fill={bulb.color}
                className="fairy-bulb"
                style={style}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function BrassDoorWreathKnocker({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`pointer-events-none absolute top-[57%] z-20 flex flex-col items-center ${
        side === "left" ? "right-4 sm:right-7" : "left-4 sm:left-7"
      }`}
    >
      {/* Crimson ribbon + hanging twin golden door bells below doorknob */}
      <div className="h-4 w-1.5 rounded-full bg-gradient-to-b from-[#B91C1C] to-[#7F1D1D] shadow-sm" />
      <GoldenBellsSvg className="-mt-1 h-9 w-10 sm:h-11 sm:w-12" />
    </div>
  );
}

function WaxSealBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5 shrink-0" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="10" fill="#B91C1C" stroke="#FEF3C7" strokeWidth="1" />
      <g stroke="#FEF3C7" strokeWidth="1.6" strokeLinecap="round">
        <line x1="16" y1="10" x2="16" y2="22" />
        <line x1="10.8" y1="13" x2="21.2" y2="19" />
        <line x1="21.2" y1="13" x2="10.8" y2="19" />
      </g>
    </svg>
  );
}

export function WorkshopIntroOverlay({
  isOpen,
  soundEnabled,
  onToggleSound,
  onBeginOpen,
  onFinishOpen,
  onSkip,
}: WorkshopIntroOverlayProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleEnterClick = useCallback(() => {
    if (isOpening) return;
    setIsOpening(true);
    onBeginOpen();
    setTimeout(() => {
      onFinishOpen();
      setIsOpening(false);
    }, prefersReducedMotion ? 320 : 1220);
  }, [isOpening, onBeginOpen, onFinishOpen, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen || isOpening) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleEnterClick();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isOpening, handleEnterClick, onSkip]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Santa's Workshop Landing Doors"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-50 overflow-hidden bg-[#071713]"
          style={{ perspective: "1400px" }}
        >
          {/* Top-Left Sound ON / OFF Pill */}
          {!isOpening && (
            <button
              type="button"
              onClick={onToggleSound}
              className="fixed top-3 left-3 z-50 inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-amber-200/35 bg-[#071713]/88 px-3.5 py-2 text-xs font-semibold text-amber-100 shadow-md transition hover:border-amber-300/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:top-4 sm:left-4"
            >
              <span>{soundEnabled ? "🔊 Sound ON" : "🔇 Sound OFF"}</span>
            </button>
          )}

          {/* Top-Right Skip Button */}
          {!isOpening && (
            <button
              type="button"
              onClick={onSkip}
              className="fixed top-3 right-3 z-50 inline-flex min-h-[44px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-amber-200/35 bg-[#071713]/88 px-3.5 py-2 text-xs font-semibold text-amber-100 shadow-md transition hover:border-amber-300/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:top-4 sm:right-4"
            >
              <span>Skip ⏩</span>
            </button>
          )}

          {/* Warm Golden Hearth Light Bloom when Doors Swing Open */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                initial={{ opacity: 0, scale: 0.45 }}
                animate={{ opacity: [0, 0.94, 0], scale: [0.45, 1.35, 1.65] }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_center,rgba(254,240,138,0.92)_0%,rgba(245,158,11,0.52)_34%,rgba(185,28,28,0.18)_62%,transparent_84%)]"
              />
            )}
          </AnimatePresence>

          {/* Center Seam Sparkle Burst on Enter */}
          {isOpening && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center"
            >
              {SEAM_SPARKLES.map((sp, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                  animate={{
                    x: sp.x,
                    y: sp.y,
                    opacity: [1, 1, 0],
                    scale: [0.4, 1.35, 0],
                  }}
                  transition={{
                    duration: 0.95,
                    delay: sp.delay,
                    ease: "easeOut",
                  }}
                  style={{ width: sp.size, height: sp.size }}
                  className="absolute rounded-full bg-amber-200 shadow-[0_0_12px_3px_rgba(252,211,77,0.85)]"
                />
              ))}
            </div>
          )}

          {/* 3D Architectural Doorway Stage (still until opened) */}
          <div
            style={{ transformStyle: "preserve-3d" }}
            className="relative flex h-full w-full items-stretch bg-[#160A05]"
          >
            {/* Left Snow-Capped Stone Pillar + Coach Lantern */}
            <StonePillar side="left" />

            {/* Double Doors Frame with Real Carved Mahogany Architrave & Molding (tappable to enter) */}
            <div
              role="button"
              tabIndex={isOpening ? -1 : 0}
              aria-label="Tap workshop doors to enter Santa's Workshop"
              onClick={handleEnterClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleEnterClick();
                }
              }}
              className={`relative flex flex-1 touch-manipulation items-stretch border-x-[10px] border-t-[10px] border-b-[6px] border-[#2C140A] shadow-[inset_0_0_50px_rgba(0,0,0,0.82)] focus:outline-none sm:border-x-[16px] sm:border-t-[14px] ${
                isOpening ? "cursor-default" : "cursor-pointer"
              }`}
              style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
            >
              {/* Warm Ambient Doorway Light Wash from Top Garland Lights */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-amber-400/14 via-amber-500/5 to-transparent"
              />

              {/* Festive Garland, Fairy Lightings & Hanging Color Papers */}
              {!isOpening && <HangingColorPapersAndLights />}

              {/* Center Seam Astragal Molding & Real Door Gap */}
              {!isOpening && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-3 -translate-x-1/2 bg-gradient-to-r from-[#1A0904] via-[#4A2112] to-[#120602] shadow-[0_0_12px_rgba(0,0,0,0.75)]"
                />
              )}

              {/* LEFT CARVED MAHOGANY DOOR */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isOpening ? -95 : 0 }}
                transition={{ duration: prefersReducedMotion ? 0.25 : 1.2, ease: "easeInOut" }}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  background:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.024) 0px, rgba(255,255,255,0.024) 2px, transparent 2px, transparent 26px), linear-gradient(155deg, #6B321C 0%, #481E10 52%, #291008 100%)",
                }}
                className="relative h-full w-1/2 border-r-2 border-[#160804] shadow-[inset_-12px_0_26px_rgba(0,0,0,0.58),inset_3px_3px_0_rgba(253,230,138,0.08)] will-change-transform"
              >
                {/* Upper Ornate Carved Panel */}
                <div className="pointer-events-none absolute inset-x-4 top-8 bottom-[39%] sm:inset-x-8 sm:top-10">
                  <CarvedFleurPanelSvg side="left" />
                </div>

                {/* Lower Recessed Molded Panel + Snow Sill */}
                <div className="pointer-events-none absolute inset-x-6 top-[69%] bottom-7 rounded-lg border-4 border-[#6B341E] bg-[#36160B] shadow-[inset_0_4px_14px_rgba(0,0,0,0.65),0_2px_0_rgba(255,255,255,0.06)] sm:inset-x-10">
                  <div className="absolute inset-2 rounded border border-[#7C3F25]/50" />
                  <div className="absolute inset-x-0 bottom-0 h-3 rounded-b bg-gradient-to-t from-slate-100/85 to-transparent" />
                </div>

                {/* Bottom Brass Kick Plate */}
                <div className="pointer-events-none absolute inset-x-3 bottom-0 h-4 bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 shadow-inner" />

                {/* Top & Bottom Ornate Brass Strap Hinges */}
                <div className="pointer-events-none absolute top-12 left-0 z-20 sm:top-16">
                  <OrnateStrapHinge side="left" />
                </div>
                <div className="pointer-events-none absolute bottom-12 left-0 z-20 sm:bottom-16">
                  <OrnateStrapHinge side="left" />
                </div>

                {/* Hanging Bells & Peppermint Charm near Lock */}
                <BrassDoorWreathKnocker side="left" />
                <div className="pointer-events-none absolute top-3 left-14 z-20 hidden sm:block">
                  <GoldenBellsSvg className="h-10 w-11" />
                </div>

                <BrassLockPlateAndHandle side="left" />
              </motion.div>

              {/* RIGHT CARVED MAHOGANY DOOR */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isOpening ? 95 : 0 }}
                transition={{ duration: prefersReducedMotion ? 0.25 : 1.2, ease: "easeInOut" }}
                style={{
                  transformOrigin: "right center",
                  transformStyle: "preserve-3d",
                  background:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.024) 0px, rgba(255,255,255,0.024) 2px, transparent 2px, transparent 26px), linear-gradient(205deg, #6B321C 0%, #481E10 52%, #291008 100%)",
                }}
                className="relative h-full w-1/2 border-l-2 border-[#160804] shadow-[inset_12px_0_26px_rgba(0,0,0,0.58),inset_-3px_3px_0_rgba(253,230,138,0.08)] will-change-transform"
              >
                {/* Upper Ornate Carved Panel */}
                <div className="pointer-events-none absolute inset-x-4 top-8 bottom-[39%] sm:inset-x-8 sm:top-10">
                  <CarvedFleurPanelSvg side="right" />
                </div>

                {/* Lower Recessed Molded Panel + Snow Sill */}
                <div className="pointer-events-none absolute inset-x-6 top-[69%] bottom-7 rounded-lg border-4 border-[#6B341E] bg-[#36160B] shadow-[inset_0_4px_14px_rgba(0,0,0,0.65),0_2px_0_rgba(255,255,255,0.06)] sm:inset-x-10">
                  <div className="absolute inset-2 rounded border border-[#7C3F25]/50" />
                  <div className="absolute inset-x-0 bottom-0 h-3 rounded-b bg-gradient-to-t from-slate-100/85 to-transparent" />
                </div>

                {/* Bottom Brass Kick Plate */}
                <div className="pointer-events-none absolute inset-x-3 bottom-0 h-4 bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 shadow-inner" />

                {/* Top & Bottom Ornate Brass Strap Hinges */}
                <div className="pointer-events-none absolute top-12 right-0 z-20 sm:top-16">
                  <OrnateStrapHinge side="right" />
                </div>
                <div className="pointer-events-none absolute right-0 bottom-12 z-20 sm:bottom-16">
                  <OrnateStrapHinge side="right" />
                </div>

                {/* Hanging Bells near Lock & Top Corner */}
                <BrassDoorWreathKnocker side="right" />
                <div className="pointer-events-none absolute top-3 right-14 z-20 hidden sm:block">
                  <GoldenBellsSvg className="h-10 w-11" />
                </div>

                <BrassLockPlateAndHandle side="right" />
              </motion.div>

              {/* Editorial Title Crest (top-center) & Enter CTA (lower-center) keeping carved doors clearly visible */}
              <motion.div
                animate={
                  isOpening
                    ? { opacity: 0, scale: 1.08 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.38, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between px-3 pt-16 pb-7 text-center will-change-transform sm:px-4 sm:py-10"
              >
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="relative w-full max-w-[300px] rounded-2xl border border-amber-300/35 bg-[#071713]/88 px-4 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.55)] sm:max-w-lg sm:px-6 sm:py-3.5"
                >
                  <PeppermintStickSvg className="absolute -top-2.5 -left-2.5 h-6 w-5 -rotate-20 sm:-top-3 sm:-left-3 sm:h-8 sm:w-7" />
                  <GoldenBellsSvg className="absolute -top-3 -right-3 h-7 w-7 rotate-12 sm:-top-3.5 sm:-right-3.5 sm:h-8 sm:w-8" />
                  <span className="block font-display text-[9px] font-bold tracking-[0.22em] text-amber-300 uppercase sm:text-[11px] sm:tracking-[0.28em]">
                    North Pole Workshop
                  </span>
                  <h1 className="text-gold-emboss mt-1 font-display text-lg font-bold tracking-wide text-[#FAF7F2] sm:mt-1.5 sm:text-3xl">
                    Santa&apos;s Workshop Gift Finder
                  </h1>
                  <p className="mt-1 font-serif text-xs italic text-amber-100/90 sm:mt-1.5 sm:text-base">
                    Handpicked holiday gifts, debated by the elves.
                  </p>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
                  className="pointer-events-auto mb-5 sm:mb-8"
                >
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnterClick();
                    }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [1, 1.03, 1] }
                    }
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="inline-flex min-h-[48px] cursor-pointer touch-manipulation items-center gap-2 rounded-full border-2 border-amber-300/90 bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#991B1B] px-5 py-3 font-display text-xs font-bold tracking-wider text-[#FAF7F2] shadow-[0_12px_32px_rgba(185,28,28,0.58)] will-change-transform transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <WaxSealBadgeIcon />
                    <span>✨ Enter Santa&apos;s Workshop</span>
                  </motion.button>
                  <span className="mt-2 block font-sans text-[11px] font-medium tracking-wide text-amber-200/85 drop-shadow sm:hidden">
                    Tap the doors or button to enter
                  </span>
                </motion.div>
              </motion.div>

              {/* Snowy Stone Doorstep & Embroidered North Pole Welcome Mat */}
              {!isOpening && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center"
                >
                  {/* Embroidered Crimson & Gold Welcome Mat */}
                  <div className="mb-[-4px] flex items-center justify-center rounded-t-md border-2 border-[#D97706]/80 bg-gradient-to-b from-[#7F1D1D] to-[#450A0A] px-8 py-1 shadow-[0_4px_12px_rgba(0,0,0,0.75)]">
                    <span className="font-display text-[10px] font-bold tracking-[0.3em] text-amber-200 uppercase">
                      ★ North Pole ★
                    </span>
                  </div>
                  {/* Frosted Stone Threshold Stoop */}
                  <div className="h-3.5 w-full border-t-2 border-slate-200/80 bg-gradient-to-b from-[#E2E8F0] via-[#94A3B8] to-[#475569] shadow-[0_-4px_16px_rgba(0,0,0,0.5)]" />
                </div>
              )}
            </div>

            {/* Right Snow-Capped Stone Pillar + Coach Lantern */}
            <StonePillar side="right" />
          </div>

          {/* Falling Silver Snowflakes across the Doorway */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          >
            {INTRO_SNOW_FLAKES.map((flake, idx) => {
              const style = {
                left: flake.left,
                width: flake.size,
                height: flake.size,
                opacity: 0.85,
                animationDuration: flake.dur,
                animationDelay: flake.delay,
                "--snow-drift": flake.drift,
              } as CSSProperties;
              return (
                <span key={idx} className="snowflake" style={style}>
                  <CrystalSnowflake variant={idx} />
                </span>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
