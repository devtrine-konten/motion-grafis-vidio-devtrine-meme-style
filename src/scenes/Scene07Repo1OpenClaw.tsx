import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, W } from "../theme";
import { autoBlink, easeOut, floatY, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialStrip, FlowPacket, ProjectShowcase } from "../components/Explainers";
import { IconCheck } from "../components/Icons";
import { Header, KineticText } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash, Glitch } from "../components/Transition";

const PLATFORMS = [
  { name: "WhatsApp", icon: "image-vidio/github2026/whatsapp.svg", badge: "+3", x: 230, at: 148 },
  { name: "Telegram", icon: "image-vidio/github2026/telegram.svg", badge: "+5", x: 540, at: 164 },
  { name: "Discord", icon: "image-vidio/github2026/discord.svg", badge: "+2", x: 850, at: 178 },
];

const TASKS = [
  { label: "Balas Chat Otomatis", y: 745, at: 205 },
  { label: "Eksekusi Script & Tools", y: 885, at: 232 },
  { label: "Integrasi Workflow 24/7", y: 1025, at: 260 },
];

export const Scene07Repo1OpenClaw: React.FC = () => {
  const frame = useCurrentFrame();
  const isTasks = frame >= 196;
  const isPanic = frame >= 316;

  const shk1 = shake(frame, 35, 10, 8);
  const shk2 = shake(frame, 381, 12, 10);
  const camScale = keys(frame, [0, 35, 148, 210, 316, 432], [1, 1.05, 1.02, 1.04, 1.02, 1.05]);
  const mascotX = keys(frame, [0, 310, 326, 432], [540, 540, 290, 290]);
  const mascotY = keys(frame, [0, 310, 326, 432], [1425, 1425, 1240, 1240]);

  return (
    <Background variant="editorialDark" drift={1.1} watermark="#1" codeLabel="REPO #01 · 2026">
      <Glitch start={381} duration={8}>
        <Camera scale={camScale} x={shk1.x + shk2.x} y={shk1.y + shk2.y} focusX={540} focusY={730}>
          <Header
            tone="dark"
            kicker="REPO 01 · AI AGENT GATEWAY"
            title="Nomor 1: OpenClaw!"
            highlight={["1:", "OpenClaw!"]}
          />

          {/* Phase 1 (f < 196): Square Real OpenClaw UI + 3 Messaging Medallions */}
          {!isTasks && (
            <>
              <ProjectShowcase
                src="image-vidio/github2026/projects/openclaw-ui.webp"
                label="openclaw/openclaw · #1 OF 2026"
                labelPos="bottom-left"
                x={540}
                y={545}
                w={910}
                h={440}
                at={12}
                dark
              />

              <svg width={W} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
                {PLATFORMS.map((pl, idx) => {
                  const p = lerp(frame, [68 + idx * 16, 96 + idx * 16], [0, 1]);
                  return (
                    <line
                      key={pl.name}
                      x1={pl.x}
                      y1={1035}
                      x2={pl.x + (540 - pl.x) * p}
                      y2={1035 + (765 - 1035) * p}
                      stroke="rgba(12, 192, 223, 0.32)"
                      strokeWidth={1.2}
                    />
                  );
                })}
              </svg>

              {PLATFORMS.map((pl) => (
                <FlowPacket
                  key={`flow-${pl.name}`}
                  x1={pl.x}
                  y1={1035}
                  x2={540}
                  y2={765}
                  at={pl.at}
                  count={3}
                  speed={0.032}
                  color={C.cyanLight}
                />
              ))}

              {PLATFORMS.map((pl, idx) => {
                if (frame < pl.at) return null;
                const p = spr(frame, pl.at, { damping: 14, stiffness: 220 });
                const fy = floatY(frame, 5, 0.08, idx * 1.1);
                return (
                  <div
                    key={pl.name}
                    style={{
                      position: "absolute",
                      left: pl.x,
                      top: 1105 + fy,
                      transform: `translate(-50%, -50%) scale(${p.toFixed(4)})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      zIndex: 18,
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: 124,
                        height: 124,
                        borderRadius: "50%",
                        backgroundColor: C.paperLight,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: `0 22px 48px rgba(0, 0, 0, 0.5), 0 0 28px ${C.cyanGlow}`,
                      }}
                    >
                      <Img src={staticFile(pl.icon)} style={{ width: 60, height: 60, objectFit: "contain" }} />
                      <div
                        style={{
                          position: "absolute",
                          top: -4,
                          right: -4,
                          backgroundColor: C.cyan,
                          color: C.obsidian,
                          fontFamily: FONT.mono,
                          fontWeight: 900,
                          fontSize: 15,
                          padding: "4px 10px",
                          borderRadius: 999,
                          boxShadow: `0 0 18px ${C.cyan}`,
                        }}
                      >
                        {pl.badge}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: FONT.mono,
                        fontWeight: 700,
                        fontSize: 18,
                        letterSpacing: "0.08em",
                        color: C.inkDark,
                      }}
                    >
                      {pl.name}
                    </span>
                  </div>
                );
              })}
            </>
          )}

          {/* Phase 2 (196 <= f < 316): Square Compacted OpenClaw UI + 3-Step Animated Pipeline */}
          {isTasks && !isPanic && (
            <>
              <ProjectShowcase
                src="image-vidio/github2026/projects/openclaw-ui.webp"
                label="AUTOMATED WORKFLOW PIPELINE"
                labelPos="bottom-left"
                x={540}
                y={470}
                w={880}
                h={290}
                at={196}
                dark
              />

              <svg width={W} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}>
                <line
                  x1={145}
                  y1={745}
                  x2={145}
                  y2={745 + 280 * lerp(frame, [205, 280], [0, 1], easeOut)}
                  stroke={C.cyan}
                  strokeWidth={2}
                />
              </svg>

              {TASKS.map((t) => {
                const p = spr(frame, t.at, { damping: 14, stiffness: 220 });
                const fillPct = frame >= t.at ? lerp(frame, [t.at, t.at + 22], [0, 100], easeOut) : 0;
                const isDone = fillPct >= 95;
                return (
                  <div
                    key={t.label}
                    style={{
                      position: "absolute",
                      left: 540,
                      top: t.y,
                      width: 860,
                      height: 102,
                      transform: `translate(-50%, -50%) scale(${p.toFixed(4)})`,
                      backgroundColor: C.obsidianSoft,
                      borderRadius: 999,
                      border: `1px solid ${isDone ? C.cyan : "rgba(255,255,255,0.16)"}`,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 36px",
                      boxShadow: isDone ? `0 18px 44px ${C.cyanGlow}` : "0 18px 40px rgba(0,0,0,0.4)",
                      zIndex: 18,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${Math.round(fillPct)}%`,
                        backgroundColor: "rgba(12, 192, 223, 0.14)",
                        zIndex: 0,
                      }}
                    />

                    <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative", zIndex: 2 }}>
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          backgroundColor: isDone ? C.cyan : "rgba(255,255,255,0.12)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <IconCheck size={22} color={isDone ? C.obsidian : C.mutedDark} strokeWidth={2.2} />
                      </div>
                      <span
                        style={{
                          fontFamily: FONT.sans,
                          fontWeight: 800,
                          fontSize: 30,
                          letterSpacing: "-0.02em",
                          color: C.inkDark,
                        }}
                      >
                        {t.label}
                      </span>
                    </div>

                    <span
                      style={{
                        position: "relative",
                        zIndex: 2,
                        fontFamily: FONT.mono,
                        fontWeight: 800,
                        fontSize: 18,
                        letterSpacing: "0.14em",
                        color: isDone ? C.cyanLight : C.mutedDark,
                      }}
                    >
                      {isDone ? "DONE ✓" : `${Math.round(fillPct)}%`}
                    </span>
                  </div>
                );
              })}
            </>
          )}

          {/* Phase 3 (f >= 316): Warm-Paper EditorialStrip Punchline + Full-Color Cutout */}
          {isPanic && (
            <>
              <EditorialStrip bg={C.paperLight} direction="horizontal" at={316} top={425} height={460} zIndex={18}>
                <div
                  style={{
                    width: "100%",
                    padding: "36px 68px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.mono,
                      fontWeight: 700,
                      fontSize: 17,
                      letterSpacing: "0.22em",
                      color: C.mutedLight,
                    }}
                  >
                    SYSTEM WARNING · 2026
                  </span>
                  <KineticText
                    text="AI YANG KERJA"
                    start={318}
                    stagger={3}
                    size={88}
                    baseWeight={500}
                    color={C.inkLight}
                    variant="rise"
                    letterSpacing={-0.04}
                  />
                  {frame >= 378 && (
                    <KineticText
                      text="KITA KENA EVALUASI?!"
                      start={381}
                      stagger={3}
                      size={84}
                      baseWeight={900}
                      highlightWeight={900}
                      color={C.inkLight}
                      highlight={["EVALUASI?!"]}
                      highlightColor={C.cyanDeep}
                      variant="slam"
                      letterSpacing={-0.045}
                    />
                  )}
                </div>
              </EditorialStrip>

              <MemeSticker
                src="memes/trauma_berat.jpg"
                x={810}
                y={1210}
                w={285}
                h={285}
                at={318}
                rotate={3}
                backdropCircle
              />
            </>
          )}

          {/* Expressive Devtrine Mascot Host */}
          <div style={{ position: "relative", zIndex: 30 }}>
            <DevtrineMascot
              x={mascotX}
              y={mascotY + floatY(frame, 6, 0.14)}
              size={isPanic ? 140 : 120}
              expression={isPanic ? "panic" : isTasks ? "amazed" : "shocked"}
              sweat={isPanic ? 1 : 0}
              blink={autoBlink(frame, 8)}
              frame={frame}
              shadow
            />
          </div>
        </Camera>
      </Glitch>

      <Flash at={35} color={C.cyan} max={0.18} />
      <Flash at={381} color={C.cyan} max={0.18} />

      <Subtitles
        tone="dark"
        cues={[
          { from: 5, to: 52, text: "Dan nomor 1, OpenClaw!", hi: ["1,", "OpenClaw!"] },
          {
            from: 64,
            to: 145,
            text: "Asisten AI open-source yang bisa terhubung",
            hi: ["Asisten", "AI", "open-source"],
          },
          {
            from: 146,
            to: 193,
            text: "ke WhatsApp, Telegram, dan Discord,",
            hi: ["WhatsApp,", "Telegram,", "Discord,"],
          },
          {
            from: 196,
            to: 296,
            text: "lalu membantu menjalankan berbagai tugas lewat integrasi dan tools.",
            hi: ["integrasi", "tools."],
          },
          {
            from: 316,
            to: 380,
            text: "Besok-besok jangan sampai AI yang kerja,",
            hi: ["AI", "kerja,"],
          },
          { from: 381, to: 426, text: "kita yang kena evaluasi!", hi: ["kena", "evaluasi!"] },
        ]}
      />

      <Sfx name="cinematic_hit" at={35} volume={0.85} duration={45} />
      <Sfx name="pop" at={148} volume={0.85} />
      <Sfx name="pop" at={164} volume={0.85} />
      <Sfx name="pop" at={178} volume={0.85} />
      <Sfx name="confirm" at={220} volume={0.85} />
      <Sfx name="vine_boom" at={381} volume={0.9} />
    </Background>
  );
};
