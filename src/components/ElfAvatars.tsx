"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElfName } from "@/types/workshop";

interface ElfAvatarProps {
  elf: ElfName;
  size?: "sm" | "md" | "lg";
  isActive?: boolean;
}

function BarnabyPortrait() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#065F46" />
      {/* Shoulders & emerald coat */}
      <path d="M12 62c2-11 9-16 20-16s18 5 20 16" fill="#064E3B" />
      {/* Collar & bow tie */}
      <path d="M24 46l8 6 8-6-4-3h-8z" fill="#FAF7F2" />
      <polygon points="32,50 26,47 26,53" fill="#B91C1C" />
      <polygon points="32,50 38,47 38,53" fill="#B91C1C" />
      {/* Elf ears */}
      <path d="M13 28l-6-4 4 9z" fill="#FCD5B5" />
      <path d="M51 28l6-4-4 9z" fill="#FCD5B5" />
      {/* Face */}
      <circle cx="32" cy="28" r="15" fill="#FDE2C8" />
      <circle cx="22.5" cy="32" r="2.4" fill="#FDA4AF" opacity="0.65" />
      <circle cx="41.5" cy="32" r="2.4" fill="#FDA4AF" opacity="0.65" />
      {/* Green workshop visor */}
      <path d="M16 20c0-7 7-11 16-11s16 4 16 11z" fill="#10B981" />
      <path d="M14 20h36c1 3.5-4 6.5-18 6.5S13 23.5 14 20z" fill="#34D399" opacity="0.88" />
      <rect x="17" y="17.5" width="30" height="3" rx="1.5" fill="#047857" />
      {/* Round spectacles */}
      <circle cx="25.5" cy="29.5" r="4.8" fill="none" stroke="#1E293B" strokeWidth="2" />
      <circle cx="38.5" cy="29.5" r="4.8" fill="none" stroke="#1E293B" strokeWidth="2" />
      <line x1="30.3" y1="29.5" x2="33.7" y2="29.5" stroke="#1E293B" strokeWidth="2" />
      <circle cx="25.5" cy="29.5" r="1.4" fill="#1E293B" />
      <circle cx="38.5" cy="29.5" r="1.4" fill="#1E293B" />
      <path d="M28 37c2.5 1.5 5.5 1.5 8 0" fill="none" stroke="#9A3412" strokeWidth="1.7" strokeLinecap="round" />
      {/* Clipboard held in bottom-right */}
      <g transform="translate(38, 41) rotate(-8)">
        <rect x="0" y="2" width="16" height="20" rx="2" fill="#92400E" stroke="#451A03" strokeWidth="1.2" />
        <rect x="2" y="4.5" width="12" height="15" rx="1" fill="#FAF7F2" />
        <rect x="5" y="0" width="6" height="4" rx="1" fill="#94A3B8" />
        <line x1="4" y1="8.5" x2="12" y2="8.5" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="4" y1="12" x2="12" y2="12" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="4" y1="15.5" x2="10" y2="15.5" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function ClaraPortrait() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#881337" />
      {/* Sweater */}
      <path d="M12 62c2-11 9-16 20-16s18 5 20 16" fill="#9F1239" />
      {/* Hair */}
      <path d="M16 27c1-10 8-16 16-16s15 6 16 16v9H16z" fill="#78350F" />
      {/* Elf ears */}
      <path d="M13 28l-6-4 4 9z" fill="#FCD5B5" />
      <path d="M51 28l6-4-4 9z" fill="#FCD5B5" />
      {/* Face */}
      <circle cx="32" cy="29" r="14.5" fill="#FDE2C8" />
      <circle cx="22.5" cy="33" r="2.7" fill="#FB7185" opacity="0.55" />
      <circle cx="41.5" cy="33" r="2.7" fill="#FB7185" opacity="0.55" />
      {/* Cozy Earmuffs */}
      <path d="M16 28c0-11 7-17 16-17s16 6 16 17" fill="none" stroke="#FAF7F2" strokeWidth="3.2" />
      <circle cx="15.5" cy="29.5" r="5" fill="#FB7185" stroke="#FAF7F2" strokeWidth="1.5" />
      <circle cx="48.5" cy="29.5" r="5" fill="#FB7185" stroke="#FAF7F2" strokeWidth="1.5" />
      {/* Eyes & warm smile */}
      <circle cx="26.5" cy="28.5" r="1.6" fill="#1E293B" />
      <circle cx="37.5" cy="28.5" r="1.6" fill="#1E293B" />
      <circle cx="27" cy="27.9" r="0.6" fill="#FFFFFF" />
      <circle cx="38" cy="27.9" r="0.6" fill="#FFFFFF" />
      <path d="M26.5 35c3.2 3.2 7.8 3.2 11 0" fill="none" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" />
      {/* Cozy Winter Scarf */}
      <path d="M18 43c6 4 22 4 28 0l2 7c-9 4-23 4-32 0z" fill="#E11D48" />
      <rect x="20" y="45" width="7" height="14" rx="3" fill="#BE123C" />
      <line x1="20" y1="50" x2="27" y2="50" stroke="#FECDD3" strokeWidth="1.8" />
      <line x1="20" y1="54" x2="27" y2="54" stroke="#FECDD3" strokeWidth="1.8" />
      {/* Holding a warm heart */}
      <path
        d="M44 46c-2-2.5-6-2-6.5 1.3-.4 2.7 2.8 5.4 6.5 8 3.7-2.6 6.9-5.3 6.5-8C50 44 46 43.5 44 46z"
        fill="#FB7185"
        stroke="#FAF7F2"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function PipPortrait() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#4C1D95" />
      {/* Tunic & gold jester collar */}
      <path d="M12 62c2-11 9-16 20-16s18 5 20 16" fill="#6D28D9" />
      <polygon points="18,48 25,54 32,48 39,54 46,48 44,45 20,45" fill="#F59E0B" />
      {/* Elf ears */}
      <path d="M13 29l-7-6 4 10z" fill="#FCD5B5" />
      <path d="M51 29l7-6-4 10z" fill="#FCD5B5" />
      {/* Face */}
      <circle cx="32" cy="31" r="14.5" fill="#FDE2C8" />
      {/* Crooked purple & gold jester elf hat with bells */}
      <path d="M15 23c-3-10 4-16 14-12l3 9z" fill="#7E22CE" />
      <path d="M49 23c4-9-2-17-13-13l-4 10z" fill="#D97706" />
      <path d="M17 21h30v4H17z" fill="#F59E0B" />
      <circle cx="14.5" cy="10.5" r="3.2" fill="#FCD34D" />
      <circle cx="50" cy="10" r="3.2" fill="#FCD34D" />
      {/* Wild mischievous brows, eyes & wide grin */}
      <path d="M22 26l6 2" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M42 26l-6 2" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25.5" cy="30" r="1.8" fill="#1E293B" />
      <circle cx="38.5" cy="30" r="1.8" fill="#1E293B" />
      <path d="M23 35.5c4 5.5 14 5.5 18 0z" fill="#FAF7F2" stroke="#7E22CE" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Crackling Sparkler held on right */}
      <line x1="48" y1="59" x2="52" y2="39" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <g stroke="#FDE047" strokeWidth="1.6" strokeLinecap="round">
        <line x1="52" y1="32" x2="52" y2="44" />
        <line x1="46" y1="38" x2="58" y2="38" />
        <line x1="48" y1="34" x2="56" y2="42" />
        <line x1="56" y1="34" x2="48" y2="42" />
      </g>
      <circle cx="52" cy="38" r="2.2" fill="#FEF08A" />
    </svg>
  );
}

