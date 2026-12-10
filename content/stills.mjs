// Layout check without TTS: render one still per scene of a built video.
//   node content/stills.mjs <module> <part> <outDir> [sceneType...]
// e.g. node content/stills.mjs module1 02.3 /tmp/x table quote
// Each scene is rendered alone, near its end (all elements animated in). No captions/audio.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { validateConfig } from "../studio/lib/catalog.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [mod, part, outDir, ...only] = process.argv.slice(2);
if (!outDir) throw new Error("usage: node content/stills.mjs <module> <part> <outDir> [sceneType...]");
const videos = JSON.parse(fs.readFileSync(path.join(ROOT, "content", `${mod}.json`), "utf8")).items;
const v = videos.find((x) => x.title.includes(`· ${part} ·`));
if (!v) throw new Error(`no video ${part}`);
fs.mkdirSync(outDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), publicDir: path.join(ROOT, "public") });
let i = 0;
for (const sc of v.config.scenes) {
  i++;
  const kind = sc.type === "showcase-zoom" ? sc.content.kind : sc.type;
  if (only.length && !only.some((o) => kind.includes(o) || sc.type.includes(o))) continue;
  const config = validateConfig({ ...v.config, scenes: [{ ...sc, durationSec: 7, ...(sc.revealAtSec ? { revealAtSec: 3 } : {}) }] }, v.videoType);
  const inputProps = { config };
  const composition = await selectComposition({ serveUrl, id: "DynamicReel", inputProps });
  const output = path.join(outDir, `${part}-${String(i).padStart(2, "0")}-${kind}.jpg`);
  await renderStill({ composition, serveUrl, output, inputProps, frame: Math.min(composition.durationInFrames - 1, 200), imageFormat: "jpeg", scale: 0.4 });
  console.log(output);
}
