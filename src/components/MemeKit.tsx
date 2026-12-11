import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { floatY, lerp, spr } from "../lib/anim";

/** Clean editorial impact text (stroke disabled by default). */
export const MemeText: React.FC<{
  text: string;
  size?: number;
  color?: string;
  stroke?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ text, size = 38, color = C.white, stroke = 0, rotate = 0, style }) => (
  <div
    style={{
      fontFamily: FONT.sans,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.05,
      letterSpacing: "-0.03em",
      color,
      textAlign: "center",
      ...(stroke > 0
        ? {
            WebkitTextStroke: `${stroke}px ${C.obsidian}`,
            paintOrder: "stroke fill",
          }
        : {}),
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      ...style,
    }}
  >
    {text}
  </div>
);

/**
 * Editorial Meme Cutout Sticker:
 * Zero borders, high-contrast monochrome editorial grade + optional Devtrine Cyan circle/dot accent + gentle live float.
 */
export const MemeSticker: React.FC<{
  src: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  at?: number;
  until?: number;
  rotate?: number;
  rounded?: number;
  wobble?: boolean;
  monochrome?: boolean;
  backdropCircle?: boolean;
  redDot?: boolean;
  zIndex?: number;
  fit?: "cover" | "contain";
}> = ({
  src,
  x,
  y,
  w = 240,
  h,
  at = 0,
  until,
  rotate = 0,
  rounded = 0,
  wobble = false,
  monochrome = false,
  backdropCircle = false,
  redDot = false,
  zIndex = 24,
  fit = "cover",
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const pop = spr(frame, at, { damping: 14, stiffness: 220 });
  const out = until !== undefined ? lerp(frame, [until - 5, until], [1, 0]) : 1;
  if (out <= 0) return null;

  const tilt = rotate + (wobble ? Math.sin((frame - at) * 0.14) * 1.6 : 0);
  const fy = floatY(frame, 4, 0.09, at * 0.2);
  const boxH = h ?? w;

  return (
    <div
      style={{
        position: "absolute",
        left: Math.round(x - w / 2),
        top: Math.round(y - boxH / 2 + fy),
        width: w,
        height: boxH,
        transform: `scale(${(pop * out).toFixed(4)}) rotate(${tilt.toFixed(2)}deg)`,
        zIndex,
      }}
    >
      {backdropCircle && (
        <div
          style={{
            position: "absolute",
            width: Math.round(w * 0.84),
            height: Math.round(w * 0.84),
            borderRadius: "50%",
            backgroundColor: C.cyan,
            boxShadow: `0 0 42px ${C.cyanGlow}`,
            left: -26,
            top: -26,
            zIndex: 0,
          }}
        />
      )}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: rounded,
          overflow: "hidden",
          boxShadow: "0 28px 60px rgba(0, 0, 0, 0.36)",
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: fit,
            filter: monochrome ? "grayscale(100%) contrast(1.18)" : undefined,
          }}
        />
      </div>
      {redDot && (
        <div
          style={{
            position: "absolute",
            width: 18,
            height: 18,
            borderRadius: "50%",
            backgroundColor: C.cyan,
            boxShadow: `0 0 18px ${C.cyan}`,
            right: -9,
            bottom: -9,
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
};

/** Borderless wide showcase card with soft diffused shadow. */
export const MemeBanner: React.FC<{
  src: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  at?: number;
  until?: number;
  accent?: string;
  tag?: string;
  labels?: { text: string; x: number; y: number; at?: number; color?: string; size?: number; rotate?: number }[];
  zIndex?: number;
}> = ({ src, x = 540, y = 780, w = 880, h = 440, at = 0, until, accent = C.cyan, tag, labels = [], zIndex = 15 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const pop = spr(frame, at, { damping: 14, stiffness: 200 });
  const out = until !== undefined ? lerp(frame, [until - 5, until], [1, 0]) : 1;
  if (out <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `translate(-50%, -50%) scale(${pop * out})`,
        borderRadius: 0,
        overflow: "hidden",
        boxShadow: "0 30px 60px rgba(0, 0, 0, 0.34)",
        background: C.obsidian,
        zIndex,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "grayscale(100%) contrast(1.15)",
          transform: `scale(${1 + Math.max(0, frame - at) * 0.0007})`,
        }}
      />
      {tag && (
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 18,
            background: accent,
            color: C.obsidian,
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: "0.12em",
            padding: "6px 16px",
            borderRadius: 999,
          }}
        >
          {tag}
        </div>
      )}
      {labels.map((l, idx) => {
        const lAt = l.at ?? at + 6;
        if (frame < lAt) return null;
        const lPop = spr(frame, lAt, { damping: 13, stiffness: 220 });
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${l.x}%`,
              top: `${l.y}%`,
              transform: `translate(-50%, -50%) scale(${lPop}) rotate(${l.rotate ?? 0}deg)`,
            }}
          >
            <MemeText text={l.text} size={l.size ?? 44} color={l.color ?? C.white} stroke={0} />
          </div>
        );
      })}
    </div>
  );
};
