import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, H, W } from "../theme";

export type BgVariant = "voxPaper" | "dotMatrix" | "luaNight" | "noir" | "luaBlue" | "light" | "dark" | "blueprint";

/**
 * Clean Visual Desk Props styled in Google Antigravity Blue & Sky accents.
 */
const DeskPropsOverlay: React.FC<{
  frame: number;
  drift: number;
  dark?: boolean;
}> = ({ frame, drift, dark = false }) => {
  const shiftX = Math.sin(frame * 0.02 * drift) * 6;
  const shiftY = Math.cos(frame * 0.02 * drift) * 6;

  return (
    <svg
      width={W}
      height={H}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
    >
      {/* Subtle Curved Trajectory Arcs */}
      <path
        d={`M -120,${360 + shiftY * 2} C ${340 + shiftX * 4},580 ${720 - shiftX * 3},220 ${W + 140},${420 - shiftY * 2}`}
        fill="none"
        stroke={dark ? "rgba(56,189,248,0.12)" : "rgba(66,133,244,0.12)"}
        strokeWidth={7}
        strokeDasharray="22 14"
        strokeDashoffset={-frame * 1.2}
      />
      <path
        d={`M -80,${1500 - shiftY * 2} Q ${480 - shiftX * 3},1160 ${W + 120},${1620 + shiftY * 2}`}
        fill="none"
        stroke={dark ? "rgba(66,133,244,0.14)" : "rgba(56,189,248,0.16)"}
        strokeWidth={6}
      />

      {/* Top-Left Stylus Pen Silhouette (Antigravity Blue Accent) */}
      <g
        transform={`translate(${110 + shiftX}, ${95 + shiftY}) rotate(-32)`}
        opacity={dark ? 0.25 : 0.38}
      >
        <rect x={-180} y={-14} width={320} height={28} rx={14} fill={C.agDeep} />
        <rect x={60} y={-14} width={45} height={28} fill={C.agBlueBright} />
        <polygon points="140,-12 185,0 140,12" fill="#94A3B8" />
      </g>

      {/* Top-Right Torn Ice-Blue Note Scrap */}
      <g
        transform={`translate(${W - 180 - shiftX * 0.8}, ${105 + shiftY * 0.8}) rotate(12)`}
        opacity={dark ? 0.3 : 0.88}
      >
        <path
          d="M -110,-150 L 210,-150 L 210,155 L 40,170 L -25,142 L -85,155 L -120,110 L -115,20 Z"
          fill="#DBEAFE"
        />
        <path
          d="M -110,-150 L 210,-150 L 210,155 L 40,170 L -25,142 L -85,155 L -120,110 L -115,20 Z"
          fill="none"
          stroke="rgba(37,99,235,0.24)"
          strokeWidth={3}
        />
      </g>

      {/* Bottom-Left Metallic Wire Paperclip */}
      <g
        transform={`translate(${135 + shiftX * 1.1}, ${1490 + shiftY * 1.1}) rotate(-36)`}
        opacity={dark ? 0.45 : 0.82}
      >
        <path
          d="M -45,10 L 55,10 A 24,24 0 0 1 55,58 L -65,58 A 32,32 0 0 1 -65,-6 L 42,-6 A 16,16 0 0 1 42,26 L -35,26"
          fill="none"
          stroke={dark ? "#94A3B8" : C.agBlue}
          strokeWidth={6.5}
          strokeLinecap="round"
        />
        <path
          d="M -45,10 L 55,10 A 24,24 0 0 1 55,58 L -65,58 A 32,32 0 0 1 -65,-6 L 42,-6 A 16,16 0 0 1 42,26 L -35,26"
          fill="none"
          stroke="#DBEAFE"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

const DashedTrajectoryArcs: React.FC<{ frame: number; color?: string; accentColor?: string }> = ({
  frame,
  color = "rgba(37, 99, 235, 0.24)",
  accentColor = "rgba(56, 189, 248, 0.26)",
}) => {
  const dashOffset = -frame * 1.5;
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      <path
        d="M -60,420 A 520,520 0 0 0 420,-60"
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeDasharray="18 14"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
      <path
        d="M 1160,1450 A 680,680 0 0 0 280,1960"
        fill="none"
        stroke={accentColor}
        strokeWidth={6}
        strokeDasharray="18 14"
        strokeDashoffset={-dashOffset}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const Background: React.FC<{
  variant?: BgVariant;
  drift?: number;
  watermark?: string;
  children?: React.ReactNode;
}> = ({ variant = "voxPaper", drift = 1, children }) => {
  const frame = useCurrentFrame();

  if (variant === "voxPaper" || variant === "light") {
    const gx = (frame * 0.35 * drift) % 80;
    const gy = (-frame * 0.35 * drift) % 80;
    return (
      <AbsoluteFill style={{ backgroundColor: C.paper }}>
        {/* Soft Antigravity Sky Liftoff Glow */}
        <div
          style={{
            position: "absolute",
            left: -140,
            top: -120,
            width: 820,
            height: 820,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(66,133,244,0.14) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(66,133,244,0.065) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(66,133,244,0.065) 1.5px, transparent 1.5px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `${gx}px ${gy}px`,
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage: "radial-gradient(rgba(37,99,235,0.22) 2.5px, transparent 2.5px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `${gx - 1.5}px ${gy - 1.5}px`,
          }}
        />

        <DeskPropsOverlay frame={frame} drift={drift} />

        <AbsoluteFill style={{ zIndex: 5 }}>{children}</AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (variant === "dotMatrix" || variant === "luaBlue" || variant === "noir") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#EDF4FF" }}>
        <div
          style={{
            position: "absolute",
            right: -120,
            top: 80,
            width: 720,
            height: 720,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage: "radial-gradient(rgba(66, 133, 244, 0.18) 2px, transparent 2px)",
            backgroundSize: "30px 30px",
            backgroundPosition: `${frame * 0.25 * drift}px ${-frame * 0.25 * drift}px`,
          }}
        />

        <DashedTrajectoryArcs frame={frame} />

        <AbsoluteFill style={{ zIndex: 5 }}>{children}</AbsoluteFill>
      </AbsoluteFill>
    );
  }

  const gx = (frame * 0.35 * drift) % 80;
  const gy = (-frame * 0.35 * drift) % 80;
  return (
    <AbsoluteFill style={{ backgroundColor: C.agDeep }}>
      {/* Soft Centered Antigravity Blue Radial Halo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          width: 880,
          height: 880,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.20) 0%, transparent 66%)",
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,0.075) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(96,165,250,0.075) 1.5px, transparent 1.5px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${gx}px ${gy}px`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(56,189,248,0.18) 2px, transparent 2px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${gx - 1}px ${gy - 1}px`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          width: 600,
          height: 600,
          transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame * 0.04) * 0.025})`,
          borderRadius: "50%",
          border: "44px solid rgba(56, 189, 248, 0.075)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <DashedTrajectoryArcs frame={frame} color="rgba(96, 165, 250, 0.24)" accentColor="rgba(56, 189, 248, 0.26)" />

      <AbsoluteFill style={{ zIndex: 5 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
