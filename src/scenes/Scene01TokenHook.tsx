import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOutBack, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconArrowRight, IconFlame, IconSparkles } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene01TokenHook: React.FC = () => {
  const frame = useCurrentFrame();
  const isBoros = frame >= 136;

  const mascotX = keys(frame, [0, 128, 146, 236], [540, 540, 360, 380]);
  const jumpUp = lerp(frame, [0, 18], [1560, 1245], easeOutBack);
  const hop =
    frame >= 136 && frame < 154 ? Math.sin(((frame - 136) / 18) * Math.PI) * -32 : 0;
  const flipRot = frame < 18 ? lerp(frame, [0, 18], [360, 0]) : Math.sin(frame * 0.14) * 5;

  const shk1 = shake(frame, 28, 10, 8);
  const shk2 = shake(frame, 136, 16, 11);
  const camScale = keys(frame, [0, 24, 120, 136, 154, 236], [1, 1.04, 1.02, 1.08, 1.03, 1.05]);

  const leftPop = spr(frame, 24, { damping: 11, stiffness: 210 });
  const arrowPop = spr(frame, 90, { damping: 12, stiffness: 190 });
  const rightPop = spr(frame, isBoros ? 136 : 98, { damping: 10, stiffness: 220 });
  const quotaPct = isBoros ? Math.round(lerp(frame, [136, 182], [100, 14])) : 100;
  const pulse = 1 + Math.sin(frame * 0.22) * 0.03;

  return (
    <Background variant="voxPaper" drift={1.0}>
      <Camera scale={camScale} x={shk1.x + shk2.x} y={shk1.y + shk2.y} focusX={540} focusY={740}>
        <Header
          kicker="AI TECH AUDIT · ANTIGRAVITY"
          title="Antigravity Boros Token?!"
          highlight={["Antigravity", "Boros", "Token?!"]}
        />

        <ExplainCard at={10} w={960} h={610} y={725} tape>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              padding: "0 20px",
            }}
          >
            {/* Left: Official Google Antigravity Card */}
            <div
              style={{
                width: 350,
                height: 390,
                background: "#FFFFFF",
                border: "2px solid rgba(66, 133, 244, 0.24)",
                borderRadius: 28,
                padding: 24,
                boxShadow: "0 20px 42px rgba(15, 23, 42, 0.10)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                transform: `scale(${leftPop}) rotate(${Math.sin(frame * 0.1) * 2}deg)`,
              }}
            >
              <Img
                src={staticFile("image-vidio/antigravity/antigravity-logo.png")}
                style={{
                  width: 205,
                  height: 205,
                  objectFit: "contain",
                  filter: "drop-shadow(0 14px 24px rgba(66,133,244,0.24))",
                }}
              />
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 40,
                  color: C.agDeep,
                  letterSpacing: "-0.04em",
                }}
              >
                ANTIGRAVITY
              </div>
            </div>

            {/* Center Arrow */}
            <div style={{ transform: `scale(${arrowPop})` }}>
              <IconArrowRight size={62} color={C.agBlueBright} />
            </div>

            {/* Right: AI Quota Pool 100% -> Plunging 14% Obsidian Alert */}
            <div
              style={{
                width: 350,
                height: 390,
                background: isBoros ? C.agDeep : C.agBlue,
                borderRadius: 28,
                border: isBoros ? `3.5px solid ${C.red}` : "2px solid rgba(56,189,248,0.45)",
                padding: 24,
                boxShadow: isBoros
                  ? "0 26px 52px rgba(225, 29, 72, 0.34)"
                  : "0 24px 48px rgba(37, 99, 235, 0.30)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                transform: `scale(${rightPop * (isBoros ? pulse : 1)})`,
              }}
            >
              {!isBoros ? (
                <>
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontWeight: 900,
                      fontSize: 44,
                      color: C.white,
                      letterSpacing: "-0.03em",
                      textAlign: "center",
                    }}
                  >
                    KUOTA AI 100%
                  </div>
                </>
              ) : (
                <>
                  <IconFlame size={88} color={C.red} />
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 58,
                      color: "#FB7185",
                      lineHeight: 1,
                    }}
                  >
                    {quotaPct}%
                  </div>
                  <div
                    style={{
                      width: "86%",
                      height: 14,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${quotaPct}%`,
                        height: "100%",
                        background: C.red,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      background: C.red,
                      color: C.white,
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 20,
                      padding: "6px 16px",
                      borderRadius: 999,
                    }}
                  >
                    TOKEN BOROS?!
                  </div>
                </>
              )}
            </div>
          </div>
        </ExplainCard>

        {/* Single tasteful meme on hook reaction */}
        <MemeSticker src="memes/yare_yare.jpg" x={865} y={1245} w={255} h={250} at={136} rotate={4} />

        <DevtrineMascot
          x={mascotX}
          y={jumpUp + hop + Math.sin(frame * 0.16) * 7}
          size={156}
          expression={
            frame < 40 ? "happy" : frame < 136 ? "curious" : frame < 180 ? "shocked" : "panic"
          }
          tears={frame >= 180 ? 1 : 0}
          blink={autoBlink(frame, 8)}
          rotate={flipRot}
          lookX={frame < 40 ? 0 : frame < 136 ? -0.35 : 0.45}
          lookY={frame < 40 ? 0 : -0.35}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={136} color={C.red} max={0.28} />

      <Subtitles
        cues={[
          { from: 2, to: 25, text: "Guys!", hi: ["Guys!"] },
          {
            from: 28,
            to: 132,
            text: "Pengguna Google Antigravity lagi ramai membahas satu masalah:",
            hi: ["Google", "Antigravity"],
          },
          {
            from: 136,
            to: 232,
            text: "kuota AI tiba-tiba terasa jauh lebih boros!",
            hi: ["kuota", "AI", "boros!"],
          },
        ]}
      />

      <Sfx name="pop" at={6} volume={0.85} />
      <Sfx name="vine_boom" at={28} volume={0.85} />
      <Sfx name="what_meme" at={134} volume={0.85} duration={32} />
      <Sfx name="thud" at={142} volume={0.9} duration={36} />
    </Background>
  );
};
