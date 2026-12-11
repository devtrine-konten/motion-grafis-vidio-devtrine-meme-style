import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";
import { autoBlink, easeOut, easeOutExpo, floatY, keys, lerp, shake, spr } from "../lib/anim";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { DevtrineMascot } from "../components/DevtrineMascot";
import { ProjectShowcase } from "../components/Explainers";
import { Header, KineticText } from "../components/KineticTypography";
import { MemeSticker } from "../components/MemeKit";
import { Sfx } from "../components/SoundEffect";
import { Subtitles } from "../components/Subtitles";

const DEV_APPS = [
  { name: "Neovim", at: 120 },
  { name: "Ghostty", at: 145 },
  { name: "Docker", at: 170 },
  { name: "Lazygit", at: 195 },
];

export const Scene04Repo4Omarchy: React.FC = () => {
  const frame = useCurrentFrame();
  const isCool = frame >= 250;

  const shk = shake(frame, 29, 8, 8);
  const camScale = keys(frame, [0, 52, 160, 250, 412], [1, 1.025, 1.045, 1.02, 1.04]);
  const appsReveal = spr(frame, 120, { damping: 14, stiffness: 200 });
  const strikeProgress = lerp(frame, [252, 268], [0, 1], easeOut);
  const splitWipe = isCool ? lerp(frame, [250, 290], [18, 94], easeOutExpo) : 100;
  const cmdText = "$ omarchy-setup --ready ✓";
  const cmdChars = frame >= 135 ? Math.min(cmdText.length, Math.floor((frame - 135) * 0.9)) : 0;
  const mascotX = keys(frame, [0, 245, 265, 412], [540, 540, 505, 505]);

  return (
    <Background variant="editorialStone" drift={1.0} watermark="04" codeLabel="REPO #04 · OS">
      <Camera scale={camScale} x={shk.x} y={shk.y} focusX={540} focusY={680}>
        <Header
          tone="light"
          kicker="REPO 04 · ARCH LINUX FOR DEVS"
          title="Nomor 4: Omarchy"
          highlight={["4:", "Omarchy"]}
        />

        {/* Real Omarchy Visual (square borderRadius: 0) + Animated Hyprland Tiling & Split-Wipe */}
        <ProjectShowcase
          src="image-vidio/github2026/projects/omarchy-desktop.png"
          label="omacom/omarchy · Arch + Hyprland"
          x={540}
          y={570}
          w={910}
          h={475}
          at={10}
          dark={false}
        >
          {/* Square Animated Hyprland Tiling 1px Cyan Frame Guides (f < 250) */}
          {!isCool && (
            <div
              style={{
                position: "absolute",
                inset: 14,
                display: "grid",
                gridTemplateColumns: "1.2fr 1fr",
                gap: 10,
                pointerEvents: "none",
                opacity: lerp(frame, [28, 45], [0, 0.7]),
              }}
            >
              <div style={{ border: "1px solid rgba(12, 192, 223, 0.45)", borderRadius: 0 }} />
              <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 10 }}>
                <div style={{ border: "1px solid rgba(12, 192, 223, 0.35)", borderRadius: 0 }} />
                <div style={{ border: "1px solid rgba(12, 192, 223, 0.35)", borderRadius: 0 }} />
              </div>
            </div>
          )}

          {isCool && splitWipe < 99 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#0B0E11",
                clipPath: `inset(0% ${splitWipe}% 0% 0%)`,
                padding: "36px 40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 14,
                zIndex: 3,
              }}
            >
              <div style={{ fontFamily: FONT.mono, fontSize: 18, color: C.alert, fontWeight: 700 }}>
                ERROR: hyprland.conf manual setup (72h)
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 16, color: C.mutedDark }}>
                $ pacman -S waybar rofi kitty ... failed
              </div>
            </div>
          )}

          {isCool && splitWipe > 18 && splitWipe < 94 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${100 - splitWipe}%`,
                width: 3,
                backgroundColor: C.cyanLight,
                boxShadow: `0 0 24px ${C.cyan}`,
                zIndex: 4,
              }}
            />
          )}

          <div
            style={{
              position: "absolute",
              bottom: 14,
              right: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(7,7,7,0.82)",
              padding: "7px 14px",
              borderRadius: 999,
              border: "1px solid rgba(12, 192, 223, 0.32)",
              zIndex: 5,
            }}
          >
            <Img src={staticFile("image-vidio/github2026/archlinux.svg")} style={{ width: 18, height: 18 }} />
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, color: C.white }}>ARCH</span>
            <span style={{ width: 1, height: 12, backgroundColor: "rgba(255,255,255,0.28)" }} />
            <Img src={staticFile("image-vidio/github2026/hyprland.svg")} style={{ width: 18, height: 18 }} />
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 13, color: C.cyanLight }}>HYPRLAND</span>
          </div>
        </ProjectShowcase>

        {/* Animated Dev Stack Launcher Bar + Live Terminal Command */}
        <div
          style={{
            position: "absolute",
            top: 865,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: frame >= 120 ? appsReveal : 0,
            transform: `translateY(${Math.round((1 - appsReveal) * 18)}px)`,
            zIndex: 16,
          }}
        >
          <div style={{ width: "100%", height: 1, backgroundColor: C.hairlineLight }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 0",
            }}
          >
            {DEV_APPS.map((app, i) => {
              const active = frame >= app.at;
              return (
                <React.Fragment key={app.name}>
                  <div
                    style={{
                      padding: "8px 20px",
                      borderRadius: 999,
                      backgroundColor: active ? C.inkLight : "transparent",
                      color: active ? C.cyanLight : C.mutedLight,
                      fontFamily: FONT.mono,
                      fontWeight: 800,
                      fontSize: 21,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {app.name}
                  </div>
                  {i < DEV_APPS.length - 1 && (
                    <span style={{ width: 1, height: 22, backgroundColor: C.hairlineLight }} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ width: "100%", height: 1, backgroundColor: C.hairlineLight }} />
          {cmdChars > 0 && (
            <div
              style={{
                fontFamily: FONT.mono,
                fontWeight: 700,
                fontSize: 18,
                color: C.cyanDeep,
                letterSpacing: "0.04em",
              }}
            >
              {cmdText.slice(0, cmdChars)}
            </div>
          )}
        </div>

        {/* Aesthetic Comparison Typographic Contrast (f >= 250) */}
        {isCool ? (
          <div
            style={{
              position: "absolute",
              top: 1035,
              left: 84,
              right: 600,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 10,
              zIndex: 18,
            }}
          >
            <div style={{ position: "relative", display: "inline-block" }}>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 22,
                  letterSpacing: "0.1em",
                  color: C.mutedLight,
                }}
              >
                3 HARI CONFIG
              </span>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  height: 2.5,
                  width: `${Math.round(strikeProgress * 100)}%`,
                  backgroundColor: C.cyanDeep,
                }}
              />
            </div>

            <KineticText
              text="5 MENIT AESTHETIC"
              start={254}
              stagger={4}
              size={60}
              align="left"
              baseWeight={900}
              highlightWeight={900}
              color={C.inkLight}
              highlight={["AESTHETIC"]}
              highlightColor={C.cyanDeep}
              variant="rise"
              letterSpacing={-0.045}
            />
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              top: 1085,
              left: 84,
              right: 84,
              textAlign: "center",
              fontFamily: FONT.mono,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: "0.2em",
              color: C.mutedLight,
              opacity: frame >= 160 ? 1 : 0,
            }}
          >
            READY OUT OF THE BOX · DEVELOPER EDITION
          </div>
        )}

        {/* Full-Color Meme Cutout */}
        <MemeSticker
          src="memes/chad_gojo.jpg"
          x={845}
          y={1325}
          w={250}
          h={250}
          at={252}
          rotate={-2}
          backdropCircle
        />

        {/* Expressive Devtrine Mascot Host */}
        <div style={{ position: "relative", zIndex: 30 }}>
          <DevtrineMascot
            x={mascotX}
            y={1425 + floatY(frame, 5, 0.14)}
            size={122}
            expression={isCool ? "cool" : "amazed"}
            sunglasses={isCool}
            blink={autoBlink(frame, 18)}
            frame={frame}
            shadow
          />
        </div>
      </Camera>

      <Subtitles
        tone="light"
        cues={[
          { from: 6, to: 50, text: "Nomor 4, Omarchy!", hi: ["4,", "Omarchy!"] },
          {
            from: 59,
            to: 154,
            text: "Ini sistem Linux berbasis Arch yang sudah dilengkapi",
            hi: ["Linux", "Arch"],
          },
          {
            from: 155,
            to: 228,
            text: "desktop, aplikasi, dan konfigurasi untuk developer.",
            hi: ["desktop,", "aplikasi,", "developer."],
          },
          {
            from: 250,
            to: 308,
            text: "Cocok buat yang mau Linux aesthetic",
            hi: ["Linux", "aesthetic"],
          },
          {
            from: 310,
            to: 405,
            text: "tanpa harus menghabiskan waktu berhari-hari buat konfigurasi!",
            hi: ["berhari-hari", "konfigurasi!"],
          },
        ]}
      />

      <Sfx name="whoosh" at={6} volume={0.75} />
      <Sfx name="impact" at={29} volume={0.85} />
      <Sfx name="typing" at={120} volume={0.7} duration={30} />
      <Sfx name="shimmer" at={252} volume={0.7} duration={36} />
      <Sfx name="meme_wow" at={310} volume={0.8} duration={32} />
    </Background>
  );
};
