import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { easeOut, easeOutBack, easeOutExpo, lerp, rand, spr } from "../lib/anim";

type Variant = "pop" | "slam" | "rise" | "glitch" | "type";

/**
 * Editorial kinetic typography using Devtrine Cyan highlights.
 */
export const KineticText: React.FC<{
  text: string;
  start?: number;
  stagger?: number;
  size?: number;
  color?: string;
  highlight?: string[];
  highlightColor?: string;
  variant?: Variant;
  weight?: number;
  baseWeight?: number;
  highlightWeight?: number;
  align?: "center" | "left";
  lineHeight?: number;
  font?: string;
  italic?: boolean;
  exitAt?: number;
  letterSpacing?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  start = 0,
  stagger = 4,
  size = 84,
  color = C.inkLight,
  highlight = [],
  highlightColor = C.cyan,
  variant = "rise",
  weight = 700,
  baseWeight,
  highlightWeight = 800,
  align = "center",
  lineHeight = 1.02,
  font = FONT.sans,
  italic = false,
  exitAt,
  letterSpacing = -0.04,
  style,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const exit = exitAt !== undefined ? lerp(frame, [exitAt, exitAt + 8], [1, 0], easeOut) : 1;
  const resolvedBaseWeight = baseWeight ?? weight;
  let charCount = 0;

  return (
    <div
      style={{
        fontFamily: font,
        fontWeight: resolvedBaseWeight,
        fontSize: size,
        lineHeight,
        color,
        textAlign: align,
        letterSpacing: `${letterSpacing}em`,
        fontStyle: italic ? "italic" : "normal",
        opacity: exit,
        transform: exit < 0.999 ? `translateY(${Math.round((1 - exit) * -24)}px)` : undefined,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const d = start + i * stagger;
        const s = spr(frame, d, variant === "slam" ? { damping: 15, stiffness: 280 } : { damping: 14, stiffness: 215 });
        const settled = Math.abs(1 - s) < 0.002 && frame > d + 18;
        const cleanW = w.replace(/[?!.,…:]/g, "");
        const isHi = highlight.some((h) => h.replace(/[?!.,…:]/g, "") === cleanW);
        let transform: string | undefined;
        let opacity = 1;
        let filter: string | undefined;
        let content: React.ReactNode = w;

        if (variant === "pop") {
          const sc = 0.88 + 0.12 * s;
          transform = settled ? undefined : `scale(${sc.toFixed(4)})`;
          opacity = frame >= d ? lerp(frame, [d, d + 4], [0, 1], easeOut) : 0;
        } else if (variant === "slam") {
          const sc = lerp(frame, [d, d + 6], [1.75, 1], easeOut);
          transform = sc === 1 ? undefined : `scale(${sc.toFixed(4)})`;
          opacity = lerp(frame, [d, d + 3], [0, 1]);
        } else if (variant === "rise") {
          transform = settled ? undefined : `translateY(${Math.round((1 - s) * size * 1.05)}px)`;
          opacity = frame >= d ? 1 : 0;
        } else if (variant === "glitch") {
          const g = frame - d;
          const j = g >= 0 && g < 10 ? (rand(frame + i * 9) * 2 - 1) * 14 * (1 - g / 10) : 0;
          transform = j === 0 ? undefined : `translateX(${Math.round(j)}px)`;
          opacity = g >= 0 ? (g < 6 && rand(frame * 3 + i) < 0.3 ? 0.2 : 1) : 0;
          if (g >= 0 && g < 10) filter = `drop-shadow(${-j * 0.5}px 0 0 ${C.cyan})`;
        } else if (variant === "type") {
          const visible = Math.max(0, Math.floor((frame - start) / 1.4) - charCount);
          content = w.slice(0, visible);
          opacity = visible > 0 ? 1 : 0;
        }
        charCount += w.length + 1;

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: variant === "rise" ? "hidden" : "visible",
              verticalAlign: "top",
              padding: "0 0.09em",
              position: "relative",
            }}
          >
            <span
              style={{
                display: "inline-block",
                position: "relative",
                color: isHi ? highlightColor : color,
                fontWeight: isHi ? highlightWeight : resolvedBaseWeight,
                transform,
                opacity,
                filter,
                transformOrigin: "50% 70%",
              }}
            >
              {content}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Sleek borderless editorial pill. */
export const Pill: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  at?: number;
  size?: number;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  text,
  bg = C.inkLight,
  color = C.paperLight,
  at = 0,
  size = 22,
  icon,
  style,
}) => {
  const frame = useCurrentFrame();
  const s = spr(frame, at, { damping: 14, stiffness: 220 });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.35,
        background: bg,
        color,
        fontFamily: FONT.mono,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: "0.14em",
        padding: `${size * 0.38}px ${size * 0.85}px`,
        borderRadius: 999,
        transform: `scale(${s})`,
        opacity: frame >= at ? 1 : 0,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {icon && <span style={{ display: "inline-flex", alignItems: "center" }}>{icon}</span>}
      <span>{text}</span>
    </div>
  );
};

/**
 * Swiss Editorial Chapter Header — tracked mono kicker + animated 1px cyan rule + larger 74px title.
 */