export function ElfAvatar({ elf, size = "md", isActive = false }: ElfAvatarProps) {
  const prefersReducedMotion = useReducedMotion();
  const sizeClass =
    size === "sm"
      ? "h-8 w-8"
      : size === "lg"
        ? "h-12 w-12"
        : "h-11 w-11";

  const ringColor =
    elf === "Barnaby"
      ? "ring-emerald-400 shadow-emerald-500/40"
      : elf === "Clara"
        ? "ring-rose-400 shadow-rose-500/40"
        : "ring-amber-400 shadow-purple-500/45";

  return (
    <motion.div
      animate={
        isActive && !prefersReducedMotion
          ? {
              scale: [1, 1.15, 1.05],
              rotate: [0, -7, 6, 0],
            }
          : { scale: 1, rotate: 0 }
      }
      transition={
        isActive && !prefersReducedMotion
          ? { duration: 0.6, ease: "easeOut" }
          : { duration: 0.25 }
      }
      className={`relative shrink-0 overflow-hidden rounded-full shadow-sm will-change-transform ${sizeClass} ${
        isActive ? `ring-3 shadow-lg ${ringColor}` : "ring-1 ring-black/15"
      }`}
    >
      {elf === "Barnaby" && <BarnabyPortrait />}
      {elf === "Clara" && <ClaraPortrait />}
      {elf === "Pip" && <PipPortrait />}
    </motion.div>
  );
}

