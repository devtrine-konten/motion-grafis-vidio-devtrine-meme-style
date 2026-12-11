import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill } from "../components/Explainers";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";

const LEADERBOARD = [
  { rank: "01", name: "OpenClaw", tag: "AI Assistant Gateway", icon: "image-vidio/github2026/openclaw-logo.svg", thumb: "image-vidio/github2026/projects/openclaw-ui.webp", pct: 100, at: 12 },
  { rank: "02", name: "vLLM", tag: "High-Throughput LLM", icon: "image-vidio/github2026/vllm-logo.svg", thumb: "image-vidio/github2026/projects/vllm-card.png", pct: 88, at: 24 },
  { rank: "03", name: "llama.cpp", tag: "Local AI Engine", icon: "image-vidio/github2026/ggml-logo.jpg", thumb: "image-vidio/github2026/projects/llamacpp-webui.png", pct: 78, at: 36 },
  { rank: "04", name: "Omarchy", tag: "Arch Dev OS", icon: "image-vidio/github2026/omarchy-icon.png", thumb: "image-vidio/github2026/projects/omarchy-desktop.png", pct: 68, at: 48 },
  { rank: "05", name: "CC Switch", tag: "Multi-Agent Hub", icon: "image-vidio/github2026/cc-switch-icon.png", thumb: "image-vidio/github2026/projects/cc-switch-ui.png", pct: 58, at: 60 },
];

export const Scene08RecapSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const camScale = keys(frame, [0, 80, 142, 187], [1, 1.02, 1.045, 1.025]);
  const mascotX = keys(frame, [0, 136, 152, 187], [540, 540, 825, 825]);

  return (
    <Background variant="editorialLight" drift={1.0} watermark="TOP 5" codeLabel="SUMMARY · 2026">
      <Camera scale={camScale} focusX={540} focusY={760}>
        <Header
          tone="light"
          kicker="REKAP TOP 5 · 2026"
          title="Top 5 GitHub 2026"
          highlight={["5", "2026"]}
        />

        {/* Full-Stage Visual Index with Square Mini Project Thumbnails (borderRadius: 0) */}
        <div
          style={{
            position: "absolute",
            top: 335,
            left: 68,
            right: 68,
            display: "flex",
            flexDirection: "column",
            zIndex: 16,
          }}
        >
          <div style={{ width: "100%", height: 1, backgroundColor: C.hairlineLight }} />
          {LEADERBOARD.map((item) => {
            const p = spr(frame, item.at, { damping: 14, stiffness: 220 });
            const isTop = item.rank === "01";
            const vis = frame >= item.at ? p : 0;
            const barW = frame >= item.at ? lerp(frame, [item.at, item.at + 20], [0, item.pct], easeOut) : 0;

            return (
              <React.Fragment key={item.rank}>
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: isTop ? C.inkLight : "transparent",
                    padding: isTop ? "20px 22px" : "18px 12px",
                    opacity: vis,
                    transform: `translateY(${Math.round((1 - vis) * 18)}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <span
                      style={{
                        fontFamily: FONT.mono,
                        fontWeight: 900,
                        fontSize: 26,
                        letterSpacing: "0.06em",
                        color: isTop ? C.cyanLight : C.cyanDeep,
                        width: 42,
                      }}
                    >
                      {item.rank}
                    </span>

                    {/* Square Real Mini Project Screenshot Thumbnail */}
                    <div
                      style={{
                        width: 118,
                        height: 68,
                        borderRadius: 0,
                        overflow: "hidden",
                        border: `1px solid ${isTop ? "rgba(94, 225, 230, 0.45)" : C.hairlineLight}`,
                        backgroundColor: C.obsidianSoft,
                        flexShrink: 0,
                      }}
                    >
                      <Img
                        src={staticFile(item.thumb)}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Img
                          src={staticFile(item.icon)}
                          style={{
                            width: 28,
                            height: 28,
                            objectFit: "contain",
                            borderRadius: item.rank === "03" ? "50%" : 0,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: FONT.sans,
                            fontWeight: 900,
                            fontSize: 31,
                            letterSpacing: "-0.03em",
                            color: isTop ? C.inkDark : C.inkLight,
                          }}
                        >
                          {item.name}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: FONT.mono,
                          fontWeight: 600,
                          fontSize: 14,
                          letterSpacing: "0.08em",
                          color: isTop ? "rgba(247, 248, 249, 0.72)" : C.mutedLight,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      left: isTop ? 22 : 12,
                      right: isTop ? 22 : 12,
                      bottom: 4,
                      height: 2,
                      backgroundColor: isTop ? "rgba(255,255,255,0.12)" : "rgba(11,11,11,0.06)",
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.round(barW)}%`,
                        height: "100%",
                        backgroundColor: isTop ? C.cyanLight : C.cyanDeep,
                      }}
                    />
                  </div>
                </div>
                <div style={{ width: "100%", height: 1, backgroundColor: C.hairlineLight }} />
              </React.Fragment>
            );
          })}
        </div>

        {/* Centered CTA Pill + Full-Color Cutout + Expressive Devtrine Mascot */}
        <EditorialPill
          text="KOMEN PILIHANMU ↓"
          dark
          at={142}
          x={540}
          y={1210}
          style={{ padding: "18px 42px" }}
        />

        <MemeSticker
          src="memes/berpikir.jpg"
          x={205}
          y={1395}
          w={225}
          h={225}
          at={142}
          rotate={-3}
          redDot
        />

        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1415 + floatY(frame, 5, 0.14)}
            size={122}
            expression={frame >= 142 ? "curious" : "happy"}
            blush={frame < 142}
            blink={autoBlink(frame, 12)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Subtitles
        tone="light"
        cues={[
          {
            from: 6,
            to: 67,
            text: "Itulah 5 repository yang paling menarik perhatian",
            hi: ["5", "repository"],
          },
          {
            from: 68,
            to: 128,
            text: "komunitas open-source tahun ini!",
            hi: ["open-source", "tahun", "ini!"],
          },
          {
            from: 142,
            to: 182,
            text: "Mana yang paling pengin kalian coba?",
            hi: ["paling", "coba?"],
          },
        ]}
      />

      <Sfx name="pop" at={12} volume={0.8} />
      <Sfx name="pop" at={24} volume={0.8} />
      <Sfx name="pop" at={36} volume={0.8} />
      <Sfx name="pop" at={48} volume={0.8} />
      <Sfx name="pop" at={60} volume={0.8} />
      <Sfx name="notification" at={142} volume={0.85} />
    </Background>
  );
};
