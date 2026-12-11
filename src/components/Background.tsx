import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, FONT, H, W } from "../theme";

export type BgVariant =
  | "editorialLight"
  | "editorialStone"
  | "editorialDark"
  | "voxPaper"
  | "dotMatrix"
  | "luaNight"
  | "noir"
  | "luaBlue"
  | "light"
  | "dark"
  | "blueprint";

const BARCODE_BARS = [
  { x: 0, w: 3 },
  { x: 6, w: 1.5 },
  { x: 10, w: 4 },
  { x: 17, w: 1.5 },
  { x: 21, w: 2 },
  { x: 26, w: 4.5 },
  { x: 33, w: 1.5 },
  { x: 38, w: 3 },
  { x: 44, w: 1.5 },
  { x: 48, w: 5 },
  { x: 56, w: 2 },
  { x: 61, w: 1.5 },
  { x: 65, w: 3.5 },
  { x: 72, w: 2 },
  { x: 77, w: 4 },
  { x: 84, w: 1.5 },
  { x: 89, w: 3 },
  { x: 95, w: 1.5 },
  { x: 100, w: 4.5 },
  { x: 108, w: 2 },
  { x: 113, w: 3 },
  { x: 118, w: 2 },
];

const EditorialBarcode: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => (
  <svg width={120} height={26} viewBox="0 0 120 26" style={{ opacity }}>
    {BARCODE_BARS.map((b, i) => (
      <rect key={i} x={b.x} y={0} width={b.w} height={26} fill={color} />
    ))}
  </svg>
);

const MicroGrid: React.FC<{ isDark: boolean; frame: number; drift: number }> = ({ isDark, frame, drift }) => {
  const stroke = isDark ? "rgba(12, 192, 223, 0.11)" : "rgba(11, 11, 11, 0.08)";
  const dot = isDark ? "rgba(94, 225, 230, 0.34)" : "rgba(8, 145, 178, 0.28)";
  const size = 560;
  const step = 112;
  const lines = [0, 1, 2, 3, 4, 5];
  const shiftX = Math.sin(frame * 0.02 * drift) * 14;
  const shiftY = Math.cos(frame * 0.018 * drift) * 14;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        position: "absolute",
        left: W / 2 - size / 2 + shiftX,
        top: 860 - size / 2 + shiftY,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "visible",
      }}
    >
      {lines.map((i) => {
        const pos = i * step;
        return (
          <React.Fragment key={i}>
            <line x1={0} y1={pos} x2={size} y2={pos} stroke={stroke} strokeWidth={1} />
            <line x1={pos} y1={0} x2={pos} y2={size} stroke={stroke} strokeWidth={1} />
          </React.Fragment>
        );
      })}
      {lines.map((r) =>
        lines.map((c) => (
          <circle key={`${r}-${c}`} cx={c * step} cy={r * step} r={2} fill={dot} />
        )),
      )}
    </svg>
  );
};

