import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene08OfficialFix22: React.FC = () => {
  const frame = useCurrentFrame();
  const isFix = frame >= 150;

  const shk = shake(frame, 152, 14, 9);
  const camScale = keys(frame, [0, 120, 152, 180, 290], [1, 1.03, 1.08, 1.03, 1.05]);

  const leftPop = spr(frame, 12, { damping: 12, stiffness: 205 });
  const rightPop = spr(frame, 150, { damping: 10, stiffness: 215 });
  const pct = Math.round(lerp(frame, [154, 224], [0, 22]));

  return (
    <Background variant="voxPaper" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header
          title="Pengakuan Tim & Fix +22%!"
          highlight={["Pengakuan", "Tim", "+22%!"]}
        />

        <ExplainCard at={6} w={960} h={610} y={725} tape>
          <div style={{ display: "flex", gap: 20, width: "100%", height: "100%", padding: "0 10px" }}>
            {/* Left: Varun Mohan Verified Update Card */}
            <div
              style={{
                flex: 1.15,
                background: "#FFFFFF",
                border: "2px solid rgba(66, 133, 244, 0.24)",
                borderRadius: 24,
                padding: "20px 22px",
                boxShadow: "0 18px 36px rgba(15, 23, 42, 0.10)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transform: `scale(${leftPop})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Img
                  src={staticFile("image-vidio/antigravity/varun-mohan.jpg")}
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `3px solid ${C.agBlue}`,
                  }}
                />
                <div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 25, color: C.agDeep }}>
                    Varun Mohan
                  </div>
                  <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, color: C.agBlue }}>
                    @_mohansolo · Antigravity Team
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    background: "#F8FAFC",
                    border: "1.5px solid #CBD5E1",
                    borderRadius: 14,
                    padding: "11px 14px",
                  }}
                >
                  <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 14, color: C.red }}>
                    NOV 20 · PENGAKUAN CACHE
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 18, color: C.charcoal, marginTop: 2 }}>
                    Perbesar cache pool Neon &amp; reset kuota dijanjikan.
                  </div>
                </div>

                <div
                  style={{
                    background: isFix ? "#ECFDF5" : "#F8FAFC",
                    border: `2px solid ${isFix ? C.green : "#CBD5E1"}`,
                    borderRadius: 14,
                    padding: "11px 14px",
                    opacity: isFix ? 1 : 0.45,
                  }}
                >
                  <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 14, color: "#047857" }}>
                    NOV 21 · CACHE FIX LIVE
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 18, color: C.charcoal, marginTop: 2 }}>
                    Perbaikan cache Neon diterapkan + reset kuota Gemini.
                  </div>
                </div>
              </div>

              <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 14, color: C.slate }}>
                *Konfirmasi resmi tim berfokus pada cache Gemini 4 Neon
              </div>
            </div>

            {/* Right: Hero +22% Antigravity Obsidian + Blue/Sky Metric Card */}
            <div
              style={{
                flex: 0.9,
                background: C.agDeep,
                border: `3.5px solid ${C.agBlueBright}`,
                borderRadius: 24,
                padding: "22px 20px",
                boxShadow: "0 22px 46px rgba(37, 99, 235, 0.28)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
                transform: `scale(${isFix ? rightPop : 0.88})`,
                opacity: isFix ? 1 : 0.35,
              }}
            >
              <div
                style={{
                  background: C.green,
                  color: C.white,
                  fontFamily: FONT.mono,
                  fontWeight: 800,
                  fontSize: 15,
                  padding: "6px 16px",
                  borderRadius: 999,
                }}
              >
                OFFICIAL NEON FIX
              </div>

              <div>
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontWeight: 900,
                    fontSize: 110,
                    lineHeight: 0.95,
                    color: C.agSky,
                    letterSpacing: "-0.04em",
                  }}
                >
                  +{pct}%
                </div>
                <div style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 22, color: C.white, marginTop: 14 }}>
                  Klaim Kapasitas Kuota Neon
                </div>
              </div>

              <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, color: C.agIce }}>
                Varun Mohan &amp; AGY Resets
              </div>
            </div>
          </div>
        </ExplainCard>

        {/* Single tasteful meme */}
        <MemeSticker src="memes/gacor.jpg" x={865} y={1245} w={265} h={240} at={152} rotate={4} rounded={14} />

        <DevtrineMascot
          x={keys(frame, [0, 152, 290], [540, 365, 385])}
          y={1245 + Math.sin(frame * 0.18) * 7}
          size={152}
          expression={frame < 100 ? "curious" : frame < 190 ? "amazed" : "happy"}
          blush={frame >= 152}
          blink={autoBlink(frame, 10)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={152} color={C.agIce} max={0.25} />

      <Subtitles
        cues={[
          {
            from: 6,
            to: 145,
            text: "Bahkan, pihak Antigravity mengakui ada masalah cache pada Neon",
            hi: ["mengakui", "cache", "Neon"],
          },
          {
            from: 148,
            to: 284,
            text: "dan mengumumkan perbaikan yang diklaim meningkatkan kapasitas penggunaan kuota sekitar 22 persen!",
            hi: ["22", "persen!"],
          },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="notification" at={44} volume={0.8} />
      <Sfx name="ka_ching" at={155} volume={0.85} />
      <Sfx name="meme_wow" at={168} volume={0.75} duration={36} />
    </Background>
  );
};
