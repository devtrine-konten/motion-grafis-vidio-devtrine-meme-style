import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const interTight = loadInterTight("normal", { weights: ["500", "600", "700", "800", "900"], subsets: ["latin"] });
const spaceGrotesk = loadSpaceGrotesk("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["500", "700", "800"], subsets: ["latin"] });

export const FONT = {
  sans: interTight.fontFamily,
  display: spaceGrotesk.fontFamily,
  mono: mono.fontFamily,
};

/**
 * Devtrine Studio × Google Antigravity Theme Palette
 * Ethereal cloud-white (#F5F8FF), obsidian midnight (#0B0F19 / #121826),
 * Antigravity electric blue (#2563EB / #4285F4), sky cyan (#38BDF8),
 * Gemini 4 Neon orange (#F97316), alert red (#EA4335 / #E11D48), and emerald (#10B981).
 */
export const C = {
  // Devtrine mascot brand (preserved)
  cyan: "#0CC0DF",
  cyanLight: "#5EE1E6",
  cyanPale: "#D9F7F9",

  // Google Antigravity Core Tokens
  agDeep: "#0B0F19",
  agSurface: "#121826",
  agBlue: "#2563EB",
  agBlueBright: "#4285F4",
  agSky: "#38BDF8",
  agIce: "#DBEAFE",
  agNeon: "#F97316",
  agAmber: "#FBBC05",
  agRed: "#EA4335",
  agGreen: "#34A853",

  // Remapped shared studio aliases so all components inherit Antigravity colors
  perlDeep: "#0B0F19",
  perlTeal: "#2563EB",
  perlBlue: "#4285F4",
  perlSky: "#38BDF8",
  perlIce: "#DBEAFE",
  camelGold: "#F97316",
  camelDark: "#C2410C",
  camelSand: "#FFEDD5",
  neonOrange: "#F97316",

  luaDeep: "#0B0F19",
  luaNavy: "#2563EB",
  luaBlue: "#4285F4",
  luaSky: "#38BDF8",
  luaIce: "#DBEAFE",
  purple: "#2563EB",
  purpleLight: "#DBEAFE",

  // Crisp Studio Neutrals & Functional Accents
  black: "#0B0F19",
  charcoal: "#0F172A",
  ink: "#0F172A",
  slate: "#475569",
  paper: "#F5F8FF",
  paperGrid: "#DCE8FA",
  white: "#FFFFFF",
  yellow: "#F97316",
  red: "#E11D48",
  green: "#10B981",
  kraft: "#D4A373",
  sepia: "#EFECE6",
  sepiaDark: "#4B483F",
  sepiaInk: "#1B1A17",
  sepiaRed: "#2563EB",
};

export const W = 1080;
export const H = 1920;

/** Safe area for TikTok / Reels / Shorts UI overlays. */
export const SAFE = { top: 220, bottom: 1540, left: 90, right: 990 };

/** Master Audio Volume Settings */
export const AUDIO = {
  sfx: 0.48,
  bgm: 0.15,
  vo: 1.0,
};
