"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  GoldenBellsSvg,
  PeppermintStickSvg,
} from "@/components/ChristmasOrnaments";
import { playElfPop } from "@/lib/soundEffects";

interface StarSpec {
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
}

interface DroppedGift {
  id: number;
  xPercent: number;
  startY: number;
  landBottomPx: number;
  landY?: number;
  colorIndex: number;
  tilt: number;
}

const STARS: StarSpec[] = [
  { left: "4%", top: "15%", size: "2.5px", delay: "0s", duration: "3.2s" },
  { left: "11%", top: "24%", size: "2px", delay: "-1.1s", duration: "4.1s" },
  { left: "18%", top: "14%", size: "3px", delay: "-2.3s", duration: "3.7s" },
  { left: "25%", top: "21%", size: "2px", delay: "-0.7s", duration: "4.4s" },
  { left: "33%", top: "16%", size: "2.5px", delay: "-1.9s", duration: "3.5s" },
  { left: "42%", top: "23%", size: "2px", delay: "-0.4s", duration: "4.2s" },
  { left: "50%", top: "14%", size: "3px", delay: "-2.8s", duration: "3.4s" },
  { left: "58%", top: "26%", size: "2px", delay: "-1.5s", duration: "4.5s" },
  { left: "66%", top: "17%", size: "2.5px", delay: "-0.8s", duration: "3.8s" },
  { left: "74%", top: "14%", size: "3px", delay: "-2.1s", duration: "3.3s" },
  { left: "82%", top: "22%", size: "2px", delay: "-1.4s", duration: "4.0s" },
  { left: "90%", top: "16%", size: "2.5px", delay: "-0.6s", duration: "3.6s" },
  { left: "95%", top: "29%", size: "2px", delay: "-2.6s", duration: "4.3s" },
  { left: "7%", top: "35%", size: "2px", delay: "-1.7s", duration: "3.9s" },
  { left: "87%", top: "36%", size: "2.5px", delay: "-0.9s", duration: "4.1s" },
];

const GIFT_PALETTES = [
  { box: "#B91C1C", side: "#7F1D1D", ribbon: "#FBBF24" },
  { box: "#047857", side: "#064E3B", ribbon: "#FDE68A" },
  { box: "#7E22CE", side: "#4C1D95", ribbon: "#F59E0B" },
  { box: "#D97706", side: "#92400E", ribbon: "#FAF7F2" },
];

function MiniWrappedGift({
  paletteIndex,
  size = 34,
}: {
  paletteIndex: number;
  size?: number;
}) {
  const palette = GIFT_PALETTES[paletteIndex % GIFT_PALETTES.length];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className="drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      {/* Bow */}
      <path
        d="M20 11 C15 4, 9 6, 12 11 C14 13, 18 12, 20 11 Z"
        fill={palette.ribbon}
      />
      <path
        d="M20 11 C25 4, 31 6, 28 11 C26 13, 22 12, 20 11 Z"
        fill={palette.ribbon}
      />
      {/* Box */}
      <rect x="6" y="13" width="28" height="22" rx="3" fill={palette.box} />
      <rect x="5" y="11" width="30" height="6" rx="2" fill={palette.side} />
      {/* Ribbons */}
      <rect x="17.5" y="11" width="5" height="24" fill={palette.ribbon} />
      <rect x="6" y="22" width="28" height="4" fill={palette.ribbon} />
    </svg>
  );
}