export const Header: React.FC<{
  kicker?: string;
  title: string;
  highlight?: string[];
  at?: number;
  pills?: { text: string; bg?: string; color?: string; icon?: React.ReactNode }[];
  tone?: "light" | "dark" | "sepia";
  align?: "left" | "center";
  exitAt?: number;
}> = ({ kicker, title, highlight = [], at = 0, pills = [], tone = "light", align = "left", exitAt }) => {
  const frame = useCurrentFrame();
  const kickerChars = Math.max(0, Math.floor((frame - at) * 1.8));
  const ink = tone === "dark" ? C.inkDark : C.inkLight;
  const muted = tone === "dark" ? C.mutedDark : C.mutedLight;
  const hiColor = tone === "dark" ? C.cyanLight : C.cyanDeep;
  const ruleProgress = lerp(frame, [at + 2, at + 16], [0, 1], easeOutExpo);
  const exit = exitAt !== undefined ? lerp(frame, [exitAt, exitAt + 8], [1, 0]) : 1;

  return (
    <div
      style={{
        position: "absolute",
        top: kicker ? 118 : 145,
        left: 72,
        right: 72,
        textAlign: align,
        opacity: exit,
        transform: exit < 0.999 ? `translateY(${Math.round((1 - exit) * -32)}px)` : undefined,
      }}
    >
      {kicker && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: align === "center" ? "center" : "flex-start",
            gap: 12,
            marginBottom: 10,
            height: 26,
          }}
        >
          <span
            style={{
              width: 28,
              height: 1.5,
              backgroundColor: hiColor,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <div
            style={{
              fontFamily: FONT.mono,
              fontWeight: 600,
              fontSize: 18,
              letterSpacing: "0.22em",
              color: muted,
              textTransform: "uppercase",
            }}
          >
            {kicker.slice(0, kickerChars)}
          </div>
        </div>
      )}
      <KineticText
        text={title}
        start={at + 4}
        stagger={3}
        size={74}
        variant="rise"
        color={ink}
        align={align}
        highlight={highlight}
        highlightColor={hiColor}
        font={FONT.sans}
        baseWeight={500}
        highlightWeight={900}
        letterSpacing={-0.045}
        style={{ marginLeft: align === "left" ? "-0.08em" : 0 }}
      />
      <div
        style={{
          marginTop: 14,
          height: 1,
          width: `${Math.round(ruleProgress * 100)}%`,
          background: `linear-gradient(90deg, ${hiColor}, transparent 75%)`,
          opacity: 0.65,
        }}
      />
      {pills.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 16,
            justifyContent: align === "center" ? "center" : "flex-start",
          }}
        >
          {pills.map((p, i) => (
            <Pill key={p.text} text={p.text} bg={p.bg} color={p.color} icon={p.icon} at={at + 12 + i * 4} />
          ))}
        </div>
      )}
    </div>
  );
};

/** Callout label with 1px hairline leader. */
export const Callout: React.FC<{ text: string; x: number; y: number; tx: number; ty: number; at?: number; bg?: string; color?: string }> = ({
  text,
  x,
  y,
  tx,
  ty,
  at = 0,
  bg = C.inkLight,
  color = C.paperLight,
}) => {
  const frame = useCurrentFrame();
  const line = lerp(frame, [at, at + 8], [0, 1], easeOut);
  const s = spr(frame, at + 6, { damping: 14, stiffness: 220 });
  if (frame < at) return null;
  return (
    <>
      <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={1080} height={1920}>
        <line x1={tx} y1={ty} x2={tx + (x - tx) * line} y2={ty + (y - ty) * line} stroke={C.cyan} strokeWidth={1} />
        <circle cx={tx} cy={ty} r={5} fill={C.cyan} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${s})`,
          background: bg,
          color,
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: "0.12em",
          padding: "8px 20px",
          borderRadius: 999,
          border: `1px solid ${C.hairlineLight}`,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </>
  );
};

/** Clean editorial speech pill with 1px hairline border. */
export const SpeechBubble: React.FC<{ text: string; x: number; y: number; at: number; until?: number; tail?: "left" | "right"; size?: number; bg?: string; color?: string }> = ({
  text,
  x,
  y,
  at,
  until,
  tail = "left",
  size = 34,
  bg = C.paperLight,
  color = C.inkLight,
}) => {
  const frame = useCurrentFrame();
  const s = spr(frame, at, { damping: 14, stiffness: 220 });
  const out = until !== undefined ? lerp(frame, [until, until + 6], [1, 0]) : 1;
  if (frame < at || out <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -100%) scale(${s * out})`,
        transformOrigin: tail === "left" ? "15% 120%" : "85% 120%",
        background: bg,
        color,
        border: `1px solid ${C.hairlineLight}`,
        borderRadius: 999,
        padding: "14px 28px",
        fontFamily: FONT.sans,
        fontWeight: 700,
        fontSize: size,
        whiteSpace: "nowrap",
        boxShadow: "0 16px 36px rgba(0, 0, 0, 0.14)",
      }}
    >
      {text}
    </div>
  );
};

export const popIn = (frame: number, at: number) => ({
  transform: `scale(${spr(frame, at, { damping: 13, stiffness: 200 })})`,
  opacity: frame >= at ? 1 : 0,
});

export { easeOutBack };
