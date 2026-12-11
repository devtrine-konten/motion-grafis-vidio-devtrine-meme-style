import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, W } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, shake } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialPill, FlowPacket, ProjectShowcase, RedAnchor } from "../components/Explainers";
import { IconLaptop, IconServer } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const TERM_LOGS = [
  "> Loading GGUF weights...",
  "> Running on local GPU",
  "> Latency: 0ms cloud",
];

export const Scene05Repo3LlamaCpp: React.FC = () => {
  const frame = useCurrentFrame();
  const isNoCloud = frame >= 203;

  const shk = shake(frame, 32, 8, 8);
  const camScale = keys(frame, [0, 70, 142, 203, 276], [1, 1.025, 1.045, 1.06, 1.03]);
  const tokSpeed = Math.round(lerp(frame, [80, 190], [14, 48]));
  const slash = lerp(frame, [203, 215], [0, 1], easeOut);
  const mascotX = keys(frame, [0, 198, 215, 276], [540, 540, 560, 560]);

  return (
    <Background variant="editorialDark" drift={1.0} watermark="03" codeLabel="REPO #03 · LOCAL">
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={720}>
        <Header
          tone="dark"
          kicker="REPO 03 · LOCAL AI ENGINE"
          title="Nomor 3: llama.cpp"
          highlight={["llama.cpp"]}
        />

        {/* Upper Hero: Square Real llama.cpp WebUI Screenshot (borderRadius: 0) */}
        <ProjectShowcase
          src="image-vidio/github2026/projects/llamacpp-webui.png"
          label={`ggml-org/llama.cpp · ${tokSpeed} tok/s`}
          labelPos="bottom-left"
          x={540}
          y={545}
          w={910}
          h={425}
          at={10}
          dark
        >
          <div
            style={{
              position: "absolute",
              bottom: 14,
              right: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(7,7,7,0.85)",
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(12, 192, 223, 0.35)",
              zIndex: 5,
            }}
          >
            <Img src={staticFile("image-vidio/github2026/ggml-logo.jpg")} style={{ width: 22, height: 22, borderRadius: "50%" }} />
            <Img src={staticFile("image-vidio/github2026/cplusplus.svg")} style={{ width: 20, height: 20 }} />
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, color: C.cyanLight }}>
              OFFLINE READY
            </span>
          </div>
        </ProjectShowcase>

        {/* Left: Glowing Devtrine Cyan Circle + Live Terminal Streaming & GPU Bars */}
        <RedAnchor shape="circle" size={330} x={305} y={1000} at={60} framed>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              padding: "14px 20px",
            }}
          >
            <IconLaptop size={60} color={C.obsidian} strokeWidth={1.6} />
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 23,
                letterSpacing: "-0.02em",
                color: C.obsidian,
                textAlign: "center",
              }}
            >
              KOMPUTER SENDIRI
            </div>

            <div
              style={{
                backgroundColor: "rgba(7, 7, 7, 0.88)",
                borderRadius: 0,
                padding: "9px 12px",
                width: 248,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              {TERM_LOGS.map((t, i) => {
                const chars = Math.max(0, Math.floor((frame - (78 + i * 16)) * 1.1));
                return (
                  <span
                    key={i}
                    style={{
                      fontFamily: FONT.mono,
                      fontWeight: 600,
                      fontSize: 11.5,
                      color: i === 2 ? C.cyanLight : C.inkDark,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {t.slice(0, chars)}
                  </span>
                );
              })}
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 20, marginTop: 2 }}>
              {[0, 1, 2, 3].map((b) => {
                const h = 7 + Math.abs(Math.sin(frame * 0.25 + b * 0.9)) * 13;
                return (
                  <div
                    key={b}
                    style={{
                      width: 6,
                      height: h,
                      borderRadius: 3,
                      backgroundColor: C.obsidian,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </RedAnchor>

        {/* Connector Cable between Local PC & Cloud API */}
        <svg width={W} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}>
          <line
            x1={480}
            y1={1000}
            x2={isNoCloud ? 565 : 705}
            y2={1000}
            stroke={isNoCloud ? C.alert : "rgba(255,255,255,0.28)"}
            strokeWidth={1.5}
            strokeDasharray="8 6"
          />
          {isNoCloud && (
            <line
              x1={605}
              y1={1000}
              x2={705}
              y2={1000}
              stroke={C.alert}
              strokeWidth={1.5}
              strokeDasharray="8 6"
              opacity={0.45}
            />
          )}
        </svg>

        {!isNoCloud && (
          <FlowPacket x1={480} y1={1000} x2={705} y2={1000} at={75} count={2} speed={0.025} color={C.mutedDark} size={4} />
        )}

        {isNoCloud && (
          <div
            style={{
              position: "absolute",
              left: 588,
              top: 966,
              transform: "translateX(-50%)",
              fontFamily: FONT.mono,
              fontWeight: 800,
              fontSize: 12,
              letterSpacing: "0.14em",
              color: C.alert,
            }}
          >
            DISCONNECTED
          </div>
        )}

        {/* Right: Dimmed Cloud Server + Animated Slash */}
        <div
          style={{
            position: "absolute",
            left: 825,
            top: 985,
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: isNoCloud ? 0.42 : 0.78,
            zIndex: 14,
          }}
        >
          <div style={{ position: "relative", width: 130, height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconServer size={74} color={C.inkDark} strokeWidth={1.5} />
            {isNoCloud && (
              <svg width={130} height={130} style={{ position: "absolute", inset: 0 }}>
                <line
                  x1={14}
                  y1={116}
                  x2={14 + 102 * slash}
                  y2={116 - 102 * slash}
                  stroke={C.alert}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 19,
              letterSpacing: "0.14em",
              color: C.mutedDark,
            }}
          >
            CLOUD API
          </span>
        </div>

        {/* Bottom Capsule + Full-Color Cutout (f >= 203) */}
        <EditorialPill
          text="100% LOCAL · TANPA CLOUD"
          accent
          at={203}
          x={270}
          y={1280}
        />

        <MemeSticker
          src="memes/gacor.jpg"
          x={845}
          y={1340}
          w={250}
          h={250}
          at={203}
          rotate={3}
          backdropCircle
        />

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1440 + floatY(frame, 5, 0.14)}
            size={118}
            expression={isNoCloud ? "proud" : "amazed"}
            blush={isNoCloud}
            blink={autoBlink(frame, 12)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={203} color={C.cyan} max={0.18} />

      <Subtitles
        tone="dark"
        cues={[
          { from: 7, to: 66, text: "Nomor 3, llama.cpp!", hi: ["3,", "llama.cpp!"] },
          {
            from: 77,
            to: 140,
            text: "Project ini memungkinkan kita menjalankan model AI",
            hi: ["menjalankan", "model", "AI"],
          },
          { from: 142, to: 196, text: "langsung di komputer sendiri.", hi: ["komputer", "sendiri."] },
          {
            from: 203,
            to: 270,
            text: "Jadi, nggak harus selalu bergantung pada server cloud.",
            hi: ["bergantung", "server", "cloud."],
          },
        ]}
      />

      <Sfx name="whoosh" at={7} volume={0.75} />
      <Sfx name="impact" at={32} volume={0.85} />
      <Sfx name="confirm" at={142} volume={0.85} />
      <Sfx name="ka_ching" at={203} volume={0.85} />
    </Background>
  );
};
