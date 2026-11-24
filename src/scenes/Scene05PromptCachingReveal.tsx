import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, keys, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ExplainCard } from "../components/Explainers";
import { IconSearch } from "../components/Icons";
import { Header, KineticText } from "../components/KineticTypography";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";
import { Flash } from "../components/Transition";

export const Scene05PromptCachingReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const isReveal = frame >= 85;

  const shk = shake(frame, 85, 16, 10);
  const camScale = keys(frame, [0, 60, 85, 105, 131], [1, 1.03, 1.08, 1.03, 1.05]);
  const pillPop = spr(frame, 86, { damping: 10, stiffness: 220 });

  return (
    <Background variant="blueprint" drift={1.0}>
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={725}>
        <Header tone="dark" title="Dugaan Teknis Terkuat:" highlight={["Dugaan", "Teknis"]} />

        <ExplainCard at={6} w={960} h={610} y={725} dark badge="ROOT CAUSE CANDIDATE">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 26,
              width: "100%",
              padding: "0 20px",
            }}
          >
            <div style={{ transform: `scale(${spr(frame, 14, { damping: 12, stiffness: 200 })})` }}>
              <IconSearch size={84} color={C.agSky} />
            </div>

            <KineticText
              text="PROMPT CACHING"
              start={isReveal ? 85 : 18}
              stagger={4}
              size={84}
              variant={isReveal ? "slam" : "rise"}
              color={C.white}
              highlight={["PROMPT", "CACHING"]}
              highlightColor={C.agBlue}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                background: C.agDeep,
                border: `2.5px solid ${C.agSky}`,
                borderRadius: 20,
                padding: "16px 30px",
                transform: `scale(${frame >= 86 ? pillPop : 0.85})`,
                opacity: frame >= 86 ? 1 : 0.25,
                boxShadow: "0 18px 36px rgba(37, 99, 235, 0.30)",
              }}
            >
              <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 25, color: C.green }}>
                cache_read_tokens
              </span>
              <span style={{ fontFamily: FONT.sans, fontWeight: 800, fontSize: 24, color: C.agSky }}>
                VS
              </span>
              <span style={{ fontFamily: FONT.mono, fontWeight: 800, fontSize: 25, color: "#FB7185" }}>
                input_tokens
              </span>
            </div>
          </div>
        </ExplainCard>

        {/* Clean zero-meme beat */}
        <DevtrineMascot
          x={540}
          y={1245 + Math.sin(frame * 0.18) * 7}
          size={158}
          expression={frame < 85 ? "detective" : "amazed"}
          magnifyingGlass={frame < 85}
          blink={autoBlink(frame, 10)}
          frame={frame}
          shadow
        />
      </Camera>

      <Flash at={85} color={C.agIce} max={0.28} />

      <Subtitles
        cues={[
          {
            from: 6,
            to: 84,
            text: "Salah satu dugaan teknis terkuat adalah masalah",
            hi: ["dugaan", "teknis"],
          },
          {
            from: 86,
            to: 126,
            text: "prompt caching.",
            hi: ["prompt", "caching."],
          },
        ]}
      />

      <Sfx name="digital_sweep" at={6} volume={0.75} />
      <Sfx name="cinematic_hit" at={85} volume={0.85} duration={42} />
    </Background>
  );
};
