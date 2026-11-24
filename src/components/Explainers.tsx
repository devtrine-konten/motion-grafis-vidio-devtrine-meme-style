import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { lerp, spr } from "../lib/anim";

/**
 * 3D Antigravity Electric Blue Pushpin SVG.
 */
export const RedPushpin: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 44, style }) => (
  <svg
    width={size * 1.6}
    height={size * 1.6}
    viewBox="-30 -26 70 70"
    style={{ overflow: "visible", pointerEvents: "none", ...style }}
  >
    <ellipse cx={16} cy={22} rx={12} ry={5} transform="rotate(32 16 22)" fill="rgba(11,15,25,0.28)" />
    <line x1={0} y1={8} x2={16} y2={22} stroke="rgba(11,15,25,0.32)" strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={4} x2={0} y2={15} stroke="#64748B" strokeWidth={3.5} strokeLinecap="round" />
    <ellipse cx={0} cy={4} rx={11} ry={8} fill="#1D4ED8" />
    <path d="M -9,-8 L -11,4 L 11,4 L 9,-8 Z" fill="#2563EB" />
    <circle cx={0} cy={-9} r={12.5} fill="#60A5FA" />
    <ellipse cx={-4} cy={-13} rx={5} ry={3} transform="rotate(-20 -4 -13)" fill="rgba(255,255,255,0.65)" />
  </svg>
);

/**
 * Animated 2D Programmer Character.
 */
