import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconFlame, IconXCircle } from "../components/Icons";
import { Header } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene07CacheMissDrain: React.FC = () => {
  const frame = useCurrentFrame();
  const isStamp = frame >= 160;

  const shk = shake(frame, 160, 18, 12);
  const camScale = keys(frame, [0, 80, 160, 182, 254], [1, 1.03, 1.09, 1.03, 1.05]);

  const bar1 = spr(frame, 20, { damping: 12, stiffness: 200 });
  const bar2 = spr(frame, 55, { damping: 12, stiffness: 195 });
  const bar3 = spr(frame, 95, { damping: 11, stiffness: 205 });
  const stampPop = spr(frame, 160, { damping: 9, stiffness: 245 });
  const quotaPct = Math.round(lerp(frame, [28, 225], [72, 4]));

  return (
    <Background variant="blueprint" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header
          tone="dark"
          title="Cache Miss = Token Membengkak!"
          highlight={["Cache", "Miss", "Membengkak!"]}
        />

        <ExplainCard at={6} w={960} h={610} y={725} dark badge="FORUM LOG AUDIT · CACHE MISS">
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              padding: "0 10px",
            }}
          >
            {/* Left: Broken Cache Vault + Forum Audit Snippet */}
            <div
              style={{
                width: 410,
                height: 360,
                background: C.agDeep,
                border: `3px solid ${C.red}`,
                borderRadius: 24,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 20px 44px rgba(225, 29, 72, 0.25)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <IconXCircle size={34} color={C.red} />
                  <span style={{ fontFamily: FONT.sans, fontWeight: 900, fontSize: 26, color: C.white }}>
                    CACHE MISS!
                  </span>
                </div>
                <span
                  style={{
                    background: C.red,
                    color: C.white,
                    fontFamily: FONT.mono,
                    fontWeight: 800,
                    fontSize: 14,
                    padding: "4px 10px",
                    borderRadius: 8,
                  }}
                >
                  BYPASSED
                </span>
              </div>

              <div
                style={{
                  background: "#050810",
                  border: "1.5px solid rgba(251, 113, 133, 0.45)",
                  borderRadius: 16,
                  padding: "16px 18px",
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 20,
                  lineHeight: 1.5,
                  color: "#FDA4AF",
                }}
              >
                <div>cache_read_tokens = 0</div>
                <div style={{ color: C.agNeon, fontSize: 16, marginTop: 4 }}>
                  {"→ dihitung ulang sbg INPUT BARU"}
                </div>
              </div>

              <div style={{ fontFamily: FONT.sans, fontWeight: 600, fontSize: 17, color: "#CBD5E1" }}>
                *Hasil audit log sesi oleh pengguna di Google AI Developers Forum
              </div>
            </div>

            {/* Right: Escalating Bar Chart 1x -> 5x -> 12x + Quota Meter */}
            <div
              style={{
                flex: 1,
                height: 360,
                background: C.agDeep,
                border: "2.5px solid rgba(96, 165, 250, 0.35)",
                borderRadius: 24,
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 20px 44px rgba(4, 9, 20, 0.38)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 16, color: C.agIce }}>
                  BEBAN TOKEN
                </span>
                <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 18, color: "#FB7185" }}>
                  KUOTA: {quotaPct}%
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: 215 }}>
                {[
                  { label: "Turn 1", mult: "1x", h: 48, p: bar1, col: C.agSky },
                  { label: "Turn 2", mult: "5x", h: 112, p: bar2, col: C.agNeon },
                  { label: "Turn 3", mult: "12x", h: 174, p: bar3, col: C.red },
                ].map((b) => (
                  <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 20, color: C.white }}>
                      {b.mult}
                    </span>
                    <div
                      style={{
                        width: 70,
                        height: Math.round(b.h * b.p),
                        borderRadius: "12px 12px 4px 4px",
                        background: b.col,
                      }}
                    />
                    <span style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 16, color: "#CBD5E1" }}>
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {isStamp && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: 6,
                  transform: `translateX(-50%) scale(${stampPop}) rotate(-2deg)`,
                  background: C.red,
                  color: C.white,
                  border: `4px solid ${C.agDeep}`,
                  borderRadius: 18,
                  padding: "10px 28px",
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 34,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: "0 18px 36px rgba(11, 15, 25, 0.45)",
                  whiteSpace: "nowrap",
                  zIndex: 30,
                }}
              >
                <IconFlame size={32} color={C.agAmber} />
                <span>KUOTA CEPAT HABIS!</span>
              </div>
            )}
          </div>
        </ExplainCard>

        {/* Single tasteful meme */}
        <MemeSticker src="memes/satoru_speed.jpg" x={865} y={1245} w={265} h={240} at={160} rotate={4} />

        <DevtrineMascot
          x={keys(frame, [0, 160, 254], [540, 365, 385])}
          y={1245 + Math.sin(frame * 0.25) * 7}
          size={152}
          expression={frame < 160 ? "confused" : "panic"}
          sweat={1}
          blink={autoBlink(frame, 14)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={160} color={C.red} max={0.28} />

      <Subtitles
        cues={[
          {
            from: 6,
            to: 126,
            text: "Tapi kalau cache gagal, konteks yang sama bisa dihitung lagi sebagai input baru.",
            hi: ["cache", "gagal,", "input", "baru."],
          },
          { from: 136, to: 156, text: "Akibatnya?", hi: ["Akibatnya?"] },
          {
            from: 160,
            to: 248,
            text: "Token membengkak dan kuota lebih cepat habis!",
            hi: ["Token", "membengkak", "habis!"],
          },
        ]}
      />

      <Sfx name="glitch" at={6} volume={0.65} />
      <Sfx name="error_buzzer" at={26} volume={0.65} />
      <Sfx name="vine_boom" at={160} volume={0.9} />
      <Sfx name="thud" at={198} volume={0.85} duration={36} />
    </Background>
  );
};
