import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconArrowRight } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene02NeonAnniversary: React.FC = () => {
  const frame = useCurrentFrame();

  const shk = shake(frame, 118, 10, 8);
  const camScale = keys(frame, [0, 80, 118, 175, 265], [1, 1.03, 1.06, 1.03, 1.04]);

  const neonPop = spr(frame, 14, { damping: 12, stiffness: 205 });
  const annivPop = spr(frame, 115, { damping: 11, stiffness: 210 });
  const spikePop = spr(frame, 175, { damping: 11, stiffness: 210 });

  return (
    <Background variant="dotMatrix" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header
          title="Gemini 4 Neon & Anniversary"
          highlight={["Gemini", "4", "Neon", "Anniversary"]}
        />

        <ExplainCard at={6} w={960} h={610} y={725} tape>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%", padding: "0 14px" }}>
            {/* Top Wide Showcase: Official Gemini 4 Neon Launch Graphic */}
            <div
              style={{
                width: "100%",
                height: 232,
                borderRadius: 22,
                overflow: "hidden",
                position: "relative",
                background: "#0B0B0D",
                border: `3px solid ${C.agNeon}`,
                boxShadow: "0 18px 38px rgba(15, 23, 42, 0.22)",
                transform: `scale(${neonPop})`,
              }}
            >
              <Img
                src={staticFile("image-vidio/antigravity/gemini-neon.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 12,
                  left: 14,
                  right: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    background: "rgba(11,15,25,0.92)",
                    color: C.white,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 18,
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: `1.5px solid ${C.agNeon}`,
                  }}
                >
                  NOV 18, 2026 · GEMINI 4 NEON
                </span>
                <span
                  style={{
                    background: C.green,
                    color: C.white,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 18,
                    padding: "6px 14px",
                    borderRadius: 999,
                  }}
                >
                  KLAIM -32% BIAYA
                </span>
              </div>
            </div>

            {/* Bottom Row: 1st Anniversary -> Quota Spike */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div
                style={{
                  flex: 1,
                  height: 205,
                  borderRadius: 22,
                  background: "#FFFFFF",
                  border: "2px solid rgba(66, 133, 244, 0.28)",
                  boxShadow: "0 16px 32px rgba(15, 23, 42, 0.10)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  transform: `scale(${frame >= 115 ? annivPop : 0.88})`,
                  opacity: frame >= 115 ? 1 : 0.25,
                }}
              >
                <Img
                  src={staticFile("image-vidio/antigravity/antigravity-logo.png")}
                  style={{ width: 78, height: 78, objectFit: "contain" }}
                />
                <div>
                  <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 16, color: C.agBlue }}>
                    1ST ANNIVERSARY
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: C.agDeep, lineHeight: 1.05 }}>
                    1 YEAR
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 18, color: C.slate, marginTop: 4 }}>
                    Antigravity Nov 2026
                  </div>
                </div>
              </div>

              <IconArrowRight size={48} color={C.agBlueBright} />

              <div
                style={{
                  flex: 1,
                  height: 205,
                  borderRadius: 22,
                  background: C.agDeep,
                  border: `3px solid ${C.red}`,
                  boxShadow: "0 18px 36px rgba(11, 15, 25, 0.28)",
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `scale(${frame >= 175 ? spikePop : 0.88})`,
                  opacity: frame >= 175 ? 1 : 0.25,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 16, color: "#FDA4AF" }}>
                    NOV 19–20
                  </span>
                  <span
                    style={{
                      background: C.red,
                      color: C.white,
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 14,
                      padding: "3px 10px",
                      borderRadius: 8,
                    }}
                  >
                    SPIKE!
                  </span>
                </div>
                <svg width={290} height={74} viewBox="0 0 290 74">
                  <polyline
                    points="8,62 72,58 134,52 184,26 230,16 280,8"
                    fill="none"
                    stroke="#FB7185"
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={280} cy={8} r={7} fill="#FB7185" />
                </svg>
                <div style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 22, color: C.white }}>
                  Laporan Kuota Melonjak
                </div>
              </div>
            </div>
          </div>
        </ExplainCard>

        {/* Clean zero-meme beat: centered expressive DevtrineMascot */}
        <DevtrineMascot
          x={540}
          y={1245 + Math.sin(frame * 0.16) * 7}
          size={158}
          expression={frame < 125 ? "curious" : "detective"}
          magnifyingGlass={frame >= 125}
          blink={autoBlink(frame, 14)}
          lookX={frame < 125 ? -0.3 : 0.35}
          lookY={-0.3}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={118} color={C.agIce} max={0.22} />

      <Subtitles
        cues={[
          {
            from: 4,
            to: 116,
            text: "Menariknya, laporan ini mulai ramai sekitar peluncuran Gemini 4 Neon",
            hi: ["Gemini", "4", "Neon"],
          },
          {
            from: 118,
            to: 260,
            text: "dan momen anniversary pertama Antigravity pada November 2026.",
            hi: ["anniversary", "pertama", "November", "2026."],
          },
        ]}
      />

      <Sfx name="whoosh" at={4} volume={0.75} />
      <Sfx name="pop" at={24} volume={0.8} />
      <Sfx name="ka_ching" at={118} volume={0.75} duration={24} />
      <Sfx name="meme_click" at={175} volume={0.85} />
    </Background>
  );
};
