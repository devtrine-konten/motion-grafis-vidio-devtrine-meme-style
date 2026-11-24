import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconArrowRight, IconCheck } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const CONTEXT_PILLS = [
  { label: "System Prompt", tok: "18k tok", at: 20 },
  { label: "Project Files", tok: "72k tok", at: 50 },
  { label: "Chat History", tok: "41k tok", at: 80 },
  { label: "Tool Outputs", tok: "17k tok", at: 110 },
];

export const Scene06CacheHitExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const isCachePhase = frame >= 160;

  const camScale = keys(frame, [0, 120, 160, 190, 327], [1, 1.03, 1.07, 1.03, 1.05]);
  const vaultPop = spr(frame, isCachePhase ? 160 : 30, { damping: 11, stiffness: 210 });
  const loadPct = isCachePhase ? Math.round(lerp(frame, [162, 225], [82, 18])) : 82;

  return (
    <Background variant="dotMatrix" drift={1.0}>
      <Camera scale={camScale} focusX={540} focusY={725}>
        <Header
          title="Cara Kerja Prompt Cache"
          highlight={["Prompt", "Cache"]}
        />

        <ExplainCard at={6} w={960} h={610} y={725} tape>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
              {/* Left: Context Stack */}
              <div style={{ width: 255, display: "flex", flexDirection: "column", gap: 10 }}>
                {CONTEXT_PILLS.map((p) => {
                  const pPop = spr(frame, p.at, { damping: 12, stiffness: 210 });
                  return (
                    <div
                      key={p.label}
                      style={{
                        background: isCachePhase ? "#ECFDF5" : "#FFFFFF",
                        border: `2px solid ${isCachePhase ? C.green : "rgba(66, 133, 244, 0.28)"}`,
                        borderRadius: 16,
                        padding: "11px 14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transform: `scale(${frame >= p.at ? pPop : 0.85})`,
                        opacity: frame >= p.at ? 1 : 0.25,
                      }}
                    >
                      <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 18, color: C.charcoal }}>
                        {p.label}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT.mono,
                          fontWeight: 800,
                          fontSize: 14,
                          color: isCachePhase ? "#047857" : C.agBlue,
                        }}
                      >
                        {p.tok}
                      </span>
                    </div>
                  );
                })}
              </div>

              <IconArrowRight size={42} color={isCachePhase ? C.green : C.agBlueBright} />

              {/* Center: Prompt Cache Vault */}
              <div
                style={{
                  width: 240,
                  height: 252,
                  borderRadius: 24,
                  background: isCachePhase ? "#ECFDF5" : "#FFFFFF",
                  border: `3.5px solid ${isCachePhase ? C.green : C.agBlue}`,
                  boxShadow: isCachePhase
                    ? "0 20px 42px rgba(16, 185, 129, 0.28)"
                    : "0 16px 32px rgba(37, 99, 235, 0.14)",
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 10,
                  transform: `scale(${vaultPop})`,
                }}
              >
                {isCachePhase && <IconCheck size={42} color={C.green} />}
                <div
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 14,
                    color: isCachePhase ? "#047857" : C.agBlue,
                  }}
                >
                  {isCachePhase ? "CACHE HIT!" : "CONTEXT BUFFER"}
                </div>
                <div style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 28, color: C.agDeep, lineHeight: 1.1 }}>
                  Prompt Cache
                </div>
                <div
                  style={{
                    background: isCachePhase ? C.green : C.agIce,
                    color: isCachePhase ? C.white : C.agDeep,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 15,
                    padding: "5px 12px",
                    borderRadius: 999,
                  }}
                >
                  {isCachePhase ? "cache_read: 92%" : "standby"}
                </div>
              </div>

              <IconArrowRight size={42} color={isCachePhase ? C.green : C.agBlueBright} />

              {/* Right: AI Coding Agent */}
              <div
                style={{
                  width: 220,
                  height: 235,
                  borderRadius: 22,
                  background: C.agDeep,
                  border: `2.5px solid ${isCachePhase ? C.green : C.agSky}`,
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(11, 15, 25, 0.25)",
                }}
              >
                <div style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 14, color: C.agSky }}>
                  AI AGENT
                </div>
                <div style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 23, color: C.white, lineHeight: 1.2 }}>
                  {isCachePhase ? "Baca Instan Tanpa Proses Ulang!" : "Membaca Konteks Proyek"}
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: "6px 10px",
                    fontFamily: FONT.mono,
                    fontWeight: 700,
                    fontSize: 13,
                    color: isCachePhase ? "#6EE7B7" : C.agIce,
                  }}
                >
                  {isCachePhase ? "Hemat Input!" : "148k tokens"}
                </div>
              </div>
            </div>

            {/* Bottom Load Bar */}
            <div
              style={{
                background: "#FFFFFF",
                border: "2px solid rgba(66, 133, 244, 0.22)",
                borderRadius: 16,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 15, color: C.agDeep }}>
                BEBAN INPUT BARU
              </span>
              <div style={{ flex: 1, height: 14, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${loadPct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: isCachePhase ? C.green : C.agBlue,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 800,
                  fontSize: 16,
                  color: isCachePhase ? "#047857" : C.agBlue,
                }}
              >
                {isCachePhase ? "HEMAT!" : "148k TOK"}
              </span>
            </div>
          </div>
        </ExplainCard>

        {/* Clean zero-meme beat: centered proud DevtrineMascot */}
        <DevtrineMascot
          x={540}
          y={1245 + Math.sin(frame * 0.16) * 7}
          size={158}
          expression={frame < 160 ? "curious" : "proud"}
          blush={frame >= 162}
          blink={autoBlink(frame, 12)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={160} color={C.green} max={0.22} />

      <Subtitles
        cues={[
          {
            from: 6,
            to: 150,
            text: "Gampangnya, AI coding agent perlu membaca ulang konteks proyek dan percakapan.",
            hi: ["konteks", "proyek", "percakapan."],
          },
          {
            from: 160,
            to: 322,
            text: "Normalnya, sistem cache membantu supaya konteks yang sama nggak perlu diproses dari awal terus-menerus.",
            hi: ["sistem", "cache", "nggak", "perlu", "diproses"],
          },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="pop" at={22} volume={0.75} />
      <Sfx name="pop" at={52} volume={0.75} />
      <Sfx name="pop" at={82} volume={0.75} />
      <Sfx name="confirm" at={162} volume={0.85} />
      <Sfx name="shimmer" at={195} volume={0.65} duration={48} />
    </Background>
  );
};
