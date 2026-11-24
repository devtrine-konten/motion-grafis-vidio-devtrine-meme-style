import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, rand, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { IconCheck, IconUserPlus } from "../components/Icons";
import { KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  ang: (i / 18) * Math.PI * 2,
  dist: 170 + rand(i * 5) * 280,
  col: [C.agBlueBright, C.agRed, C.agAmber, C.agGreen][i % 4],
  rot: rand(i * 9) * 360,
}));

export const Scene11DevtrineOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const shkOutro = shake(frame, 8, 12, 8);
  const camScale = keys(frame, [0, 74, 141], [1, 1.03, 1.05]);

  const logoPop = spr(frame, 6, { damping: 10, stiffness: 175 });
  const ctaPop = spr(frame, 26, { damping: 10, stiffness: 190 });
  const btnPress = frame >= 74 && frame < 84 ? 0.9 : 1;
  const bounceY = Math.abs(Math.sin(frame * 0.22)) * -15;

  return (
    <Background variant="luaNight" drift={1.0}>
      <Camera scale={camScale} x={shkOutro.x} y={shkOutro.y} focusX={540} focusY={780}>
        {/* 4-Color Google Antigravity Prismatic Confetti Burst on Follow Click (f >= 74) */}
        {CONFETTI.map((c, i) => {
          const burst = spr(frame, 74, { damping: 12, stiffness: 130 });
          const dist = burst * c.dist;
          const x = 540 + Math.cos(c.ang) * dist;
          const y = 760 + Math.sin(c.ang) * dist + (frame > 78 ? (frame - 78) * 4 : 0);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 14,
                height: 14,
                background: c.col,
                border: `2px solid ${C.charcoal}`,
                borderRadius: i % 2 === 0 ? "50%" : 3,
                transform: `translate(-50%, -50%) rotate(${c.rot + frame * 4}deg) scale(${frame >= 74 ? 1 : 0})`,
                opacity: frame >= 74 ? 1 : 0,
              }}
            />
          );
        })}

        {/* Top Kinetic Headline */}
        <div style={{ position: "absolute", top: 155, left: 80, right: 80, textAlign: "center" }}>
          <KineticText
            text="UPDATE TECH & AI?"
            start={8}
            stagger={3}
            size={64}
            color={C.white}
            variant="pop"
            highlight={["TECH", "AI?"]}
            highlightColor={C.agBlue}
          />
        </div>

        {/* Center Hero Devtrine Mascot */}
        <DevtrineMascot
          x={540}
          y={620 + bounceY}
          size={190 * logoPop}
          expression={
            frame < 40 ? "salute" : frame < 74 ? "amazed" : frame < 110 ? "proud" : "happy"
          }
          headband
          blush
          blink={autoBlink(frame, 16)}
          lookY={frame >= 40 && frame < 74 ? 0.35 : 0}
          frame={frame}
          shadow
        />

        {/* White Devtrine Studio Brand Card */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 965,
            transform: `translate(-50%, -50%) scale(${ctaPop})`,
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: C.white,
            borderRadius: 26,
            padding: "14px 30px",
            zIndex: 35,
          }}
        >
          <Img
            src={staticFile("images/devtrine-logo-removebg.png")}
            style={{ width: 58, height: 58, objectFit: "contain" }}
          />
          <div
            style={{
              fontFamily: FONT.sans,
              fontWeight: 900,
              fontSize: 40,
              color: C.charcoal,
              lineHeight: 1.05,
              whiteSpace: "nowrap",
            }}
          >
            DEVTRINE STUDIO
          </div>
        </div>

        {/* Interactive Antigravity Blue -> Emerald FOLLOW -> FOLLOWED! CTA Button */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 1120,
            transform: `translate(-50%, -50%) scale(${ctaPop * btnPress})`,
            background: frame >= 74 ? C.agBlueBright : C.agBlue,
            color: C.white,
            border: `5px solid ${C.agDeep}`,
            borderRadius: 999,
            padding: "16px 40px",
            fontFamily: FONT.sans,
            fontWeight: 900,
            fontSize: 33,
            whiteSpace: "nowrap",
            boxShadow: `8px 8px 0 ${C.agSky}`,
            display: "flex",
            alignItems: "center",
            gap: 14,
            zIndex: 35,
          }}
        >
          {frame >= 74 ? (
            <>
              <IconCheck size={32} color={C.white} />
              <span>FOLLOWED!</span>
            </>
          ) : (
            <>
              <IconUserPlus size={32} color={C.white} />
              <span>FOLLOW</span>
            </>
          )}
        </div>

      </Camera>

      <Flash at={4} color={C.agIce} max={0.22} />

      <Subtitles
        cues={[
          {
            from: 4,
            to: 136,
            text: "Follow Devtrine Studio untuk update teknologi, programming, dan AI lainnya!",
            hi: ["Follow", "Devtrine", "Studio", "AI"],
          },
        ]}
      />

      <Sfx name="shimmer" at={8} volume={0.6} duration={48} />
      <Sfx name="meme_click" at={74} volume={0.9} />
      <Sfx name="confetti" at={76} volume={0.75} />
    </Background>
  );
};
