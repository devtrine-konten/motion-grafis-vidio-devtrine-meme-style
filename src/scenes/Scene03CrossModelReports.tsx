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

type ModelTile = {
  name: string;
  vendor: string;
  icon: string;
  at: number;
  drainAt: number;
  accent: string;
  tag: string;
};

const MODELS: ModelTile[] = [
  {
    name: "Gemini 4 Neon",
    vendor: "Google",
    icon: "image-vidio/antigravity/gemini-mark.svg",
    at: 10,
    drainAt: 36,
    accent: C.agSky,
    tag: "cache issue",
  },
  {
    name: "Carbon",
    vendor: "Gemini",
    icon: "image-vidio/antigravity/gemini-mark.svg",
    at: 106,
    drainAt: 120,
    accent: C.agBlueBright,
    tag: "user report",
  },
  {
    name: "Argon",
    vendor: "Gemini",
    icon: "image-vidio/antigravity/gemini-mark.svg",
    at: 136,
    drainAt: 150,
    accent: "#818CF8",
    tag: "user report",
  },
  {
    name: "Hydrogen",
    vendor: "Gemini",
    icon: "image-vidio/antigravity/gemini-mark.svg",
    at: 164,
    drainAt: 178,
    accent: "#60A5FA",
    tag: "user report",
  },
  {
    name: "Claude",
    vendor: "Anthropic",
    icon: "image-vidio/antigravity/claude-mark.svg",
    at: 218,
    drainAt: 256,
    accent: "#FB923C",
    tag: "idle report",
  },
  {
    name: "GPT",
    vendor: "OpenAI",
    icon: "image-vidio/antigravity/gpt-mark.svg",
    at: 234,
    drainAt: 270,
    accent: C.green,
    tag: "idle report",
  },
];

export const Scene03CrossModelReports: React.FC = () => {
  const frame = useCurrentFrame();
  const isIdlePhase = frame >= 285;

  const shk = shake(frame, 305, 14, 10);
  const camScale = keys(frame, [0, 105, 220, 305, 385], [1, 1.03, 1.05, 1.08, 1.04]);

  return (
    <Background variant="blueprint" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header
          tone="dark"
          title="Bukan Cuma Neon yang Mengeluh!"
          highlight={["Cuma", "Neon", "Mengeluh!"]}
        />

        <ExplainCard at={6} w={960} h={610} y={725} dark badge="USER FORUM REPORTS · NOV 17–20">
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 4px" }}>
              <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 16, color: C.agIce }}>
                LAPORAN PENGGUNA LINTAS MODEL
              </span>
              <div
                style={{
                  background: isIdlePhase ? C.red : "rgba(11, 15, 25, 0.85)",
                  border: `2px solid ${isIdlePhase ? C.agAmber : "rgba(56,189,248,0.45)"}`,
                  color: C.white,
                  fontFamily: FONT.mono,
                  fontWeight: 800,
                  fontSize: 15,
                  padding: "5px 14px",
                  borderRadius: 999,
                }}
              >
                {isIdlePhase ? "APP IDLE: KUOTA TERKURAS!" : "WEEKLY QUOTA POOL"}
              </div>
            </div>

            {/* 3x2 Model Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
              {MODELS.map((m) => {
                const pop = spr(frame, m.at, { damping: 11, stiffness: 210 });
                const pct = Math.round(lerp(frame, [m.drainAt, m.drainAt + 42], [88, 9]));
                const isLow = pct <= 28;
                const isNeon = m.name === "Gemini 4 Neon";
                return (
                  <div
                    key={m.name}
                    style={{
                      background: C.agDeep,
                      border: `2px solid ${isLow ? C.red : isNeon ? C.agBlueBright : "rgba(96,165,250,0.3)"}`,
                      borderRadius: 20,
                      padding: "14px 16px",
                      height: 174,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transform: `scale(${frame >= m.at ? pop : 0.86})`,
                      opacity: frame >= m.at ? 1 : 0.25,
                      boxShadow: "0 14px 28px rgba(4, 9, 20, 0.35)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          background: "rgba(255,255,255,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Img src={staticFile(m.icon)} style={{ width: 26, height: 26, objectFit: "contain" }} />
                      </div>
                      <span
                        style={{
                          fontFamily: FONT.mono,
                          fontWeight: 700,
                          fontSize: 13,
                          color: isNeon ? C.agSky : C.agIce,
                          background: isNeon ? "rgba(37,99,235,0.35)" : "rgba(255,255,255,0.1)",
                          padding: "3px 8px",
                          borderRadius: 6,
                        }}
                      >
                        {m.tag}
                      </span>
                    </div>

                    <div>
                      <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 23, color: C.white }}>
                        {m.name}
                      </div>
                      <div style={{ fontFamily: FONT.mono, fontSize: 13, color: "#94A3B8" }}>{m.vendor}</div>
                    </div>

                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontFamily: FONT.mono,
                          fontWeight: 800,
                          fontSize: 14,
                          marginBottom: 4,
                        }}
                      >
                        <span style={{ color: "#94A3B8" }}>Kuota</span>
                        <span style={{ color: isLow ? "#FB7185" : m.accent }}>{pct}%</span>
                      </div>
                      <div
                        style={{
                          width: "100%",
                          height: 8,
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.12)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: isLow ? C.red : m.accent,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 600,
                fontSize: 17,
                color: "#FDE68A",
                textAlign: "center",
              }}
            >
              *Laporan pengguna forum (bukan konfirmasi resmi bahwa semua model mengalami bug yang sama)
            </div>
          </div>
        </ExplainCard>

        {/* Single tasteful meme on idle drain punchline */}
        <MemeSticker src="memes/shocked_pikachu.jpg" x={865} y={1245} w={265} h={240} at={218} rotate={4} />

        <DevtrineMascot
          x={keys(frame, [0, 218, 385], [540, 360, 380])}
          y={1245 + Math.sin(frame * 0.22) * 7}
          size={152}
          expression={frame < 160 ? "detective" : frame < 220 ? "confused" : "panic"}
          sweat={frame >= 220 ? 1 : 0}
          blink={autoBlink(frame, 18)}
          lookX={frame < 218 ? -0.3 : 0.45}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={305} color={C.red} max={0.25} />

      <Subtitles
        cues={[
          {
            from: 4,
            to: 84,
            text: "Jadi, bukan cuma pengguna Neon yang mengeluh.",
            hi: ["bukan", "cuma", "Neon"],
          },
          {
            from: 92,
            to: 194,
            text: "Ada juga laporan masalah pada Gemini Carbon, Argon, Hydrogen,",
            hi: ["Carbon,", "Argon,", "Hydrogen,"],
          },
          {
            from: 198,
            to: 380,
            text: "bahkan pengguna yang mengaku kuota Claude dan GPT ikut terkuras saat Antigravity sedang idle!",
            hi: ["Claude", "GPT", "idle!"],
          },
        ]}
      />

      <Sfx name="whoosh" at={4} volume={0.75} />
      <Sfx name="meme_click" at={108} volume={0.75} />
      <Sfx name="meme_click" at={138} volume={0.75} />
      <Sfx name="meme_click" at={165} volume={0.75} />
      <Sfx name="notification" at={220} volume={0.8} />
      <Sfx name="sus" at={305} volume={0.85} />
    </Background>
  );
};
