import type { CSSProperties } from "react";

interface BulbSpec {
  x: number;
  y: number;
  color: string;
  glow: string;
  delay: string;
  duration: string;
}

const BULBS: BulbSpec[] = [
  { x: 40, y: 18, color: "#FCD34D", glow: "rgba(252, 211, 77, 0.75)", delay: "0s", duration: "2.8s" },
  { x: 110, y: 24, color: "#F87171", glow: "rgba(248, 113, 113, 0.7)", delay: "-0.9s", duration: "3.3s" },
  { x: 185, y: 17, color: "#FDE68A", glow: "rgba(253, 230, 138, 0.75)", delay: "-1.7s", duration: "2.5s" },
  { x: 260, y: 25, color: "#34D399", glow: "rgba(52, 211, 153, 0.65)", delay: "-0.4s", duration: "3.1s" },
  { x: 335, y: 18, color: "#FBBF24", glow: "rgba(251, 191, 36, 0.75)", delay: "-2.1s", duration: "2.9s" },
  { x: 410, y: 24, color: "#F87171", glow: "rgba(248, 113, 113, 0.7)", delay: "-1.2s", duration: "3.4s" },
  { x: 485, y: 17, color: "#FDE68A", glow: "rgba(253, 230, 138, 0.75)", delay: "-0.7s", duration: "2.7s" },
  { x: 560, y: 25, color: "#FBBF24", glow: "rgba(251, 191, 36, 0.75)", delay: "-1.9s", duration: "3.2s" },
  { x: 635, y: 18, color: "#34D399", glow: "rgba(52, 211, 153, 0.65)", delay: "-0.3s", duration: "2.6s" },
  { x: 710, y: 24, color: "#F87171", glow: "rgba(248, 113, 113, 0.7)", delay: "-1.5s", duration: "3.0s" },
  { x: 785, y: 17, color: "#FCD34D", glow: "rgba(252, 211, 77, 0.75)", delay: "-2.4s", duration: "2.8s" },
  { x: 860, y: 25, color: "#FDE68A", glow: "rgba(253, 230, 138, 0.75)", delay: "-0.8s", duration: "3.5s" },
  { x: 935, y: 18, color: "#F87171", glow: "rgba(248, 113, 113, 0.7)", delay: "-1.3s", duration: "2.9s" },
  { x: 1010, y: 24, color: "#FBBF24", glow: "rgba(251, 191, 36, 0.75)", delay: "-2.0s", duration: "3.1s" },
  { x: 1085, y: 17, color: "#34D399", glow: "rgba(52, 211, 153, 0.65)", delay: "-0.5s", duration: "2.7s" },
  { x: 1160, y: 24, color: "#FCD34D", glow: "rgba(252, 211, 77, 0.75)", delay: "-1.8s", duration: "3.3s" },
];

export function FairyLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 h-7 w-full overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1200 34"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {/* Delicate sagging dark evergreen cord */}
        <path
          d="M0,6 Q75,24 150,12 T300,14 T450,12 T600,15 T750,12 T900,14 T1050,12 T1200,8"
          fill="none"
          stroke="rgba(250, 247, 242, 0.2)"
          strokeWidth="1.4"
        />

        {BULBS.map((bulb, index) => {
          const style = {
            "--bulb-glow": bulb.glow,
            animationDelay: bulb.delay,
            animationDuration: bulb.duration,
          } as CSSProperties;

          return (
            <g key={index} transform={`translate(${bulb.x}, ${bulb.y})`}>
              {/* Socket */}
              <rect
                x="-2.5"
                y="-6"
                width="5"
                height="5"
                rx="1"
                fill="#1E293B"
              />
              {/* Soft halo */}
              <circle
                cx="0"
                cy="4"
                r="8"
                fill={bulb.glow}
                className="fairy-bulb-halo"
                style={style}
              />
              {/* Glass bulb */}
              <ellipse
                cx="0"
                cy="3.5"
                rx="3.4"
                ry="4.8"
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
