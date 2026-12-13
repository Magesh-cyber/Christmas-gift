import type { CSSProperties } from "react";
import { CrystalSnowflake } from "@/components/CrystalSnowflake";

interface FlakeSpec {
  left: string;
  size: string;
  opacity: number;
  duration: string;
  delay: string;
  drift: string;
}

// Mid-layer crisp crystalline silver snowflakes
const SILVER_MID_FLAKES: FlakeSpec[] = [
  { left: "2%", size: "14px", opacity: 0.85, duration: "13s", delay: "-1s", drift: "22px" },
  { left: "7%", size: "17px", opacity: 0.78, duration: "16s", delay: "-8s", drift: "-18px" },
  { left: "12%", size: "12px", opacity: 0.9, duration: "11.5s", delay: "-4s", drift: "16px" },
  { left: "17%", size: "18px", opacity: 0.75, duration: "15s", delay: "-11s", drift: "-24px" },
  { left: "22%", size: "14px", opacity: 0.88, duration: "12.5s", delay: "-2s", drift: "20px" },
  { left: "27%", size: "16px", opacity: 0.8, duration: "17s", delay: "-9s", drift: "-19px" },
  { left: "32%", size: "13px", opacity: 0.92, duration: "12s", delay: "-6s", drift: "15px" },
  { left: "38%", size: "17px", opacity: 0.82, duration: "14.5s", delay: "-13s", drift: "-22px" },
  { left: "44%", size: "14px", opacity: 0.86, duration: "13.5s", delay: "-3s", drift: "18px" },
  { left: "49%", size: "18px", opacity: 0.74, duration: "16.5s", delay: "-10s", drift: "-21px" },
  { left: "55%", size: "14px", opacity: 0.9, duration: "12s", delay: "-5s", drift: "17px" },
  { left: "61%", size: "16px", opacity: 0.8, duration: "15.5s", delay: "-12s", drift: "-16px" },
  { left: "67%", size: "13px", opacity: 0.88, duration: "13s", delay: "-7s", drift: "21px" },
  { left: "73%", size: "17px", opacity: 0.76, duration: "16s", delay: "-1s", drift: "-23px" },
  { left: "79%", size: "14px", opacity: 0.92, duration: "11.8s", delay: "-9s", drift: "14px" },
  { left: "85%", size: "16px", opacity: 0.82, duration: "14.8s", delay: "-4s", drift: "-18px" },
  { left: "90%", size: "14px", opacity: 0.87, duration: "13.2s", delay: "-11s", drift: "19px" },
  { left: "95%", size: "17px", opacity: 0.78, duration: "15.8s", delay: "-6s", drift: "-15px" },
];

// Foreground larger glowing silver-crystal parallax snowflakes
const SILVER_FORE_FLAKES: FlakeSpec[] = [
  { left: "5%", size: "24px", opacity: 0.72, duration: "9.8s", delay: "-2s", drift: "32px" },
  { left: "16%", size: "26px", opacity: 0.62, duration: "11.2s", delay: "-6s", drift: "-28px" },
  { left: "29%", size: "22px", opacity: 0.74, duration: "9.2s", delay: "-1s", drift: "26px" },
  { left: "41%", size: "25px", opacity: 0.65, duration: "10.6s", delay: "-8s", drift: "-30px" },
  { left: "53%", size: "23px", opacity: 0.7, duration: "10s", delay: "-4s", drift: "28px" },
  { left: "65%", size: "26px", opacity: 0.6, duration: "11.6s", delay: "-7s", drift: "-26px" },
  { left: "78%", size: "22px", opacity: 0.72, duration: "9.4s", delay: "-3s", drift: "24px" },
  { left: "92%", size: "25px", opacity: 0.64, duration: "10.9s", delay: "-5s", drift: "-28px" },
];

function renderLayer(flakes: FlakeSpec[], prefix: string, mobileLimit: number) {
  return flakes.map((flake, index) => {
    const style = {
      left: flake.left,
      width: flake.size,
      height: flake.size,
      opacity: flake.opacity,
      animationDuration: flake.duration,
      animationDelay: flake.delay,
      "--snow-drift": flake.drift,
    } as CSSProperties;

    return (
      <span
        key={`${prefix}-${index}`}
        className={`snowflake will-change-transform ${
          index >= mobileLimit ? "hidden sm:block" : ""
        }`}
        style={style}
      >
        <CrystalSnowflake variant={index} />
      </span>
    );
  });
}

export function Snowfall() {
  return (
    <>
      <div
        aria-hidden="true"
        className="hearth-glow pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        {renderLayer(SILVER_MID_FLAKES, "silver-mid", 12)}
        {renderLayer(SILVER_FORE_FLAKES, "silver-fore", 4)}
      </div>
    </>
  );
}
