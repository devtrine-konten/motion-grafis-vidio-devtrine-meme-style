import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, W } from "../theme";
import { easeOut, easeOutExpo, floatY, lerp, spr } from "../lib/anim";

/**
 * Devtrine Cyan focal anchor (circle or rectangle) with optional 1px hairline frame
 * and subtle breathing animation.
 */
export const RedAnchor: React.FC<{
  shape?: "circle" | "rect";
  size?: number;
  w?: number;
  h?: number;
  x?: number;
  y?: number;
  at?: number;
  framed?: boolean;
  color?: string;
  zIndex?: number;
  children?: React.ReactNode;
}> = ({
  shape = "circle",
  size = 360,
  w,
  h,
  x = 540,
  y = 700,
  at = 0,
  framed = false,
  color = C.cyan,
  zIndex = 12,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = spr(frame, at, { damping: 14, stiffness: 190 });
  const breathe = 1 + Math.sin(frame * 0.06) * 0.015;
  const boxW = shape === "circle" ? size : (w ?? size);
  const boxH = shape === "circle" ? size : (h ?? size);
  const radius = shape === "circle" ? "50%" : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: boxW,
        height: boxH,
        transform: `translate(-50%, -50%) scale(${(s * breathe).toFixed(4)})`,
        zIndex,
      }}
    >
      {framed && (
        <div
          style={{
            position: "absolute",
            inset: -16,
            borderRadius: radius,
            border: `1px solid rgba(12, 192, 223, 0.52)`,
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: radius,
          backgroundColor: color,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 24px 68px ${C.cyanGlow}`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Animated Real Project Showcase Frame:
 * Borderless (1px cyan hairline edge), 3D entrance, continuous subtle float & parallax,
 * Ken Burns zoom, diagonal cyan light sheen on entry, and pulsing live cyan tag.
 */
export const ProjectShowcase: React.FC<{
  src: string;
  label?: string;
  labelPos?: "top-left" | "bottom-left";
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  at?: number;
  tiltDeg?: number;
  dark?: boolean;
  zoom?: boolean;
  fit?: "cover" | "contain";
  zIndex?: number;
  children?: React.ReactNode;
}> = ({
  src,
  label,
  labelPos = "top-left",
  x = 540,
  y = 560,
  w = 900,
  h = 460,
  at = 0,
  tiltDeg = 0,
  dark = true,
  zoom = true,
  fit = "cover",
  zIndex = 16,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;

  const p = spr(frame, at, { damping: 14, stiffness: 185 });
  const elapsed = Math.max(0, frame - at);
  const floatOffset = floatY(frame, 6, 0.065, at * 0.1);
  const rotY = Math.sin(frame * 0.045) * 2.2;
  const rotX = (1 - p) * 10;
  const enterY = (1 - p) * 44;
  const sc = 0.9 + 0.1 * p;
  const kenBurns = zoom ? 1 + Math.min(0.075, elapsed * 0.00035) : 1;
  const sheen = lerp(frame, [at + 4, at + 26], [-35, 135], easeOutExpo);
  const dotPulse = 0.55 + 0.45 * Math.sin(frame * 0.18);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + floatOffset,
        width: w,
        height: h,
        transform: `translate(-50%, -50%) perspective(1200px) translateY(${enterY.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotate(${tiltDeg}deg) scale(${sc.toFixed(4)})`,
        borderRadius: 0,
        overflow: "hidden",
        border: `1px solid ${dark ? "rgba(12, 192, 223, 0.28)" : "rgba(8, 145, 178, 0.24)"}`,
        backgroundColor: dark ? C.obsidianSoft : C.white,
        boxShadow: dark
          ? "0 32px 72px rgba(0, 0, 0, 0.58), 0 0 42px rgba(12, 192, 223, 0.14)"
          : "0 28px 64px rgba(11, 11, 11, 0.18)",
        zIndex,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          transform: `scale(${kenBurns.toFixed(4)})`,
        }}
      />

      {children}

      {/* Diagonal Cyan Sheen Sweep on Entrance */}
      {frame >= at + 4 && frame <= at + 28 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(115deg, transparent ${sheen - 18}%, rgba(94, 225, 230, 0.28) ${sheen}%, transparent ${sheen + 18}%)`,
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
      )}

      {/* Minimal Live Tag */}
      {label && (
        <div
          style={{
            position: "absolute",
            ...(labelPos === "bottom-left" ? { bottom: 14, left: 16 } : { top: 14, left: 16 }),
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "rgba(7, 7, 7, 0.78)",
            backdropFilter: "blur(6px)",
            padding: "6px 14px",
            borderRadius: 999,
            border: "1px solid rgba(12, 192, 223, 0.35)",
            zIndex: 5,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: C.cyanLight,
              opacity: dotPulse,
            }}
          />
          <span
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.14em",
              color: C.white,
              textTransform: "uppercase",
            }}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Animated Cyan Data Flow Packets gliding along a straight line or quadratic curve.
 */
export const FlowPacket: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx?: number;
  cy?: number;
  count?: number;
  speed?: number;
  color?: string;
  at?: number;
  size?: number;
  zIndex?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  count = 3,
  speed = 0.028,
  color = C.cyanLight,
  at = 0,
  size = 5.5,
  zIndex = 15,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;

  const qx = cx ?? (x1 + x2) / 2;
  const qy = cy ?? (y1 + y2) / 2;

  return (
    <svg width={W} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}>
      {Array.from({ length: count }, (_, idx) => {
        const t = (frame * speed + idx / count) % 1;
        const inv = 1 - t;
        const px = inv * inv * x1 + 2 * inv * t * qx + t * t * x2;
        const py = inv * inv * y1 + 2 * inv * t * qy + t * t * y2;
        const edgeFade = Math.sin(t * Math.PI);
        return (
          <g key={idx} opacity={edgeFade}>
            <circle cx={px} cy={py} r={size * 2.1} fill={color} opacity={0.22} />
            <circle cx={px} cy={py} r={size} fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Sleek borderless capsule pill with soft diffused shadow.
 * Accent uses Devtrine Cyan (#0CC0DF) with crisp dark ink (#070707).
 */
export const EditorialPill: React.FC<{
  text: string;
  subtext?: string;
  dark?: boolean;
  accent?: boolean;
  at?: number;
  icon?: React.ReactNode;
  x?: number;
  y?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  subtext,
  dark = true,
  accent = false,
  at = 0,
  icon,
  x,
  y,
  style,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = spr(frame, at, { damping: 14, stiffness: 220 });
  const bg = accent ? C.cyan : dark ? C.inkLight : C.paperLight;
  const fg = accent ? C.obsidian : dark ? C.paperLight : C.inkLight;

  const posStyle: React.CSSProperties =
    x !== undefined && y !== undefined
      ? {
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${s.toFixed(4)})`,
        }
      : {
          transform: `scale(${s.toFixed(4)})`,
        };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        backgroundColor: bg,
        color: fg,
        borderRadius: 999,
        padding: subtext ? "16px 34px" : "16px 36px",
        boxShadow: accent
          ? `0 20px 44px ${C.cyanGlow}`
          : "0 20px 44px rgba(0, 0, 0, 0.24)",
        whiteSpace: "nowrap",
        zIndex: 22,
        ...posStyle,
        ...style,
      }}
    >
      {icon && <span style={{ display: "inline-flex", alignItems: "center" }}>{icon}</span>}
      <span
        style={{
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: "-0.025em",
        }}
      >
        {text}
      </span>
      {subtext && (
        <span
          style={{
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "0.14em",
            opacity: 0.78,
            marginLeft: 6,
          }}
        >
          {subtext}
        </span>
      )}
    </div>
  );
};

/**
 * Dramatic light-on-dark / dark-on-light contrast strip with smooth clipPath wipe.
 */
export const EditorialStrip: React.FC<{
  bg?: string;
  direction?: "horizontal" | "vertical";
  at?: number;
  top?: number;
  bottom?: number;
  left?: number;
  width?: number;
  height?: number;
  zIndex?: number;
  children?: React.ReactNode;
}> = ({
  bg = C.paperLight,
  direction = "horizontal",
  at = 0,
  top = 0,
  bottom,
  left = 0,
  width = W,
  height,
  zIndex = 14,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = lerp(frame, [at, at + 12], [0, 1], easeOut);
  const insetPct = ((1 - p) * 50).toFixed(2);
  const clipPath =
    direction === "horizontal"
      ? `inset(0% ${insetPct}% 0% ${insetPct}%)`
      : `inset(${insetPct}% 0% ${insetPct}% 0%)`;

  return (
    <div
      style={{
        position: "absolute",
        top,
        bottom,
        left,
        width,
        height,
        backgroundColor: bg,
        clipPath,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        zIndex,
      }}
    >
      {children}
    </div>
  );
};

/**
 * 1px hairline circular orbit SVG centered at (cx, cy).
 */
export const HairlineOrbit: React.FC<{
  radius?: number;
  stroke?: string;
  cx?: number;
  cy?: number;
  at?: number;
  zIndex?: number;
}> = ({
  radius = 245,
  stroke = "rgba(12, 192, 223, 0.28)",
  cx = 540,
  cy = 770,
  at = 0,
  zIndex = 10,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = lerp(frame, [at, at + 18], [0, 1], easeOut);
  const circ = 2 * Math.PI * radius;

  return (
    <svg
      width={W}
      height={1920}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={stroke}
        strokeWidth={1}
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - p)}
      />
    </svg>
  );
};

/** Minimalist Pushpin (kept for compatibility). */
export const RedPushpin: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 32, style }) => (
  <svg width={size} height={size} viewBox="-16 -16 32 32" style={{ overflow: "visible", pointerEvents: "none", ...style }}>
    <circle cx={0} cy={0} r={8} fill={C.cyan} />
  </svg>
);

/** Minimalist Editorial Card (1px hairline, zero pushpin, zero macOS window bar). */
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
  x = 540,
  y = 720,
  w = 960,
  h = 630,
  at = 0,
  until,
  bg,
  dark = false,
  rotate = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const pop = spr(frame, at, { damping: 15, stiffness: 200 });
  const out = until !== undefined ? lerp(frame, [until - 6, until], [1, 0]) : 1;
  if (out <= 0) return null;

  const scaleVal = (0.94 + 0.06 * pop) * out;
  const cardBackground = bg ?? (dark ? C.obsidianSoft : C.white);
  const hairline = dark ? C.hairlineDark : C.hairlineLight;

  return (
    <div
      style={{
        position: "absolute",
        left: Math.round(x - w / 2),
        top: Math.round(y - h / 2),
        width: w,
        height: h,
        transform: `scale(${scaleVal.toFixed(4)}) rotate(${rotate}deg)`,
        background: cardBackground,
        border: `1px solid ${hairline}`,
        padding: "36px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 18,
      }}
    >
      {badge && (
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 24,
            fontFamily: FONT.mono,
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: "0.18em",
            color: dark ? C.mutedDark : C.mutedLight,
            textTransform: "uppercase",
          }}
        >
          {badge}
        </div>
      )}
      {title && (
        <div
          style={{
            fontFamily: FONT.sans,
            fontWeight: 800,
            fontSize: 28,
            color: dark ? C.inkDark : C.inkLight,
            marginBottom: 14,
          }}
        >
          {title}
        </div>
      )}
      <div style={{ width: "100%", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {children}
      </div>
    </div>
  );
};
