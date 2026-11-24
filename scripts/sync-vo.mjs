// Voice-Over Synchronizer for Devtrine Studio — Google Antigravity Token & Prompt Caching Audit (84.68s / 2541 frames)
// Uses `public/audio/vo/sync-vo.wav` directly as the master VO track.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VO_FILE = path.join(ROOT, "public/audio/vo/sync-vo.wav");

if (fs.existsSync(VO_FILE)) {
  const bytes = fs.statSync(VO_FILE).size;
  console.log(`Master VO verified: public/audio/vo/sync-vo.wav (${(bytes / 1024).toFixed(1)} KB)`);
} else {
  console.error("Missing public/audio/vo/sync-vo.wav!");
  process.exit(1);
}
