// Build a module's scripts and sync them into Video Studio.
//   node content/build.mjs module1            → writes content/module1.json
//   node content/build.mjs module1 --sync     → also creates/updates scripts + rows in the app
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [mod = "module1", ...flags] = process.argv.slice(2);
const dir = path.join(import.meta.dirname, mod);
const files = fs.readdirSync(dir).filter((f) => /^s\d+.*\.mjs$/.test(f)).sort();
const items = [];
for (const f of files) items.push(...(await import(pathToFileURL(path.join(dir, f)).href)).default);
const out = path.join(import.meta.dirname, `${mod}.json`);
fs.writeFileSync(out, JSON.stringify({ items }, null, 2));
console.log(`${items.length} videos → ${out}`);

// Real-length estimate, calibrated on the 64 Module 1 renders (83.0 min real ≈ 19.5 chars/s of speech at speed 1, plus pauses
// that the pipeline scales with speed: lead-in .30, sentence gap .45, scene tail .80; 10-frame transitions).
const speedArg = flags.find((f) => f.startsWith("--speed="));
const SPEED = speedArg ? Number(speedArg.split("=")[1]) : 1;
const sceneSec = (sc) => {
  const text = sc.narration ?? "";
  const sentences = Math.max(1, text.split(/(?<=[.!?])\s+/).filter(Boolean).length);
  return (0.3 + 0.8 + 0.45 * (sentences - 1)) / SPEED + text.length / (19.5 * SPEED);
};
const videoSec = (v) => v.config.scenes.reduce((a, sc) => a + sceneSec(sc), 0) - (v.config.scenes.length - 1) * (10 / 30);
const total = items.reduce((a, v) => a + videoSec(v), 0);
if (flags.includes("--times")) for (const v of items) console.log(`${Math.round(videoSec(v)).toString().padStart(4)}s  ${v.title}`);
console.log(`≈ ${(total / 60).toFixed(1)} min total at speed ${SPEED} (avg ${Math.round(total / items.length)}s/video)`);

if (flags.includes("--sync")) {
  const API = process.env.STUDIO_URL || "http://localhost:5170";
  const call = async (method, url, body) => {
    const r = await fetch(API + url, { method, headers: { "content-type": "application/json" }, body: body && JSON.stringify(body) });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
    return j;
  };
  const briefFile = path.join(dir, "brief.json");
  const series = fs.existsSync(briefFile) ? JSON.parse(fs.readFileSync(briefFile, "utf8")).series : null;
  const folderName = { module1: "Claude Architect · Module 1", module2: "Claude Architect · Module 2", module3: "Claude Architect · Module 3", module4: "Claude Architect · Module 4" }[mod] ?? series?.folder ?? series?.name ?? mod;
  let state = await call("GET", "/api/state");
  let folder = state.folders.find((f) => f.name === folderName) ?? (await call("POST", "/api/folders", { name: folderName }));
  state = await call("GET", "/api/state");
  const mine = state.scripts.filter((s) => s.folderId === folder.id);
  let created = 0, updated = 0;
  const fresh = [];
  for (const it of items) {
    const s = mine.find((x) => x.name === it.title);
    if (s) {
      await call("PATCH", `/api/scripts/${s.id}`, { config: it.config });
      updated++;
    } else fresh.push(it);
  }
  if (fresh.length) {
    const r = await call("POST", `/api/folders/${folder.id}/import`, { items: fresh });
    created = r.added;
    if (r.errors?.length) console.error(r.errors);
  }
  console.log(`folder “${folderName}” (${folder.id}): ${created} new, ${updated} updated`);
}
