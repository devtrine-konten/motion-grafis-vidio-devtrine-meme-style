// Voice-Over Synchronizer for Devtrine Studio — Top 5 GitHub Repositories of 2026 (88.78s / 2685 frames)
// Uses `public/audio/vo/sync-voice.wav` directly as the master VO track.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VO_FILE = path.join(ROOT, "public/audio/vo/sync-voice.wav");

if (fs.existsSync(VO_FILE)) {
  const bytes = fs.statSync(VO_FILE).size;
  console.log(`Master VO verified: public/audio/vo/sync-voice.wav (${(bytes / 1024).toFixed(1)} KB)`);
} else {
  console.error("Missing public/audio/vo/sync-voice.wav!");
  process.exit(1);
}