function DecoratedChristmasTree({
  className = "",
  scale = 1,
}: {
  className?: string;
  scale?: number;
}) {
  return (
    <svg
      viewBox="0 0 260 360"
      style={{ transform: `scale(${scale})` }}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="treeStarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pineLayer" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>

      {/* Trunk */}
      <rect x="114" y="295" width="32" height="48" rx="4" fill="#5C341E" />

      {/* Layered Pine Boughs */}
      <polygon points="130,138 26,304 234,304" fill="#064E3B" />
      <polygon points="130,138 38,296 222,296" fill="url(#pineLayer)" />
      <polygon points="130,92 48,238 212,238" fill="#065F46" />
      <polygon points="130,92 58,230 202,230" fill="url(#pineLayer)" />
      <polygon points="130,44 74,168 186,168" fill="#15803D" />

      {/* Subtle Snow Frosting on Bough Tips */}
      <path
        d="M74,168 Q94,158 112,167 Q130,158 148,167 Q166,158 186,168"
        fill="none"
        stroke="rgba(248, 250, 252, 0.55)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M52,234 Q82,223 110,233 Q145,222 178,234 Q196,227 208,234"
        fill="none"
        stroke="rgba(248, 250, 252, 0.5)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M32,300 Q72,289 112,300 Q152,288 192,300 Q216,292 228,300"
        fill="none"
        stroke="rgba(248, 250, 252, 0.55)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Golden Tinsel Garland */}
      <path
        d="M84,142 Q130,174 176,138"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="3.5"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      <path
        d="M64,205 Q130,245 196,202"
        fill="none"
        stroke="#FCD34D"
        strokeWidth="4"
        strokeDasharray="7 4"
        strokeLinecap="round"
      />
      <path
        d="M44,270 Q130,312 216,268"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="4.5"
        strokeDasharray="7 5"
        strokeLinecap="round"
      />

      {/* Star Topper Glow + Star */}
      <circle cx="130" cy="34" r="30" fill="url(#treeStarGlow)" />
      <polygon
        points="130,12 136,26 151,26 139,35 144,49 130,40 116,49 121,35 109,26 124,26"
        fill="#FDE047"
        stroke="#D97706"
        strokeWidth="1.5"
      />

      {/* Glossy Ornaments */}
      <circle cx="114" cy="116" r="7" fill="#DC2626" />
      <circle cx="148" cy="132" r="6.5" fill="#FBBF24" />
      <circle cx="96" cy="186" r="7.5" fill="#FBBF24" />
      <circle cx="134" cy="176" r="8" fill="#EF4444" />
      <circle cx="166" cy="196" r="7" fill="#FAF7F2" />
      <circle cx="74" cy="252" r="8" fill="#DC2626" />
      <circle cx="116" cy="264" r="7.5" fill="#34D399" />
      <circle cx="154" cy="248" r="8" fill="#FBBF24" />
      <circle cx="188" cy="262" r="7.5" fill="#EF4444" />

      {/* Twinkling Fairy Light Dots on Tree */}
      <circle cx="130" cy="86" r="3.5" fill="#FEF08A" className="tree-light" />
      <circle cx="102" cy="148" r="3.5" fill="#FCA5A5" className="tree-light-alt" />
      <circle cx="158" cy="156" r="3.5" fill="#FEF08A" className="tree-light" />
      <circle cx="84" cy="212" r="4" fill="#6EE7B7" className="tree-light-alt" />
      <circle cx="128" cy="216" r="4" fill="#FEF08A" className="tree-light" />
      <circle cx="176" cy="222" r="4" fill="#FCA5A5" className="tree-light-alt" />
      <circle cx="62" cy="282" r="4" fill="#FEF08A" className="tree-light" />
      <circle cx="140" cy="286" r="4" fill="#FCA5A5" className="tree-light-alt" />
      <circle cx="204" cy="284" r="4" fill="#FEF08A" className="tree-light" />

      {/* Red-and-White Striped Peppermint Candy Canes hanging on boughs */}
      <g transform="translate(132, 112) rotate(12)">
        <path
          d="M0,18 L0,6 C0,1 8,1 8,6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M0,18 L0,6 C0,1 8,1 8,6"
          fill="none"
          stroke="#DC2626"
          strokeWidth="4.2"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(76, 224) rotate(-14)">
        <path
          d="M0,20 L0,6 C0,1 9,1 9,6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M0,20 L0,6 C0,1 9,1 9,6"
          fill="none"
          stroke="#DC2626"
          strokeWidth="4.5"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(172, 232) rotate(16)">
        <path
          d="M0,20 L0,6 C0,1 9,1 9,6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M0,20 L0,6 C0,1 9,1 9,6"
          fill="none"
          stroke="#DC2626"
          strokeWidth="4.5"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
      </g>

      {/* Golden Tree Bells */}
      <g transform="translate(110, 198)">
        <path d="M0,0 C-4,0 -6,6 -7,10 L7,10 C6,6 4,0 0,0 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
        <circle cx="0" cy="11" r="1.8" fill="#B45309" />
      </g>
      <g transform="translate(154, 140)">
        <path d="M0,0 C-3.5,0 -5.5,5 -6.5,9 L6.5,9 C5.5,5 3.5,0 0,0 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="1" />
        <circle cx="0" cy="10" r="1.6" fill="#B45309" />
      </g>

      {/* Base Gifts under the Tree */}
      <g transform="translate(56, 310)">
        <rect x="0" y="6" width="32" height="24" rx="3" fill="#B91C1C" />
        <rect x="13" y="6" width="6" height="24" fill="#FBBF24" />
        <rect x="0" y="15" width="32" height="5" fill="#FBBF24" />
      </g>
      <g transform="translate(170, 306)">
        <rect x="0" y="6" width="34" height="26" rx="3" fill="#047857" />
        <rect x="14" y="6" width="6" height="26" fill="#FDE68A" />
        <rect x="0" y="16" width="34" height="5" fill="#FDE68A" />
      </g>
      <g transform="translate(94, 318)">
        <rect x="0" y="4" width="28" height="20" rx="3" fill="#D97706" />
        <rect x="11" y="4" width="5" height="20" fill="#FAF7F2" />
      </g>
    </svg>
  );
}

