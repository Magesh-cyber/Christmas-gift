import { useId } from "react";

export function PeppermintStickSvg({
  className = "h-8 w-8",
  curved = true,
}: {
  className?: string;
  curved?: boolean;
}) {
  const stripeId = useId();

  return (
    <svg
      viewBox="0 0 40 48"
      className={`pointer-events-none drop-shadow-md ${className}`}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={stripeId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(42)"
        >
          <rect width="8" height="8" fill="#FFFFFF" />
          <rect width="4" height="8" fill="#DC2626" />
        </pattern>
      </defs>

      {curved ? (
        <>
          <path
            d="M15,44 L15,16 C15,7 29,7 29,16"
            fill="none"
            stroke="#7F1D1D"
            strokeWidth="8.6"
            strokeLinecap="round"
          />
          <path
            d="M15,44 L15,16 C15,7 29,7 29,16"
            fill="none"
            stroke={`url(#${stripeId})`}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M13.5,42 L13.5,16 C13.5,9.5 23,8 26.5,11"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <line
            x1="20"
            y1="5"
            x2="20"
            y2="43"
            stroke="#7F1D1D"
            strokeWidth="8.6"
            strokeLinecap="round"
          />
          <line
            x1="20"
            y1="5"
            x2="20"
            y2="43"
            stroke={`url(#${stripeId})`}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="18.2"
            y1="7"
            x2="18.2"
            y2="41"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

export function GoldenBellsSvg({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  const bellId = useId();

  return (
    <svg
      viewBox="0 0 56 50"
      className={`pointer-events-none drop-shadow-md ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bellId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
      </defs>

      <g transform="translate(18, 25) rotate(-18)">
        <path
          d="M0,-12 C-7,-12 -10,-2 -12,8 L12,8 C10,-2 7,-12 0,-12 Z"
          fill={`url(#${bellId})`}
          stroke="#78350F"
          strokeWidth="1.2"
        />
        <ellipse cx="0" cy="8" rx="12" ry="3.2" fill="#B45309" />
        <circle cx="0" cy="11" r="2.8" fill="#FEF08A" stroke="#78350F" strokeWidth="0.9" />
      </g>

      <g transform="translate(38, 25) rotate(18)">
        <path
          d="M0,-12 C-7,-12 -10,-2 -12,8 L12,8 C10,-2 7,-12 0,-12 Z"
          fill={`url(#${bellId})`}
          stroke="#78350F"
          strokeWidth="1.2"
        />
        <ellipse cx="0" cy="8" rx="12" ry="3.2" fill="#B45309" />
        <circle cx="0" cy="11" r="2.8" fill="#FEF08A" stroke="#78350F" strokeWidth="0.9" />
      </g>

      <ellipse cx="20" cy="12" rx="6" ry="2.8" transform="rotate(-25 20 12)" fill="#15803D" />
      <ellipse cx="36" cy="12" rx="6" ry="2.8" transform="rotate(25 36 12)" fill="#16A34A" />

      <path d="M28,12 C21,4 14,9 19,15 C23,17 26,14 28,12 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.9" />
      <path d="M28,12 C35,4 42,9 37,15 C33,17 30,14 28,12 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="0.9" />
      <circle cx="28" cy="12.5" r="2.8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
    </svg>
  );
}
