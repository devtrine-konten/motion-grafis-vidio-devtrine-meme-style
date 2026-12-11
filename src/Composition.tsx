import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import timelineData from "./timeline-data.json";
import { AUDIO, C } from "./theme";
import { lerp } from "./lib/anim";
import { BLINK_DURATION, BlinkWipe } from "./components/Transition";
import { Scene01RecapHook } from "./scenes/Scene01RecapHook";
import { Scene02AiTakeover } from "./scenes/Scene02AiTakeover";
import { Scene03Repo5CcSwitch } from "./scenes/Scene03Repo5CcSwitch";
import { Scene04Repo4Omarchy } from "./scenes/Scene04Repo4Omarchy";
import { Scene05Repo3LlamaCpp } from "./scenes/Scene05Repo3LlamaCpp";
import { Scene06Repo2Vllm } from "./scenes/Scene06Repo2Vllm";
import { Scene07Repo1OpenClaw } from "./scenes/Scene07Repo1OpenClaw";
import { Scene08RecapSummary } from "./scenes/Scene08RecapSummary";
import { Scene09DevtrineOutro } from "./scenes/Scene09DevtrineOutro";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  recapHook: Scene01RecapHook,
  aiTakeover: Scene02AiTakeover,
  repo5CcSwitch: Scene03Repo5CcSwitch,
  repo4Omarchy: Scene04Repo4Omarchy,
  repo3LlamaCpp: Scene05Repo3LlamaCpp,
  repo2Vllm: Scene06Repo2Vllm,
  repo1OpenClaw: Scene07Repo1OpenClaw,
  recapSummary: Scene08RecapSummary,
  devtrineOutro: Scene09DevtrineOutro,
};

let cursor = 0;
export const TIMELINE = timelineData.scenes.map((s) => {
  const from = cursor;
  cursor += s.duration;
  return { ...s, from };
});
export const TOTAL_FRAMES = cursor; // 2685 frames = 89.50s @ 30fps

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.ghDark,
        overflow: "hidden",
        WebkitFontSmoothing: "antialiased",
        textRendering: "geometricPrecision",
      }}
    >
      {/* Background Music with loop + automatic fade-in/out */}
      <Audio
        src={staticFile("audio/bgm/bgm.wav")}
        loop
        volume={(f) => {
          const fadeIn = lerp(f, [0, 18], [0, 1]);
          const fadeOut = lerp(f, [TOTAL_FRAMES - 35, TOTAL_FRAMES], [1, 0]);
          return AUDIO.bgm * fadeIn * fadeOut;
        }}
      />

      {/* Master Voice-Over (public/audio/vo/sync-voice.wav) */}
      <Audio src={staticFile("audio/vo/sync-voice.wav")} volume={AUDIO.vo} />

      {/* 9 Modular GitHub 2026 Recap Scenes */}
      {TIMELINE.map((sc) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        return (
          <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration} name={sc.title}>
            <Comp />
          </Sequence>
        );
      })}

      {/* Signature Devtrine BlinkWipe Transitions in GitHub AI Violet + Emerald */}
      {TIMELINE.slice(1).map((sc) => (
        <Sequence
          key={`wipe-${sc.id}`}
          from={sc.from - BLINK_DURATION / 2}
          durationInFrames={BLINK_DURATION}
          name={`Transition → ${sc.id}`}
        >
          <BlinkWipe />
        </Sequence>
      ))}

      {/* Minimal Borderless Devtrine Studio Brand Mark (Top-Right Safe Area) */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255, 255, 255, 0.92)",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.16)",
          borderRadius: "50%",
          width: 60,
          height: 60,
          zIndex: 90,
        }}
      >
        <Img src={staticFile("images/devtrine-logo-removebg.png")} style={{ width: 42, height: 42, objectFit: "contain" }} />
      </div>
    </AbsoluteFill>
  );
};
