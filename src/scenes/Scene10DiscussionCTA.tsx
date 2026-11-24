import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";

export const Scene10DiscussionCTA: React.FC = () => {
  const frame = useCurrentFrame();

  const camScale = keys(frame, [0, 110, 165, 214], [1, 1.03, 1.06, 1.04]);
  const barA = Math.round(lerp(frame, [60, 118], [0, 18]));
  const barB = Math.round(lerp(frame, [96, 152], [0, 82]));
  const ctaPop = spr(frame, 165, { damping: 10, stiffness: 220 });

  return (
    <Background variant="voxPaper" drift={1.0}>
      <Camera scale={camScale} focusX={540} focusY={725}>
        <Header
          title="Transparansi Token Sudah Cukup?"
          highlight={["Transparansi", "Token", "Cukup?"]}
        />

        <ExplainCard at={4} w={960} h={610} y={725} tape>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", padding: "0 18px" }}>
            {/* Option A */}
            <div
              style={{
                position: "relative",
                background: "#FFFFFF",
                border: "2px solid rgba(66, 133, 244, 0.24)",
                borderRadius: 20,
                padding: "22px 26px",
                overflow: "hidden",
                boxShadow: "0 12px 24px rgba(15, 23, 42, 0.08)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${barA}%`,
                  background: "rgba(66, 133, 244, 0.16)",
                }}
              />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 27, color: C.charcoal }}>
                  Sudah Cukup Transparan
                </span>
                <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 25, color: C.agBlue }}>
                  {barA}%
                </span>
              </div>
            </div>

            {/* Option B */}
            <div
              style={{
                position: "relative",
                background: C.agDeep,
                border: `3px solid ${C.agSky}`,
                borderRadius: 20,
                padding: "22px 26px",
                overflow: "hidden",
                boxShadow: "0 18px 36px rgba(37, 99, 235, 0.26)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${barB}%`,
                  background: "rgba(56, 189, 248, 0.22)",
                }}
              />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 26, color: C.white }}>
                  Perlu Rincian Cache &amp; Input Lebih Jelas
                </span>
                <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 25, color: C.agSky }}>
                  {barB}%
                </span>
              </div>
            </div>

            {/* Antigravity Electric Blue Comment CTA Pill */}
            <div
              style={{
                alignSelf: "center",
                marginTop: 10,
                background: C.agBlue,
                color: C.white,
                border: `4px solid ${C.agDeep}`,
                borderRadius: 999,
                padding: "14px 36px",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 30,
                boxShadow: "0 14px 28px rgba(37, 99, 235, 0.28)",
                transform: `scale(${frame >= 165 ? ctaPop : 0})`,
                opacity: frame >= 165 ? 1 : 0,
              }}
            >
              TULIS PENDAPAT DI KOMENTAR ↓
            </div>
          </div>
        </ExplainCard>

        {/* Single tasteful thinking meme */}
        <MemeSticker src="memes/berpikir.jpg" x={215} y={1245} w={250} h={235} at={20} rotate={-4} rounded={14} />

        <DevtrineMascot
          x={680}
          y={1245 + Math.sin(frame * 0.16) * 7}
          size={154}
          expression={frame < 165 ? "curious" : "happy"}
          blush={frame >= 165}
          blink={autoBlink(frame, 12)}
          frame={frame}
          shadow
        />
      </Camera>

      <Subtitles
        cues={[
          {
            from: 6,
            to: 158,
            text: "Menurut kalian, apakah transparansi penggunaan token di AI coding tools sudah cukup?",
            hi: ["transparansi", "penggunaan", "token"],
          },
          {
            from: 166,
            to: 208,
            text: "Tulis pendapat kalian di komentar!",
            hi: ["pendapat", "komentar!"],
          },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="pop" at={60} volume={0.8} />
      <Sfx name="pop" at={108} volume={0.8} />
      <Sfx name="notification" at={166} volume={0.85} />
    </Background>
  );
};
