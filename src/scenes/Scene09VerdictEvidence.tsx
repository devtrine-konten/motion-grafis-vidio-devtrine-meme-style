import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconCheck } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene09VerdictEvidence: React.FC = () => {
  const frame = useCurrentFrame();

  const camScale = keys(frame, [0, 78, 122, 184], [1, 1.03, 1.06, 1.04]);
  const strikeP = lerp(frame, [26, 48], [0, 1]);
  const card1Pop = spr(frame, 76, { damping: 11, stiffness: 210 });
  const card2Pop = spr(frame, 120, { damping: 11, stiffness: 210 });

  return (
    <Background variant="dotMatrix" drift={1.0}>
      <Camera scale={camScale} focusX={540} focusY={725}>
        <Header
          title="Bukan Sekadar Perasaan!"
          highlight={["Bukan", "Perasaan!"]}
        />

        <ExplainCard at={4} w={960} h={610} y={725} tape>
          <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%", padding: "0 12px" }}>
            {/* Top Strikethrough Myth Pill */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative",
                  background: "#E2E8F0",
                  color: C.slate,
                  fontFamily: FONT.sans,
                  fontWeight: 800,
                  fontSize: 25,
                  padding: "10px 26px",
                  borderRadius: 999,
                }}
              >
                Cuma perasaan pengguna
                <div
                  style={{
                    position: "absolute",
                    left: 16,
                    right: 16,
                    top: "50%",
                    height: 4.5,
                    background: C.red,
                    transform: `scaleX(${strikeP})`,
                    transformOrigin: "left center",
                  }}
                />
              </div>
            </div>

            {/* Two Evidence Cards */}
            <div style={{ display: "flex", gap: 22, width: "100%" }}>
              {/* Left White Card: Laporan Teknis */}
              <div
                style={{
                  flex: 1,
                  height: 310,
                  background: "#FFFFFF",
                  border: "2.5px solid rgba(66, 133, 244, 0.28)",
                  borderRadius: 24,
                  padding: "22px 24px",
                  boxShadow: "0 18px 36px rgba(15, 23, 42, 0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `scale(${frame >= 76 ? card1Pop : 0.88})`,
                  opacity: frame >= 76 ? 1 : 0.28,
                }}
              >
                <span
                  style={{
                    alignSelf: "flex-start",
                    background: "#FFE4E6",
                    color: C.red,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 14,
                    padding: "5px 12px",
                    borderRadius: 8,
                  }}
                >
                  COMMUNITY AUDIT
                </span>
                <div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 33, color: C.agDeep }}>
                    Laporan Teknis
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 19, color: C.slate, marginTop: 8, lineHeight: 1.38 }}>
                    Pengujian forum mendapati pemanggilan dengan{" "}
                    <span style={{ fontFamily: FONT.mono, fontWeight: 800, color: C.red }}>
                      cache_read_tokens = 0
                    </span>
                    .
                  </div>
                </div>
                <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, color: C.agBlue }}>
                  Google AI Developers Forum
                </div>
              </div>

              {/* Right Obsidian Card: Pengakuan Tim */}
              <div
                style={{
                  flex: 1,
                  height: 310,
                  background: C.agDeep,
                  border: `3.5px solid ${C.agBlueBright}`,
                  borderRadius: 24,
                  padding: "22px 24px",
                  boxShadow: "0 22px 44px rgba(37, 99, 235, 0.28)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `scale(${frame >= 120 ? card2Pop : 0.88})`,
                  opacity: frame >= 120 ? 1 : 0.28,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      background: C.agBlue,
                      color: C.white,
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 14,
                      padding: "5px 12px",
                      borderRadius: 8,
                    }}
                  >
                    OFFICIAL STATEMENT
                  </span>
                  <IconCheck size={32} color={C.green} />
                </div>
                <div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 33, color: C.white }}>
                    Pengakuan Tim
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 19, color: C.agIce, marginTop: 8, lineHeight: 1.38 }}>
                    Varun Mohan mengonfirmasi isu cache Neon &amp; merilis fix +22% serta reset kuota.
                  </div>
                </div>
                <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 14, color: C.agSky }}>
                  @_mohansolo · Nov 20–21
                </div>
              </div>
            </div>
          </div>
        </ExplainCard>

        {/* Clean zero-meme beat: centered DevtrineMascot */}
        <DevtrineMascot
          x={540}
          y={1245 + Math.sin(frame * 0.16) * 7}
          size={158}
          expression={frame < 120 ? "detective" : "proud"}
          magnifyingGlass={frame < 120}
          blush={frame >= 120}
          blink={autoBlink(frame, 8)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={122} color={C.agIce} max={0.22} />

      <Subtitles
        cues={[
          {
            from: 4,
            to: 84,
            text: "Jadi, ini bukan sekadar perasaan pengguna.",
            hi: ["bukan", "sekadar", "perasaan"],
          },
          {
            from: 90,
            to: 178,
            text: "Ada laporan teknis dan pengakuan tim soal masalah cache.",
            hi: ["laporan", "teknis", "pengakuan", "tim"],
          },
        ]}
      />

      <Sfx name="pop" at={10} volume={0.75} />
      <Sfx name="meme_click" at={78} volume={0.85} />
      <Sfx name="meme_click" at={122} volume={0.85} />
      <Sfx name="confirm" at={150} volume={0.8} />
    </Background>
  );
};
