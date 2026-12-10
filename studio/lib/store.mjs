import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DB_FILE, TEMPLATES_DIR } from "./paths.mjs";

export const newId = (prefix) => `${prefix}_${crypto.randomBytes(5).toString("hex")}`;
export const now = () => new Date().toISOString();

const DEFAULT_SETTINGS = {
  engine: "vieneu", // vieneu | edge
  voice: "", // empty = engine default
  speed: 1.0,
  bpm: 110,
  driveRootName: "Video Studio",
};

function seedScripts() {
  const scripts = [];
  for (const file of fs.readdirSync(TEMPLATES_DIR).filter((f) => f.endsWith(".json")).sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(TEMPLATES_DIR, file), "utf-8"));
    scripts.push({
      id: newId("scr"),
      name: data.name,
      source: "Mẫu có sẵn",
      folderId: null, // null = "Mẫu chung", visible from every folder
      config: data.config,
      createdAt: now(),
    });
  }
  return scripts;
}

function load() {
  if (fs.existsSync(DB_FILE)) {
    const db = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
    db.settings = { ...DEFAULT_SETTINGS, ...(db.settings || {}) };
    db.folders ??= [];
    db.rows ??= [];
    db.scripts ??= [];
    return db;
  }
  return { folders: [], rows: [], scripts: seedScripts(), settings: { ...DEFAULT_SETTINGS } };
}

export const db = load();

let saveTimer = null;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 150);
}
export function flush() {
  clearTimeout(saveTimer);
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

// Migration: AI prompt mode was removed — every row now points at a library script,
// and every script belongs to a video folder (or null = shared templates).
for (const row of db.rows) {
  if ("promptMode" in row) {
    if (row.promptMode === "ai" && row.generated?.config) {
      const s = { id: newId("scr"), name: row.title || "Kịch bản AI", source: "Lưu từ AI", folderId: row.folderId, config: row.generated.config, createdAt: now() };
      db.scripts.push(s);
      row.scriptId = s.id;
    } else if (row.promptMode === "ai") row.scriptId = null;
    delete row.promptMode;
    delete row.prompt;
    delete row.generated;
  }
}
for (const s of db.scripts) {
  if (!("folderId" in s)) s.folderId = db.rows.find((r) => r.scriptId === s.id)?.folderId ?? null;
}

// Jobs interrupted by a restart cannot resume: mark them so the user can re-run.
for (const row of db.rows) {
  if (row.status === "running" || row.status === "queued") {
    row.status = "error";
    row.message = "Bị dừng vì server khởi động lại — bấm Chạy để chạy lại.";
  }
}
flush();
