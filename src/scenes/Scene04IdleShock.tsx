import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconArrowRight, IconPause } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene04IdleShock: React.FC = () => {
  const frame = useCurrentFrame();
  const isStamp = frame >= 74;

  const shk = shake(frame, 74, 16, 10);
  const camScale = keys(frame, [0, 24, 74, 92, 114], [1, 1.04, 1.09, 1.04, 1.06]);

  const card1Pop = spr(frame, 10, { damping: 11, stiffness: 210 });
  const card2Pop = spr(frame, 42, { damping: 11, stiffness: 215 });
  const stampPop = spr(frame, 74, { damping: 9, stiffness: 250 });

  const tokens = Math.round(lerp(frame, [24, 114], [142880, 228450]));

  return (
    <Background variant="voxPaper" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header
          title="Nggak Dipakai, Kuota Jalan?!"
          highlight={["Nggak", "Dipakai,", "Jalan?!"]}
        />

        <ExplainCard at={4} w={960} h={610} y={725} tape>
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
            }}
          >
            {/* Left: App Idle 0 Prompts */}
            <div
              style={{
                width: 350,
                height: 380,
                background: "#FFFFFF",
                border: "2px solid rgba(66, 133, 244, 0.24)",
                borderRadius: 26,
                padding: 24,
                boxShadow: "0 18px 36px rgba(15, 23, 42, 0.10)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                transform: `scale(${card1Pop})`,
              }}
            >
              <IconPause size={105} color={C.agBlue} />
              <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: C.agDeep }}>
                APP IDLE
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 20,
                  color: C.agBlue,
                  background: C.agIce,
                  padding: "6px 16px",
                  borderRadius: 999,
                }}
              >
                0 PROMPTS SENT
              </div>
            </div>

            <IconArrowRight size={56} color={C.agBlueBright} />

            {/* Right: Live Ticking Token Counter */}
            <div
              style={{
                width: 370,
                height: 380,
                background: C.agDeep,
                border: `3.5px solid ${C.red}`,
                borderRadius: 26,
                padding: 24,
                boxShadow: "0 22px 44px rgba(225, 29, 72, 0.28)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                transform: `scale(${frame >= 42 ? card2Pop : 0.88})`,
                opacity: frame >= 42 ? 1 : 0.3,
              }}
            >
              <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 18, color: "#FDA4AF" }}>
                BACKGROUND DRAIN
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 800,
                  fontSize: 48,
                  color: "#FB7185",
                  letterSpacing: "-0.02em",
                }}
              >
                {tokens.toLocaleString("en-US")}
              </div>
              <div style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 24, color: C.white }}>
                Token Terus Jalan!
              </div>
            </div>

            {isStamp && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: 10,
                  transform: `translateX(-50%) scale(${stampPop}) rotate(-3deg)`,
                  background: C.red,
                  color: C.white,
                  border: `4px solid ${C.agDeep}`,
                  borderRadius: 18,
                  padding: "10px 30px",
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 38,
                  boxShadow: "0 18px 36px rgba(11, 15, 25, 0.36)",
                  whiteSpace: "nowrap",
                  zIndex: 30,
                }}
              >
                KOK BISA?!
              </div>
            )}
          </div>
        </ExplainCard>

        {/* Single tasteful meme */}
        <MemeSticker src="memes/mengapa.jpg" x={865} y={1245} w={255} h={235} at={14} rotate={4} />

        <DevtrineMascot
          x={365}
          y={1245 + Math.sin(frame * 0.28) * 7}
          size={154}
          expression={frame < 40 ? "confused" : frame < 72 ? "shocked" : "panic"}
          sweat={1}
          angerVein={frame >= 72}
          blink={autoBlink(frame, 6)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={74} color={C.red} max={0.28} />

      <Subtitles
        cues={[
          { from: 4, to: 23, text: "Lah,", hi: ["Lah,"] },
          { from: 24, to: 72, text: "aplikasinya aja nggak dipakai,", hi: ["nggak", "dipakai,"] },
          { from: 74, to: 112, text: "kok kuotanya jalan terus?!", hi: ["kuotanya", "jalan", "terus?!"] },
        ]}
      />

      <Sfx name="record_scratch" at={6} volume={0.75} />
      <Sfx name="bruh" at={24} volume={0.85} />
      <Sfx name="vine_boom" at={74} volume={0.9} />
    </Background>
  );
};
