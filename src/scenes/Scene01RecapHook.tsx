import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOutBack, floatY, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { EditorialStrip, RedAnchor } from "../components/Explainers";
import { IconStar } from "../components/Icons";
import { KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

const PREVIEW_SLOTS = [
  { rank: "05", label: "CC Switch", img: "image-vidio/github2026/projects/cc-switch-ui.png", x: 164, y: 880, rot: -6, at: 96, hero: false },
  { rank: "04", label: "Omarchy", img: "image-vidio/github2026/projects/omarchy-desktop.png", x: 352, y: 850, rot: -3, at: 110, hero: false },
  { rank: "03", label: "llama.cpp", img: "image-vidio/github2026/projects/llamacpp-webui.png", x: 540, y: 834, rot: 0, at: 124, hero: false },
  { rank: "02", label: "vLLM", img: "image-vidio/github2026/projects/vllm-card.png", x: 728, y: 850, rot: 3, at: 138, hero: false },
  { rank: "01", label: "OpenClaw", img: "image-vidio/github2026/projects/openclaw-ui.webp", x: 916, y: 880, rot: 6, at: 152, hero: true },
];

export const Scene01RecapHook: React.FC = () => {
  const frame = useCurrentFrame();
  const isReveal = frame >= 81;

  const jumpUp = lerp(frame, [0, 18], [1680, 1445], easeOutBack);
  const hop = frame >= 81 && frame < 99 ? Math.sin(((frame - 81) / 18) * Math.PI) * -28 : 0;
  const flipRot = frame < 18 ? lerp(frame, [0, 18], [360, 0]) : Math.sin(frame * 0.14) * 5;

  const shk1 = shake(frame, 81, 10, 8);
  const camScale = keys(frame, [0, 24, 78, 86, 170, 276], [1, 1.03, 1.015, 1.06, 1.03, 1.05]);
  const camX = Math.sin(frame * 0.035) * 8;
  const starCount = Math.round(lerp(frame, [166, 250], [12400, 98400]));
  const starBar = lerp(frame, [166, 250], [0.14, 1]);
  const logoMoveY = isReveal ? lerp(frame, [81, 95], [685, 500]) : 685;
  const logoScale = isReveal ? lerp(frame, [81, 95], [1, 0.7]) : 1;

  return (
    <Background variant="editorialDark" drift={1.0} watermark="2026" codeLabel="GITHUB · 2026">
      <Camera scale={camScale} x={shk1.x + camX} y={shk1.y} focusX={540} focusY={720}>
        {/* Editorial Top Title */}
        <div
          style={{
            position: "absolute",
            top: 125,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            zIndex: 20,
          }}
        >
          <KineticText
            text="Akhir tahun"
            start={3}
            stagger={4}
            size={48}
            baseWeight={400}
            color="rgba(247, 248, 249, 0.78)"
            variant="rise"
            letterSpacing={-0.03}
          />
          <KineticText
            text="REKAP 2026"
            start={10}
            stagger={4}
            size={114}
            baseWeight={900}
            highlightWeight={900}
            color={C.inkDark}
            highlight={["2026"]}
            highlightColor={C.cyan}
            variant="rise"
            letterSpacing={-0.05}
          />
        </div>

        {/* Big Glowing Devtrine Cyan Circle + Rotating Dashed Orbit + Floating Octocat */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 1920,
            transform: `translateY(${Math.round(logoMoveY - 685)}px) scale(${logoScale.toFixed(4)})`,
            transformOrigin: "540px 685px",
            pointerEvents: "none",
            zIndex: 12,
          }}
        >
          <svg
            width={640}
            height={640}
            viewBox="-320 -320 640 640"
            style={{
              position: "absolute",
              left: 540 - 320,
              top: 685 - 320,
              transform: `rotate(${frame * 0.45}deg)`,
            }}
          >
            <circle
              r={285}
              fill="none"
              stroke="rgba(12, 192, 223, 0.36)"
              strokeWidth={1}
              strokeDasharray="10 14"
            />
          </svg>

          <RedAnchor shape="circle" size={480} x={540} y={685} at={4} framed>
            <Img
              src={staticFile("image-vidio/github2026/github-white.svg")}
              style={{
                width: 204,
                height: 204,
                objectFit: "contain",
                transform: `translateY(${floatY(frame, 8, 0.08).toFixed(1)}px)`,
              }}
            />
          </RedAnchor>
        </div>

        {/* Animated 3D Fanned Square Project Preview Deck (borderRadius: 0) */}
        {isReveal &&
          PREVIEW_SLOTS.map((slot, idx) => {
            if (frame < slot.at) return null;
            const p = spr(frame, slot.at, { damping: 13, stiffness: 210 });
            const fy = floatY(frame, 6, 0.08, idx * 1.1);
            return (
              <div
                key={slot.rank}
                style={{
                  position: "absolute",
                  left: slot.x,
                  top: slot.y + fy,
                  width: 236,
                  height: 146,
                  transform: `translate(-50%, -50%) translateY(${Math.round((1 - p) * 60)}px) rotate(${slot.rot}deg) scale(${(0.84 + 0.16 * p).toFixed(4)})`,
                  borderRadius: 0,
                  overflow: "hidden",
                  border: `1px solid ${slot.hero ? C.cyanLight : "rgba(12, 192, 223, 0.35)"}`,
                  boxShadow: slot.hero
                    ? `0 22px 48px rgba(0,0,0,0.6), 0 0 28px ${C.cyanGlow}`
                    : "0 18px 40px rgba(0, 0, 0, 0.52)",
                  backgroundColor: C.obsidianSoft,
                  zIndex: slot.hero ? 22 : 17 + idx,
                }}
              >
                <Img
                  src={staticFile(slot.img)}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 6,
                    left: 8,
                    backgroundColor: slot.hero ? C.cyan : "rgba(7,7,7,0.82)",
                    color: slot.hero ? C.obsidian : C.white,
                    padding: "2px 8px",
                    borderRadius: 0,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 12,
                  }}
                >
                  #{slot.rank}
                </div>
              </div>
            );
          })}

        {/* Warm-Light Horizontal Editorial Strip */}
        <EditorialStrip bg={C.paperLight} direction="horizontal" at={81} top={1025} height={285} zIndex={24}>
          <div
            style={{
              width: "100%",
              padding: "24px 64px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              {PREVIEW_SLOTS.map((slot, idx) => {
                const p = spr(frame, slot.at, { damping: 14, stiffness: 220 });
                const vis = frame >= slot.at ? p : 0;
                return (
                  <React.Fragment key={slot.rank}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: 4,
                        opacity: vis,
                        transform: `translateY(${Math.round((1 - vis) * 18)}px)`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONT.mono,
                          fontWeight: 800,
                          fontSize: 16,
                          letterSpacing: "0.14em",
                          color: slot.hero ? C.cyanDeep : C.mutedLight,
                        }}
                      >
                        {slot.rank}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT.sans,
                          fontWeight: slot.hero ? 900 : 700,
                          fontSize: 28,
                          letterSpacing: "-0.03em",
                          color: slot.hero ? C.cyanDeep : C.inkLight,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {slot.label}
                      </span>
                    </div>
                    {idx < PREVIEW_SLOTS.length - 1 && (
                      <div
                        style={{
                          width: 1,
                          height: 44,
                          backgroundColor: C.hairlineLight,
                          opacity: vis,
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div style={{ width: "100%", height: 2, backgroundColor: C.hairlineLight, overflow: "hidden" }}>
              <div
                style={{
                  width: `${Math.round(starBar * 100)}%`,
                  height: "100%",
                  backgroundColor: C.cyanDeep,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                opacity: frame >= 160 ? 1 : 0.35,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <IconStar size={26} color={C.cyanDeep} />
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontWeight: 700,
                    fontSize: 18,
                    letterSpacing: "0.18em",
                    color: C.mutedLight,
                  }}
                >
                  DEVELOPER ATTENTION · 2026
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 900,
                  fontSize: 36,
                  letterSpacing: "-0.02em",
                  color: C.inkLight,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ★ {starCount.toLocaleString("en-US")}+
              </div>
            </div>
          </div>
        </EditorialStrip>

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={540}
            y={jumpUp + hop + floatY(frame, 6, 0.12)}
            size={126}
            expression={frame < 81 ? "happy" : "amazed"}
            blink={autoBlink(frame, 8)}
            rotate={flipRot}
            lookY={-0.25}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Flash at={81} color={C.cyan} max={0.18} />

      <Subtitles
        tone="dark"
        cues={[
          { from: 3, to: 72, text: "Akhir tahun waktunya rekap!", hi: ["Akhir", "tahun", "rekap!"] },
          {
            from: 81,
            to: 165,
            text: "Kali ini kita bahas 5 repository GitHub",
            hi: ["5", "repository", "GitHub"],
          },
          {
            from: 166,
            to: 268,
            text: "yang paling mencuri perhatian developer sepanjang 2026!",
            hi: ["developer", "2026!"],
          },
        ]}
      />

      <Sfx name="pop" at={4} volume={0.85} />
      <Sfx name="whoosh" at={78} volume={0.8} />
      <Sfx name="level_up" at={166} volume={0.85} />
    </Background>
  );
};