function RealisticSantaSleighSvg() {
  return (
    <svg
      viewBox="0 0 420 132"
      className="h-28 w-[340px] drop-shadow-[0_8px_20px_rgba(251,191,36,0.28)] sm:h-32 sm:w-[410px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sleighBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
        <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Golden Starlight Trailing Ribbons behind sleigh */}
      <path
        d="M2,90 Q36,78 66,90"
        fill="none"
        stroke="rgba(253, 224, 71, 0.55)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M8,104 Q44,96 72,102"
        fill="none"
        stroke="rgba(251, 191, 36, 0.35)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Golden Reins connecting Santa to 3 Reindeer */}
      <path
        d="M142,72 Q210,82 374,56"
        fill="none"
        stroke="rgba(253, 230, 138, 0.72)"
        strokeWidth="1.5"
      />
      <path
        d="M142,75 Q225,88 312,62"
        fill="none"
        stroke="rgba(253, 230, 138, 0.55)"
        strokeWidth="1.2"
      />

      {/* Toy Sack overflowing in back of sleigh */}
      <ellipse cx="86" cy="70" rx="22" ry="18" fill="#78350F" stroke="#451A03" strokeWidth="1.5" />
      <rect x="74" y="50" width="12" height="12" rx="2" fill="#047857" transform="rotate(-12 74 50)" />
      <rect x="86" y="48" width="12" height="12" rx="2" fill="#7E22CE" transform="rotate(14 86 48)" />
      <rect x="80" y="52" width="10" height="10" rx="2" fill="#F59E0B" />

      {/* Santa sitting in Sleigh */}
      <g transform="translate(94, 34)">
        {/* Coat torso */}
        <path d="M8,46 C8,26 38,26 38,46 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
        {/* Fluffy white collar & cuffs */}
        <path d="M12,29 Q23,35 34,29" fill="none" stroke="#FAF7F2" strokeWidth="4" strokeLinecap="round" />
        {/* Waving arm */}
        <path d="M32,33 Q44,24 46,16" fill="none" stroke="#B91C1C" strokeWidth="6" strokeLinecap="round" />
        <circle cx="46" cy="16" r="4" fill="#FAF7F2" />
        {/* Beard & Head */}
        <path d="M14,20 C13,34 33,34 32,20 Z" fill="#FAF7F2" />
        <circle cx="23" cy="17" r="8.5" fill="#FDE2C8" />
        <circle cx="26" cy="18" r="2" fill="#F87171" />
        {/* Hat */}
        <path d="M14,13 C16,2 30,2 34,11 L30,15 Z" fill="#B91C1C" />
        <rect x="14" y="11" width="18" height="4.5" rx="2" fill="#FAF7F2" />
        <circle cx="35" cy="11" r="3" fill="#FAF7F2" />
      </g>

      {/* Ornate Sleigh Body & Brass Runners */}
      <path
        d="M52,108 L152,108 C164,108 172,98 166,89 M44,114 L158,114 C172,114 180,102 174,92"
        fill="none"
        stroke="url(#goldTrim)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line x1="78" y1="98" x2="74" y2="108" stroke="#FBBF24" strokeWidth="2.5" />
      <line x1="136" y1="98" x2="140" y2="108" stroke="#FBBF24" strokeWidth="2.5" />
      <path
        d="M58,66 C66,66 72,78 86,78 L138,78 L156,64 C162,64 166,70 162,78 L150,99 L66,99 Z"
        fill="url(#sleighBody)"
        stroke="url(#goldTrim)"
        strokeWidth="2.2"
      />
      {/* Glowing Lantern on Front of Sleigh */}
      <circle cx="160" cy="72" r="6" fill="rgba(253, 224, 71, 0.4)" />
      <circle cx="160" cy="72" r="2.8" fill="#FEF08A" />

      {/* 3 Detailed Galloping Reindeer */}
      {[
        { x: 208, y: 46, isRudolph: false },
        { x: 274, y: 40, isRudolph: false },
        { x: 342, y: 34, isRudolph: true },
      ].map((deer, idx) => (
        <g key={idx} transform={`translate(${deer.x}, ${deer.y})`}>
          {/* Back legs */}
          <path
            d="M12,32 L4,46 L8,48 L17,34"
            fill="#78350F"
          />
          {/* Front legs */}
          <path
            d="M36,30 L48,43 L44,46 L32,33"
            fill="#92400E"
          />
          {/* Body */}
          <ellipse cx="25" cy="28" rx="16" ry="8" fill="#92400E" stroke="#451A03" strokeWidth="1" />
          {/* Cream chest */}
          <path d="M35,23 C41,24 42,31 35,33 Z" fill="#FDE68A" opacity="0.7" />
          {/* Tail */}
          <ellipse cx="8" cy="25" rx="3" ry="2" fill="#FAF7F2" />
          {/* Neck & Head */}
          <path d="M34,24 L42,11 L52,14 L50,19 L40,29 Z" fill="#92400E" />
          {/* Golden Harness + Bell */}
          <line x1="28" y1="20" x2="28" y2="36" stroke="#FBBF24" strokeWidth="2.2" />
          <circle cx="38" cy="24" r="2.2" fill="#FDE047" />
          {/* Antlers */}
          <path
            d="M42,11 L38,2 M40,6 L35,5 M44,11 L47,2 M46,6 L51,5"
            fill="none"
            stroke="#D97706"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Eye */}
          <circle cx="45" cy="14" r="1.2" fill="#1E293B" />
          {/* Rudolph's Glowing Nose */}
          {deer.isRudolph && (
            <>
              <circle cx="53" cy="16" r="6" fill="rgba(239, 68, 68, 0.55)" />
              <circle cx="53" cy="16" r="2.8" fill="#EF4444" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

function SnowmanSvg() {
  return (
    <svg
      viewBox="0 0 110 145"
      className="h-28 w-22 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] sm:h-32 sm:w-24"
      aria-hidden="true"
    >
      {/* Twig arms */}
      <path d="M30,82 L8,64 M16,71 L10,60 M18,73 L8,74" stroke="#5C341E" strokeWidth="3" strokeLinecap="round" />
      <path d="M80,82 L102,64 M94,71 L100,60 M92,73 L102,74" stroke="#5C341E" strokeWidth="3" strokeLinecap="round" />

      {/* Bottom & middle snowballs */}
      <circle cx="55" cy="112" r="28" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="55" cy="76" r="21" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Coal buttons */}
      <circle cx="55" cy="71" r="2.2" fill="#1E293B" />
      <circle cx="55" cy="80" r="2.2" fill="#1E293B" />
      <circle cx="55" cy="102" r="2.4" fill="#1E293B" />

      {/* Head */}
      <circle cx="55" cy="46" r="15.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
      {/* Rosy cheeks, coal eyes, carrot nose, coal smile */}
      <circle cx="46" cy="48" r="2.6" fill="#FDA4AF" opacity="0.7" />
      <circle cx="64" cy="48" r="2.6" fill="#FDA4AF" opacity="0.7" />
      <circle cx="49.5" cy="42.5" r="1.8" fill="#1E293B" />
      <circle cx="60.5" cy="42.5" r="1.8" fill="#1E293B" />
      <polygon points="55,46 69,48.5 55,50.5" fill="#F97316" />
      <path d="M49,53 Q55,57 61,53" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />

      {/* Festive striped crimson & evergreen scarf */}
      <path d="M40,58 Q55,64 70,58 L72,64 Q55,70 38,64 Z" fill="#DC2626" />
      <rect x="60" y="61" width="7" height="22" rx="3" fill="#B91C1C" transform="rotate(-10 60 61)" />
      <line x1="60" y1="68" x2="67" y2="68" stroke="#15803D" strokeWidth="2.5" />
      <line x1="61" y1="74" x2="68" y2="74" stroke="#FEF3C7" strokeWidth="2.2" />

      {/* Top Hat with gold band & holly sprig */}
      <rect x="36" y="31" width="38" height="4.5" rx="2" fill="#1E293B" />
      <rect x="42" y="12" width="26" height="20" rx="3" fill="#0F172A" />
      <rect x="42" y="26" width="26" height="4" fill="#DC2626" />
      <circle cx="65" cy="28" r="2" fill="#16A34A" />
      <circle cx="67" cy="27" r="1.4" fill="#FBBF24" />
    </svg>
  );
}

const INITIAL_GROUND_GIFTS: DroppedGift[] = [
  { id: -1, xPercent: 21, startY: 0, landBottomPx: 18, colorIndex: 0, tilt: 0 },
  { id: -2, xPercent: 39, startY: 0, landBottomPx: 13, colorIndex: 1, tilt: -26 },
  { id: -3, xPercent: 61, startY: 0, landBottomPx: 19, colorIndex: 2, tilt: 0 },
  { id: -4, xPercent: 79, startY: 0, landBottomPx: 13, colorIndex: 3, tilt: 28 },
];

export function WinterBackdrop({
  soundEnabled = true,
}: {
  soundEnabled?: boolean;
}) {
  const sleighRef = useRef<HTMLDivElement | null>(null);
  const [fallingGifts, setFallingGifts] = useState<DroppedGift[]>([]);
  const [landedGifts, setLandedGifts] = useState<DroppedGift[]>(
    INITIAL_GROUND_GIFTS,
  );
  const [sparklingGiftId, setSparklingGiftId] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Store latest Santa coordinates for synchronized gift drops without React re-renders per frame
  const santaPosRef = useRef<{ xPercent: number; yPx: number }>({
    xPercent: 50,
    yPx: 90,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId = 0;
    const startTime = performance.now();

    const animateFlight = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;

      // Full round-trip duration: 30s (15s left->right, 15s right->left along different S-curves)
      const cycle = 30;
      const t = (elapsedSec % cycle) / cycle;
      const goingRight = t < 0.5;
      const legProgress = goingRight ? t * 2 : (t - 0.5) * 2;

      const xStart = goingRight ? -440 : vw + 80;
      const xEnd = goingRight ? vw + 80 : -440;
      const x = xStart + (xEnd - xStart) * legProgress;

      // Curvy vertical wave ("flying here and there"): sweeping S-curves across sky
      const baseTop = goingRight
        ? Math.min(130, vh * 0.14)
        : Math.min(200, vh * 0.24);
      const amp = goingRight ? 54 : 64;
      const wavePhase = legProgress * Math.PI * 3.2;
      const y = baseTop + Math.sin(wavePhase) * amp + Math.cos(wavePhase * 0.5) * 18;

      // Bank angle matching slope of curve
      const dy = Math.cos(wavePhase) * amp * 0.2;
      const tilt = Math.max(-14, Math.min(14, dy * 0.65));

      // Account for sleigh body inside 410px SVG (flips around center 205px on return leg)
      const sleighCenterX = goingRight ? x + 115 : x + 295;
      santaPosRef.current = {
        xPercent: (sleighCenterX / vw) * 100,
        yPx: y + 92,
      };

      if (sleighRef.current) {
        const flipX = goingRight ? 1 : -1;
        sleighRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${flipX}) rotate(${tilt}deg)`;
      }

      rafId = window.requestAnimationFrame(animateFlight);
    };

    rafId = window.requestAnimationFrame(animateFlight);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  // Periodically drop wrapped gifts from Santa's sleigh cleanly inside 18%-82% visible ground
  useEffect(() => {
    if (prefersReducedMotion) return;
    let giftIdCounter = 1;
    const recentPositions: number[] = INITIAL_GROUND_GIFTS.map((g) => g.xPercent);

    const dropInterval = setInterval(() => {
      const { xPercent, yPx } = santaPosRef.current;
      if (xPercent < 18 || xPercent > 82) return;

      // Avoid vertical pileups on top of already-landed gifts
      let targetX = xPercent;
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const collides = recentPositions.some(
          (px) => Math.abs(px - targetX) < 6,
        );
        if (!collides) break;
        targetX = Math.min(
          82,
          Math.max(18, targetX + (attempt % 2 === 0 ? 7 : -14)),
        );
      }

      const id = giftIdCounter;
      giftIdCounter += 1;

      recentPositions.push(targetX);
      if (recentPositions.length > 10) recentPositions.shift();

      // Alternate: one falls & lands straight (0deg), one falls & lands sidely grounded (~±28deg)
      const isStraight = id % 2 === 0;
      const tilt = isStraight ? 0 : id % 4 === 1 ? -28 : 28;

      const landBottomPx = isStraight
        ? 16 + ((id * 7) % 16)
        : 12 + ((id * 5) % 12);
      const vh = window.innerHeight || 800;

      const newGift: DroppedGift = {
        id,
        xPercent: targetX,
        startY: yPx,
        landBottomPx,
        landY: vh - (landBottomPx + 32),
        colorIndex: id % GIFT_PALETTES.length,
        tilt,
      };

      setFallingGifts((prev) => [...prev.slice(-4), newGift]);

      // After fall duration (~1.75s), settle the gift onto the snowed ground
      setTimeout(() => {
        setFallingGifts((prev) => prev.filter((g) => g.id !== id));
        setLandedGifts((prev) => [...prev.slice(-10), newGift]);
      }, 1750);
    }, 2600);

    return () => clearInterval(dropInterval);
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Sky Layer: Stars, Moon, & Decorated Christmas Trees */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Twinkling Stars */}
        {STARS.map((star, idx) => {
          const style: CSSProperties = {
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          };
          return <span key={idx} className="sky-star" style={style} />;
        })}

        {/* Glowing Winter Moon (positioned cleanly below header in open sky) */}
        <div
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #FFFBEB 0%, #FEF3C7 55%, #FDE68A 100%)",
          }}
          className="absolute top-28 right-5 h-20 w-20 rounded-full shadow-[0_0_60px_20px_rgba(254,243,199,0.28)] sm:top-32 sm:right-8 sm:h-24 sm:w-24"
        >
          <div className="absolute top-3.5 left-4 h-4 w-4 rounded-full bg-amber-300/45" />
          <div className="absolute right-4 bottom-4 h-6 w-6 rounded-full bg-amber-300/35" />
          <div className="absolute top-10 right-6 h-2.5 w-2.5 rounded-full bg-amber-300/40" />
        </div>

        {/* Main Grand Decorated Christmas Tree in Background */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-90 sm:left-[47%] lg:bottom-10">
          <DecoratedChristmasTree className="h-[340px] w-[260px] sm:h-[460px] sm:w-[340px]" />
        </div>

        {/* Grand Left-Side Decorated Christmas Tree filling left margin cleanly */}
        <div className="absolute bottom-6 -left-6 hidden opacity-95 lg:block xl:left-2 2xl:left-6">
          <DecoratedChristmasTree className="h-[440px] w-[320px] xl:h-[520px] xl:w-[375px] 2xl:h-[580px] 2xl:w-[420px]" />
        </div>

        {/* Cheerful Scarfed Snowman beside the left Christmas tree */}
        <div className="absolute bottom-8 left-48 hidden opacity-95 xl:block 2xl:left-60">
          <SnowmanSvg />
        </div>

        {/* Right-Side Decorated Christmas Tree below the Moon */}
        <div className="absolute bottom-6 -right-8 hidden opacity-90 lg:block xl:right-2">
          <DecoratedChristmasTree className="h-[390px] w-[285px] xl:h-[440px] xl:w-[320px]" />
        </div>
      </div>

      {/* Curvy Flying Santa Sleigh + Falling Gift Drops */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      >
        <div
          ref={sleighRef}
          className="absolute top-0 left-0 will-change-transform"
        >
          <RealisticSantaSleighSvg />
        </div>

        <AnimatePresence>
          {fallingGifts.map((gift) => {
            const isStraight = gift.tilt === 0;
            return (
              <motion.div
                key={gift.id}
                style={{
                  left: `${gift.xPercent}%`,
                  marginLeft: "-16px",
                }}
                initial={{
                  y: gift.startY,
                  opacity: 0.95,
                  rotate: isStraight ? 0 : -18,
                  scale: 0.8,
                }}
                animate={{
                  y: gift.landY ?? gift.startY + 420,
                  opacity: 1,
                  rotate: isStraight ? 0 : [0, 16, -12, gift.tilt],
                  scale: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.75, ease: "easeIn" }}
                className="fixed top-0 will-change-transform"
              >
                <MiniWrappedGift paletteIndex={gift.colorIndex} size={32} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Snowed Ground Filled With Snow & Landed Gifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 left-0 z-10 h-20 overflow-hidden sm:h-24"
      >
        {/* Back Snowbank Drift */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <path
            d="M0,44 Q180,14 360,38 T720,30 T1080,42 T1440,26 L1440,120 L0,120 Z"
            fill="#CBD5E1"
          />
          <path
            d="M0,56 Q220,26 440,52 T880,44 T1260,56 T1440,42 L1440,120 L0,120 Z"
            fill="#E2E8F0"
          />
          <path
            d="M0,68 Q260,44 520,66 T1040,58 T1440,68 L1440,120 L0,120 Z"
            fill="#F8FAFC"
          />
        </svg>

        {/* Subtle silver rim glow along snowed ground */}
        <div className="absolute inset-x-0 bottom-12 h-3 bg-gradient-to-t from-transparent to-white/25" />

        {/* Peppermint Candy Sticks & Golden Bells nestled in the Snowed Ground */}
        <PeppermintStickSvg
          curved={false}
          className="absolute bottom-3 left-[13%] h-8 w-7 -rotate-35 opacity-95"
        />
        <GoldenBellsSvg className="absolute bottom-3 left-[50%] h-7 w-7 -translate-x-1/2 opacity-90" />
        <PeppermintStickSvg
          curved
          className="absolute right-[14%] bottom-2.5 h-8 w-7 rotate-25 opacity-95"
        />

        {/* Landed Gifts nestled into the Snowed Ground (clickable for chime + sparkle puff) */}
        {landedGifts.map((gift) => {
          const isSparkling = sparklingGiftId === gift.id;
          return (
            <motion.button
              key={`landed-${gift.id}`}
              type="button"
              aria-label="Pop snow gift chime"
              onClick={() => {
                playElfPop(gift.colorIndex, soundEnabled);
                setSparklingGiftId(gift.id);
                setTimeout(() => {
                  setSparklingGiftId((prev) => (prev === gift.id ? null : prev));
                }, 480);
              }}
              initial={{ y: -12, scale: 1.15, rotate: gift.tilt }}
              animate={
                isSparkling
                  ? { y: [0, -8, 0], scale: [1, 1.32, 1], rotate: gift.tilt }
                  : { y: 0, scale: 1, rotate: gift.tilt }
              }
              transition={{ type: "spring", stiffness: 280, damping: 15 }}
              style={{
                left: `${gift.xPercent}%`,
                bottom: `${gift.landBottomPx}px`,
                marginLeft: "-15px",
              }}
              className="pointer-events-auto absolute cursor-pointer focus:outline-none"
            >
              {isSparkling && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 1, y: 0, scale: 0.6 }}
                  animate={{ opacity: 0, y: -22, scale: 1.4 }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-xs text-amber-300"
                >
                  ✨
                </motion.span>
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 h-1.5 w-7 -translate-x-1/2 rounded-full bg-slate-400/40"
              />
              <MiniWrappedGift paletteIndex={gift.colorIndex} size={30} />
            </motion.button>
          );
        })}
      </div>
    </>
  );
}