export const MiniCharacter: React.FC<{
  kind: "npc" | "player" | "coder";
  x?: number;
  y?: number;
  scale?: number;
  running?: boolean;
  facing?: 1 | -1;
  frame?: number;
}> = ({ kind, x = 0, y = 0, scale = 1, running = true, facing = 1, frame = 0 }) => {
  const legSwing = running ? Math.sin(frame * 0.65) * 20 : 0;
  const armWave = running ? Math.sin(frame * 0.75) * 14 : Math.sin(frame * 0.18) * 3;
  const bob = running ? Math.abs(Math.sin(frame * 0.65)) * -6 : Math.sin(frame * 0.14) * 2.5;

  const isNpc = kind === "npc";
  const shirtCol = isNpc ? C.red : C.agBlueBright;
  const shirtTrim = isNpc ? "#991B1B" : C.agBlue;
  const hairCol = "#1E293B";
  const skinCol = "#FDBA74";
  const pantsCol = C.charcoal;

  return (
    <svg
      width={116 * scale}
      height={124 * scale}
      viewBox="-58 -72 116 124"
      style={{
        position: "absolute",
        left: x,
        top: y + bob,
        transform: `translate(-50%, -50%) scale(${facing}, 1) rotate(${running ? Math.sin(frame * 0.45) * 6 : 0}deg)`,
        overflow: "visible",
      }}
    >
      <ellipse cx={0} cy={46} rx={24} ry={5} fill="#CBD5E1" />
      <line x1={-8} y1={14} x2={-10 - legSwing * 0.4} y2={38} stroke={pantsCol} strokeWidth={10} strokeLinecap="round" />
      <line x1={8} y1={14} x2={10 + legSwing * 0.4} y2={38} stroke={pantsCol} strokeWidth={10} strokeLinecap="round" />
      <rect x={-18 - legSwing * 0.4} y={35} width={14} height={8} rx={4} fill={C.red} />
      <rect x={4 + legSwing * 0.4} y={35} width={14} height={8} rx={4} fill={C.red} />
      <path
        d={`M -18,-10 L ${-32},${running ? -20 - armWave : 4 + armWave}`}
        fill="none"
        stroke={shirtTrim}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <circle cx={-32} cy={running ? -20 - armWave : 4 + armWave} r={5} fill={skinCol} stroke={C.charcoal} strokeWidth={2} />
      <path
        d="M -20,-18 Q 0,-24 20,-18 L 22,14 Q 22,18 16,18 L -16,18 Q -22,18 -22,14 Z"
        fill={shirtCol}
        stroke={C.charcoal}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <path d="M -10,-18 L 0,-10 L 10,-18" fill="none" stroke={shirtTrim} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={-11} y={2} width={22} height={11} rx={4} fill={shirtTrim} />
      <path
        d={`M 18,-10 L ${32},${running ? -22 + armWave : 4 - armWave}`}
        fill="none"
        stroke={shirtCol}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <circle cx={32} cy={running ? -22 + armWave : 4 - armWave} r={5} fill={skinCol} stroke={C.charcoal} strokeWidth={2} />
      <circle cx={-21} cy={-38} r={5.5} fill={skinCol} stroke={C.charcoal} strokeWidth={2.2} />
      <circle cx={21} cy={-38} r={5.5} fill={skinCol} stroke={C.charcoal} strokeWidth={2.2} />
      <circle cx={0} cy={-40} r={21} fill={skinCol} stroke={C.charcoal} strokeWidth={2.6} />
      <path
        d="M -22,-42 C -24,-62 -8,-68 6,-65 C 18,-63 24,-54 21,-40 C 16,-48 8,-52 -2,-50 C -11,-48 -17,-46 -22,-42 Z"
        fill={hairCol}
        stroke={C.charcoal}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <rect x={-17} y={-46} width={14} height={11} rx={3} fill={C.white} stroke={C.charcoal} strokeWidth={2.6} />
      <rect x={3} y={-46} width={14} height={11} rx={3} fill={C.white} stroke={C.charcoal} strokeWidth={2.6} />
      <line x1={-3} y1={-41} x2={3} y2={-41} stroke={C.charcoal} strokeWidth={2.6} />
      {running ? (
        <>
          <circle cx={-10} cy={-40.5} r={2.3} fill={C.charcoal} />
          <circle cx={10} cy={-40.5} r={2.3} fill={C.charcoal} />
          <ellipse cx={0} cy={-26} rx={5.5} ry={4.5} fill={C.red} stroke={C.charcoal} strokeWidth={2} />
          <path d="M 27,-54 C 31,-48 33,-44 33,-41 A 5,5 0 0 1 23,-41 C 23,-44 25,-48 27,-54 Z" fill={C.agIce} stroke={C.charcoal} strokeWidth={2} />
        </>
      ) : (
        <>
          <circle cx={-10} cy={-40.5} r={2.8} fill={C.charcoal} />
          <circle cx={10} cy={-40.5} r={2.8} fill={C.charcoal} />
          <path d="M -5,-27 Q 0,-23 5,-27" fill="none" stroke={C.charcoal} strokeWidth={2.6} strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

/**
 * Antigravity Blueprint Window & Obsidian IDE Hero Card.
 */
export const ExplainCard: React.FC<{
  title?: string;
  badge?: string;
  badgeIcon?: React.ReactNode;
  badgeBg?: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  at?: number;
  until?: number;
  bg?: string;
  accent?: string;
  dark?: boolean;
  tape?: boolean;
  rotate?: number;
  watermark?: string;
  children: React.ReactNode;
}> = ({
  title,
  badge,
  badgeIcon,
  x = 540,
  y = 720,
  w = 960,
  h = 630,
  at = 0,
  until,
  bg,
  dark = false,
  tape = false,
  rotate = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const pop = spr(frame, at, { damping: 13, stiffness: 185 });
  const out = until !== undefined ? lerp(frame, [until - 6, until], [1, 0]) : 1;
  if (out <= 0) return null;

  const usePaperStyle = !dark || tape;

  const cardBackground = dark
    ? bg && bg !== C.black && bg !== "#121622" && bg !== "#0D1436" && bg !== "#0C1333" && bg !== "#0E121D"
      ? bg
      : C.agSurface
    : "#FFFFFF";

  const scaleVal = (0.88 + 0.12 * pop) * out;
  const isSettled = Math.abs(1 - scaleVal) < 0.002 && rotate === 0;

  return (
    <div
      style={{
        position: "absolute",
        left: Math.round(x - w / 2),
        top: Math.round(y - h / 2),
        width: w,
        height: h,
        transform: isSettled ? undefined : `scale(${scaleVal.toFixed(4)}) rotate(${rotate}deg)`,
        background: cardBackground,
        borderRadius: dark ? 30 : 22,
        border: dark
          ? "2px solid rgba(96, 165, 250, 0.36)"
          : "2px solid rgba(66, 133, 244, 0.22)",
        boxShadow: dark
          ? "0 34px 70px rgba(4, 9, 20, 0.56), 0 0 42px rgba(37, 99, 235, 0.14), inset 0 1px 0 rgba(219, 234, 254, 0.18)"
          : "0 28px 56px rgba(15, 23, 42, 0.14), 0 10px 0 rgba(66, 133, 244, 0.12)",
        padding: "54px 36px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 18,
        overflow: "visible",
      }}
    >
      {/* Minimal Top Window Bar (3 Dots + optional dark badge) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 38,
          borderTopLeftRadius: dark ? 28 : 20,
          borderTopRightRadius: dark ? 28 : 20,
          background: dark ? "rgba(11, 15, 25, 0.65)" : "rgba(66, 133, 244, 0.06)",
          borderBottom: dark ? "1px solid rgba(96,165,250,0.20)" : "1px solid rgba(66,133,244,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          zIndex: 15,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#F59E0B" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
        </div>
        {badge && (
          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 14,
              color: dark ? "rgba(219,234,254,0.78)" : C.agBlue,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {badgeIcon}
            <span>{badge}</span>
          </div>
        )}
        <div style={{ width: 36 }} />
      </div>

      {/* Inner Blueprint Texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: dark ? 30 : 22,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {!dark && (
          <>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(66,133,244,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(66,133,244,0.045) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
              <line x1={0} y1={h * 0.22} x2={w} y2={h * 0.88} stroke="rgba(66,133,244,0.08)" strokeWidth={1.6} />
              <line x1={w} y1={h * 0.24} x2={0} y2={h * 0.85} stroke="rgba(56,189,248,0.10)" strokeWidth={1.6} />
            </svg>
          </>
        )}
      </div>

      {usePaperStyle && (
        <div style={{ position: "absolute", top: -22, left: "50%", transform: "translateX(-50%)", zIndex: 30 }}>
          <RedPushpin size={40} />
        </div>
      )}

      {title && (
        <div
          style={{
            fontFamily: FONT.sans,
            fontWeight: 800,
            fontSize: 28,
            color: dark ? C.white : C.charcoal,
            marginBottom: 14,
            textAlign: "center",
            zIndex: 5,
          }}
        >
          {title}
        </div>
      )}

      <div
        style={{
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 5,
        }}
      >
        {children}
      </div>
    </div>
  );
};
