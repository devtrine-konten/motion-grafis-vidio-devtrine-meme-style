import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, keys, lerp, rand, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { IconCheck, IconUserPlus } from "../components/Icons";
import { KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const MICRO_DOTS = Array.from({ length: 18 }, (_, i) => ({
  ang: (i / 18) * Math.PI * 2,
  dist: 170 + rand(i * 5) * 280,
  col: i % 2 === 0 ? C.cyanLight : C.paperLight,
  size: i % 3 === 0 ? 11 : 7,
}));

export const Scene09DevtrineOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const shkOutro = shake(frame, 6, 8, 8);
  const camScale = keys(frame, [0, 50, 112], [1, 1.03, 1.055]);

  const logoPop = spr(frame, 4, { damping: 14, stiffness: 190 });
  const ctaPop = spr(frame, 18, { damping: 14, stiffness: 210 });
  const isFollowed = frame >= 50;
  const btnPress = frame >= 48 && frame < 55 ? 0.94 : 1;
  const bounceY = Math.abs(Math.sin(frame * 0.22)) * -15;

  const cursorX = lerp(frame, [20, 46], [790, 625], easeOut);
  const cursorY = lerp(frame, [20, 46], [1280, 1085], easeOut);
  const cursorOpacity = frame >= 20 ? lerp(frame, [70, 95], [1, 0]) : 0;
  const cursorScale = frame >= 48 && frame < 55 ? 0.84 : 1;

  const shockR = isFollowed ? lerp(frame, [50, 82], [90, 480], easeOut) : 0;
  const shockOp = isFollowed ? lerp(frame, [50, 82], [0.65, 0]) : 0;

  return (
    <Background variant="editorialDark" drift={1.0} watermark="DEVTRINE" codeLabel="FOLLOW · 2026" showGrid={false}>
      <Camera scale={camScale} x={shkOutro.x} y={shkOutro.y} focusX={540} focusY={740}>
        {/* Animated Concentric Devtrine Cyan 1px Radar Rings */}
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
        >
          {[250, 370, 490].map((r, idx) => {
            const pulse = 1 + Math.sin(frame * 0.06 + idx * 1.2) * 0.025;
            return (
              <circle
                key={r}
                cx={540}
                cy={685}
                r={r * pulse}
                fill="none"
                stroke="rgba(12, 192, 223, 0.22)"
                strokeWidth={1}
                strokeDasharray={idx === 1 ? "12 16" : undefined}
                transform={`rotate(${frame * (idx % 2 === 0 ? 0.3 : -0.25)}, 540, 685)`}
              />
            );
          })}
          {shockOp > 0 && (
            <circle cx={540} cy={1060} r={shockR} fill="none" stroke={C.cyanLight} strokeWidth={2} opacity={shockOp} />
          )}
        </svg>

        {/* Minimal Borderless Cyan + White Micro-Dots Burst on Click */}
        {MICRO_DOTS.map((d, i) => {
          const burst = spr(frame, 50, { damping: 14, stiffness: 150 });
          const dist = burst * d.dist;
          const x = 540 + Math.cos(d.ang) * dist;
          const y = 1060 + Math.sin(d.ang) * dist;
          const fade = frame >= 50 ? lerp(frame, [72, 102], [1, 0]) : 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: d.size,
                height: d.size,
                borderRadius: "50%",
                backgroundColor: d.col,
                transform: "translate(-50%, -50%)",
                opacity: fade,
                zIndex: 20,
              }}
            />
          );
        })}

        {/* Top Kinetic Line */}
        <div
          style={{
            position: "absolute",
            top: 265,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
          }}
        >
          <KineticText
            text="Konten Tech & AI?"
            start={6}
            stagger={4}
            size={78}
            baseWeight={400}
            highlightWeight={900}
            color="rgba(247, 248, 249, 0.8)"
            highlight={["Tech", "AI?"]}
            highlightColor={C.cyan}
            variant="rise"
            letterSpacing={-0.04}
          />
        </div>

        {/* Hero Animated Devtrine Mascot */}
        <div style={{ position: "relative", zIndex: 26 }}>
          <DevtrineMascot
            x={540}
            y={605 + bounceY}
            size={156 * logoPop}
            expression={frame < 30 ? "salute" : frame < 50 ? "amazed" : frame < 85 ? "proud" : "happy"}
            blush
            blink={autoBlink(frame, 16)}
            lookY={frame >= 30 && frame < 50 ? 0.35 : 0}
            frame={frame}
            shadow
          />
        </div>

        {/* Wordmark */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 875,
            transform: `translate(-50%, -50%) scale(${logoPop})`,
            fontFamily: FONT.sans,
            fontWeight: 800,
            fontSize: 78,
            letterSpacing: "-0.045em",
            color: C.white,
            lineHeight: 1,
            whiteSpace: "nowrap",
            zIndex: 25,
          }}
        >
          devtrine studio
        </div>

        {/* Large Borderless FOLLOW -> FOLLOWED Capsule */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1060,
            transform: `translate(-50%, -50%) scale(${(ctaPop * btnPress).toFixed(4)})`,
            backgroundColor: isFollowed ? C.cyan : C.paperLight,
            color: C.obsidian,
            borderRadius: 999,
            padding: "22px 58px",
            fontFamily: FONT.sans,
            fontWeight: 900,
            fontSize: 38,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            boxShadow: isFollowed
              ? `0 22px 60px ${C.cyanGlow}`
              : "0 20px 50px rgba(255, 255, 255, 0.14)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 35,
          }}
        >
          {isFollowed ? (
            <>
              <IconCheck size={34} color={C.obsidian} strokeWidth={2.2} />
              <span>FOLLOWED</span>
            </>
          ) : (
            <>
              <IconUserPlus size={32} color={C.obsidian} strokeWidth={1.8} />
              <span>FOLLOW</span>
            </>
          )}
        </div>

        {/* Minimalist Pointer Cursor */}
        {cursorOpacity > 0 && (
          <svg
            width={46}
            height={46}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              transform: `translate(-20%, -20%) scale(${cursorScale})`,
              opacity: cursorOpacity,
              pointerEvents: "none",
              zIndex: 45,
              filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.45))",
            }}
          >
            <path
              d="M4 2L20 11L12.5 13.5L10 21L4 2Z"
              fill={C.white}
              stroke={C.obsidian}
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
          </svg>
        )}
      </Camera>

      <Flash at={4} color={C.cyan} max={0.14} />

      <Subtitles
        tone="dark"
        cues={[
          {
            from: 6,
            to: 90,
            text: "Follow Devtrine Studio untuk konten teknologi lainnya!",
            hi: ["Follow", "Devtrine", "Studio", "teknologi"],
          },
        ]}
      />

      <Sfx name="shimmer" at={6} volume={0.6} duration={42} />
      <Sfx name="meme_click" at={50} volume={0.9} />
      <Sfx name="confetti" at={52} volume={0.75} />
    </Background>
  );
};
