export function CrystalSnowflake({ variant = 0 }: { variant?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      {/* Lightweight baked silver halo (avoids per-frame CSS filter drop-shadow repaints) */}
      <circle cx="16" cy="16" r="15" fill="rgba(226, 232, 240, 0.12)" />
      <circle cx="16" cy="16" r="10" fill="rgba(248, 250, 252, 0.18)" />
      <g
        stroke="#F8FAFC"
        strokeWidth={variant % 2 === 0 ? "1.8" : "1.5"}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* 3 intersecting crystal axes (6 arms) */}
        <line x1="16" y1="2" x2="16" y2="30" />
        <line x1="3.88" y1="9" x2="28.12" y2="23" />
        <line x1="28.12" y1="9" x2="3.88" y2="23" />

        {/* Outer V-branches on top & bottom */}
        <polyline points="12.5,6 16,9.5 19.5,6" />
        <polyline points="12.5,26 16,22.5 19.5,26" />

        {/* Outer V-branches on top-left & bottom-right */}
        <polyline points="6.2,13.8 10.6,12.8 9.2,8.5" />
        <polyline points="22.8,23.5 21.4,19.2 25.8,18.2" />

        {/* Outer V-branches on top-right & bottom-left */}
        <polyline points="22.8,8.5 21.4,12.8 25.8,13.8" />
        <polyline points="6.2,18.2 10.6,19.2 9.2,23.5" />

        {/* Inner hexagonal crystal ring */}
        {variant % 2 === 0 && (
          <polygon
            points="16,12 19.46,14 19.46,18 16,20 12.54,18 12.54,14"
            stroke="#E2E8F0"
            strokeWidth="1.2"
          />
        )}
      </g>
      <circle cx="16" cy="16" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}