export function SantaLaughingSvg() {
  return (
    <svg
      viewBox="0 0 240 190"
      className="h-44 w-48 drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] sm:h-48 sm:w-52"
      aria-label="Detailed illustrated Santa presenting a gift"
    >
      <defs>
        {/* Warm golden candlelit rim glow */}
        <radialGradient id="santaRimHalo" cx="55%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#D97706" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>

        {/* Rich crimson velvet coat & hat shading */}
        <linearGradient id="velvetCoat" x1="15%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="40%" stopColor="#B91C1C" />
          <stop offset="82%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>

        <linearGradient id="velvetHat" x1="10%" y1="10%" x2="95%" y2="95%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="55%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>

        {/* Warm skin shading */}
        <radialGradient id="santaSkin" cx="42%" cy="36%" r="65%">
          <stop offset="0%" stopColor="#FFF1E0" />
          <stop offset="58%" stopColor="#FCD9B6" />
          <stop offset="100%" stopColor="#E7A778" />
        </radialGradient>

        {/* Fluffy cream fur shading */}
        <linearGradient id="furCream" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="65%" stopColor="#F3EFE6" />
          <stop offset="100%" stopColor="#D6CFC2" />
        </linearGradient>

        {/* Layered white beard shading */}
        <linearGradient id="beardBase" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>

        {/* Brushed brass belt buckle */}
        <linearGradient id="brassBuckle" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>

        {/* Silver spectacles rim */}
        <linearGradient id="silverRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>

      {/* Candlelit Golden Rim Aura */}
      <ellipse cx="110" cy="102" rx="88" ry="74" fill="url(#santaRimHalo)" />

      {/* Left Arm (back) */}
      <path
        d="M60 110 C38 104, 24 88, 28 70"
        fill="none"
        stroke="#7F1D1D"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M58 106 C38 100, 26 86, 29 70"
        fill="none"
        stroke="#B91C1C"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Left fluffy cuff & glove */}
      <ellipse cx="29" cy="73" rx="11" ry="8" fill="url(#furCream)" />
      <circle cx="28" cy="63" r="8.5" fill="#064E3B" />
      <circle cx="34" cy="67" r="4" fill="#065F46" />

      {/* Crimson Velvet Coat Torso */}
      <path
        d="M48 176 C48 112, 70 92, 106 92 C142 92, 162 112, 162 176 Z"
        fill="url(#velvetCoat)"
      />
      {/* Rim-light highlight along Santa's right shoulder */}
      <path
        d="M140 100 C154 114, 159 138, 160 164"
        fill="none"
        stroke="#FDE68A"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Shaded Cream Fur Center Placket & Hem */}
      <rect x="98" y="96" width="16" height="80" rx="7" fill="url(#furCream)" />
      <rect x="46" y="164" width="118" height="14" rx="7" fill="url(#furCream)" />

      {/* Leather Belt & Brushed Brass Buckle */}
      <path
        d="M53 132 Q105 140 157 132 L159 146 Q105 154 51 146 Z"
        fill="#1E1B18"
      />
      <rect
        x="91"
        y="129"
        width="28"
        height="22"
        rx="4"
        fill="none"
        stroke="url(#brassBuckle)"
        strokeWidth="4"
      />
      <line
        x1="99"
        y1="140"
        x2="107"
        y2="140"
        stroke="url(#brassBuckle)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Multi-Layered Flowing Beard (deep back shadow + mid curls + highlights) */}
      <path
        d="M60 72 C52 104, 68 138, 106 142 C144 138, 160 104, 152 72 Z"
        fill="#CBD5E1"
      />
      <path
        d="M64 70 C57 98, 72 132, 106 135 C140 132, 155 98, 148 70 Z"
        fill="url(#beardBase)"
      />
      {/* Individual Beard Curl Highlights */}
      <path
        d="M72 86 C76 106, 86 118, 92 126"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M106 88 C104 108, 105 120, 106 131"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M138 86 C134 106, 124 118, 118 126"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M84 104 C88 118, 95 126, 98 130"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M126 104 C122 118, 115 126, 112 130"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Expressive Face with Warm Shading */}
      <ellipse cx="106" cy="64" rx="25" ry="26" fill="url(#santaSkin)" />
      {/* Rosy Warmth */}
      <ellipse cx="87" cy="68" rx="6" ry="4.2" fill="#FB7185" opacity="0.45" />
      <ellipse cx="125" cy="68" rx="6" ry="4.2" fill="#FB7185" opacity="0.45" />

      {/* Warm Twinkling Eyes */}
      <path
        d="M88 58 Q93 52 98 58"
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M114 58 Q119 52 124 58"
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Silver-Rimmed Glasses + Subtle Lens Gleam */}
      <g>
        <circle
          cx="93"
          cy="58"
          r="8.2"
          fill="rgba(255, 255, 255, 0.14)"
          stroke="url(#silverRim)"
          strokeWidth="2"
        />
        <circle
          cx="119"
          cy="58"
          r="8.2"
          fill="rgba(255, 255, 255, 0.14)"
          stroke="url(#silverRim)"
          strokeWidth="2"
        />
        <path
          d="M101.2 57.5 Q106 54.5 110.8 57.5"
          fill="none"
          stroke="url(#silverRim)"
          strokeWidth="2"
        />
        <line
          x1="88"
          y1="54"
          x2="92"
          y2="52"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="114"
          y1="54"
          x2="118"
          y2="52"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Bushy Shaded Eyebrows */}
      <path
        d="M83 48 C88 43, 96 44, 100 48"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M112 48 C116 44, 124 43, 129 48"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Warm Chuckling Mouth */}
      <path d="M95 75 C99 86, 113 86, 117 75 Z" fill="#7F1D1D" />
      <path d="M100 81 C104 84, 108 84, 112 81" fill="#FB7185" />

      {/* Sculpted Curled Mustache */}
      <path
        d="M78 72 C86 64, 99 67, 106 73 C113 67, 126 64, 134 72 C128 79, 114 78, 106 74 C98 78, 84 79, 78 72 Z"
        fill="#FFFFFF"
      />
      <path
        d="M81 73 C90 77, 100 75, 106 73 C112 75, 122 77, 131 73"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="1.2"
      />

      {/* Rosy Nose with Highlight */}
      <circle cx="106" cy="65" r="4.8" fill="#F87171" />
      <circle cx="104.5" cy="63.5" r="1.4" fill="#FECACA" />

      {/* Velvet Santa Hat with Shaded Cream Fur Trim */}
      <path
        d="M76 47 C79 18, 112 6, 152 24 C158 27, 158 34, 152 38 L136 47 Z"
        fill="url(#velvetHat)"
      />
      <path
        d="M86 35 C98 20, 122 16, 142 24"
        fill="none"
        stroke="#FDE68A"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Fluffy Layered Hat Brim */}
      <g fill="url(#furCream)">
        <circle cx="80" cy="44" r="7.5" />
        <circle cx="91" cy="43" r="8" />
        <circle cx="103" cy="42.5" r="8.2" />
        <circle cx="115" cy="42.5" r="8.2" />
        <circle cx="127" cy="43" r="8" />
        <circle cx="136" cy="44.5" r="7.2" />
      </g>
      <circle cx="155" cy="30" r="8.5" fill="url(#furCream)" />

      {/* Right Arm Reaching Outward Presenting Gift */}
      <path
        d="M144 108 C166 108, 186 106, 206 98"
        fill="none"
        stroke="url(#velvetCoat)"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <ellipse cx="203" cy="99" rx="9" ry="10.5" fill="url(#furCream)" />
      <ellipse cx="215" cy="97" rx="10" ry="8" fill="#065F46" />
      <circle cx="210" cy="90" r="4" fill="#047857" />
    </svg>
  );
}
