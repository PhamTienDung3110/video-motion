import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const STUDIO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const ROOT = path.resolve(STUDIO_DIR, "..");
export const WEB_DIR = path.join(STUDIO_DIR, "web");
export const TEMPLATES_DIR = path.join(STUDIO_DIR, "templates");
export const GALLERY_DIR = path.join(STUDIO_DIR, "gallery");

function pickDataDir() {
  if (process.env.STUDIO_DATA_DIR) return path.resolve(process.env.STUDIO_DATA_DIR);
  // Root disk on this machine is nearly full: keep renders on /mnt/D when it exists.
  try {
    fs.accessSync("/mnt/D", fs.constants.W_OK);
    return "/mnt/D/video-studio-data";
  } catch {
    return path.join(ROOT, "studio-data");
  }
}

export const DATA_DIR = pickDataDir();
export const JOBS_DIR = path.join(DATA_DIR, "jobs");
export const TMP_DIR = path.join(DATA_DIR, "tmp");
export const PREVIEWS_DIR = path.join(DATA_DIR, "previews");

// Remotion (and anything else using os.tmpdir()) writes frames to TMPDIR: keep it with the data dir,
// not on the nearly-full root disk.
fs.mkdirSync(TMP_DIR, { recursive: true });
if (!process.env.STUDIO_KEEP_TMPDIR) process.env.TMPDIR = TMP_DIR;
export const DB_FILE = path.join(DATA_DIR, "db.json");
export const GOOGLE_CREDENTIALS_FILE = path.join(DATA_DIR, "google-credentials.json");
export const GOOGLE_TOKEN_FILE = path.join(DATA_DIR, "google-token.json");

for (const dir of [DATA_DIR, JOBS_DIR, TMP_DIR, PREVIEWS_DIR]) fs.mkdirSync(dir, { recursive: true });

export const PORT = Number(process.env.PORT || 5170);
export const BASE_URL = `http://localhost:${PORT}`;