export const Background: React.FC<{
  variant?: BgVariant;
  drift?: number;
  watermark?: string;
  codeLabel?: string;
  showGrid?: boolean;
  children?: React.ReactNode;
}> = ({
  variant = "editorialLight",
  drift = 1,
  watermark,
  codeLabel = "DEVTRINE / 2026",
  showGrid = true,
  children,
}) => {
  const frame = useCurrentFrame();

  const isDark =
    variant === "editorialDark" ||
    variant === "blueprint" ||
    variant === "luaNight" ||
    variant === "noir" ||
    variant === "dark";

  const isStone = variant === "editorialStone" || variant === "dotMatrix";

  const bgColor = isDark ? C.obsidian : isStone ? C.paperStone : C.paperLight;
  const ink = isDark ? C.inkDark : C.inkLight;
  const hairline = isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(11, 11, 11, 0.14)";
  const cyanTick = isDark ? "rgba(12, 192, 223, 0.55)" : "rgba(8, 145, 178, 0.45)";
  const watermarkShiftY = Math.sin(frame * 0.022 * drift) * 18;
  const watermarkShiftX = Math.cos(frame * 0.017 * drift) * 14;
  const sweepPos = ((frame * 1.4) % 160) - 30;
  const tickSlide = Math.sin(frame * 0.04) * 16;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      {/* Soft Devtrine Cyan Studio Halo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isDark
            ? "radial-gradient(circle at 50% 42%, rgba(12, 192, 223, 0.10) 0%, rgba(12, 192, 223, 0.02) 45%, rgba(0,0,0,0) 72%)"
            : "radial-gradient(circle at 50% 44%, rgba(12, 192, 223, 0.06) 0%, rgba(255,255,255,0.4) 45%, rgba(0,0,0,0.05) 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Slow-moving Diagonal Ambient Light Sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isDark
            ? `linear-gradient(125deg, transparent ${sweepPos}%, rgba(12, 192, 223, 0.045) ${sweepPos + 14}%, transparent ${sweepPos + 28}%)`
            : `linear-gradient(125deg, transparent ${sweepPos}%, rgba(12, 192, 223, 0.04) ${sweepPos + 14}%, transparent ${sweepPos + 28}%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Centered Animated 5x5 Hairline Micro-Grid */}
      {showGrid && <MicroGrid isDark={isDark} frame={frame} drift={drift} />}

      {/* Oversized Ghost Watermark */}
      {watermark && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${watermarkShiftX.toFixed(1)}px), calc(-50% + ${watermarkShiftY.toFixed(1)}px))`,
            fontFamily: FONT.sans,
            fontWeight: 900,
            fontSize: watermark.length > 4 ? 230 : 350,
            letterSpacing: "-0.06em",
            lineHeight: 0.9,
            color: ink,
            opacity: isDark ? 0.05 : 0.045,
            whiteSpace: "nowrap",
            textTransform: "uppercase",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 1,
          }}
        >
          {watermark}
        </div>
      )}

      {/* Editorial Edge Chrome: 1px Corner Brackets + Animated Cyan Ticks */}
      <svg
        width={W}
        height={H}
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}
      >
        <path d="M 44,86 L 44,54 L 76,54" fill="none" stroke={hairline} strokeWidth={1} />
        <path d="M 44,1786 L 44,1818 L 76,1818" fill="none" stroke={hairline} strokeWidth={1} />
        <path d="M 1036,1786 L 1036,1818 L 1004,1818" fill="none" stroke={hairline} strokeWidth={1} />
        <line x1={44} y1={960 + tickSlide} x2={64} y2={960 + tickSlide} stroke={cyanTick} strokeWidth={1.5} />
        <line x1={1016} y1={960 - tickSlide} x2={1036} y2={960 - tickSlide} stroke={cyanTick} strokeWidth={1.5} />
      </svg>

      {/* Top-Center Editorial Barcode */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: "50%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        <EditorialBarcode color={ink} opacity={isDark ? 0.34 : 0.44} />
      </div>

      {/* Top-Left Micro Label */}
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 84,
          fontFamily: FONT.mono,
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: ink,
          opacity: 0.48,
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        {codeLabel}
      </div>

      {/* Side Edge Registration Index */}
      <div
        style={{
          position: "absolute",
          right: 22,
          top: "50%",
          transform: "translateY(-50%)",
          writingMode: "vertical-rl",
          fontFamily: FONT.mono,
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: "0.22em",
          color: ink,
          opacity: 0.42,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        ◄ 26 · INDEX
      </div>

      {/* Bottom Registration Strip */}
      <div
        style={{
          position: "absolute",
          bottom: 102,
          left: 84,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT.mono,
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: "0.18em",
          color: ink,
          opacity: 0.42,
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        <span>ARCH / GH-26</span>
        <span>HD · 4K · 30FPS</span>
      </div>

      {/* Main Stage */}
      <AbsoluteFill style={{ zIndex: 5 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
