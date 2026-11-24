import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import timelineData from "./timeline-data.json";
import { AUDIO, C } from "./theme";
import { lerp } from "./lib/anim";
import { BLINK_DURATION, BlinkWipe } from "./components/Transition";
import { Scene01TokenHook } from "./scenes/Scene01TokenHook";
import { Scene02NeonAnniversary } from "./scenes/Scene02NeonAnniversary";
import { Scene03CrossModelReports } from "./scenes/Scene03CrossModelReports";
import { Scene04IdleShock } from "./scenes/Scene04IdleShock";
import { Scene05PromptCachingReveal } from "./scenes/Scene05PromptCachingReveal";
import { Scene06CacheHitExplainer } from "./scenes/Scene06CacheHitExplainer";
import { Scene07CacheMissDrain } from "./scenes/Scene07CacheMissDrain";
import { Scene08OfficialFix22 } from "./scenes/Scene08OfficialFix22";
import { Scene09VerdictEvidence } from "./scenes/Scene09VerdictEvidence";
import { Scene10DiscussionCTA } from "./scenes/Scene10DiscussionCTA";
import { Scene11DevtrineOutro } from "./scenes/Scene11DevtrineOutro";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  hook: Scene01TokenHook,
  neonLaunch: Scene02NeonAnniversary,
  crossModel: Scene03CrossModelReports,
  idleReaction: Scene04IdleShock,
  cacheReveal: Scene05PromptCachingReveal,
  cacheHit: Scene06CacheHitExplainer,
  cacheMiss: Scene07CacheMissDrain,
  officialFix: Scene08OfficialFix22,
  evidenceSummary: Scene09VerdictEvidence,
  discussionCta: Scene10DiscussionCTA,
  outro: Scene11DevtrineOutro,
};

let cursor = 0;
export const TIMELINE = timelineData.scenes.map((s) => {
  const from = cursor;
  cursor += s.duration;
  return { ...s, from };
});
export const TOTAL_FRAMES = cursor; // 2541 frames = 84.70s @ 30fps

export const MainComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.agDeep,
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

      {/* Master Voice-Over (public/audio/vo/sync-vo.wav) */}
      <Audio src={staticFile("audio/vo/sync-vo.wav")} volume={AUDIO.vo} />

      {/* 11 Modular Antigravity Token Audit Scenes (Devtrine Style + Antigravity Palette) */}
      {TIMELINE.map((sc) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        return (
          <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration} name={sc.title}>
            <Comp />
          </Sequence>
        );
      })}

      {/* Signature Devtrine BlinkWipe Transitions in Antigravity Electric Blue */}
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

      {/* Persistent Devtrine Studio Brand Badge (Top-Right Safe Area) */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255, 255, 255, 0.94)",
          border: "2px solid rgba(66, 133, 244, 0.26)",
          boxShadow: "0 14px 30px rgba(11, 15, 25, 0.16)",
          borderRadius: "50%",
          width: 78,
          height: 78,
          padding: 0,
          zIndex: 90,
        }}
      >
        <Img src={staticFile("images/devtrine-logo-removebg.png")} style={{ width: 56, objectFit: "contain" }} />
      </div>
    </AbsoluteFill>
  );
};
