// Print one course screen as compact readable text: node content/dump.mjs <screenId> [module]
import fs from "node:fs";
const [id, mod = "module1"] = process.argv.slice(2);
globalThis.window = {};
eval(fs.readFileSync(`${process.env.COURSE_SITE || "/home/dungpt3/claude"}/data/${mod}.vi.js`, "utf-8"));
const d = Object.entries(window).find(([k, v]) => /_VI$/.test(k) && v && v.screens)?.[1];
const sc = d.screens[id];
const SKIP = new Set(["id", "type", "tone", "variant", "screenNumber", "number", "gapAfter", "hideBullet", "requiredCount", "submitLabel", "skipLabel", "available"]);
const out = [];
const walk = (x, depth = 0, key = "") => {
  const pad = "  ".repeat(depth);
  if (typeof x === "string" || typeof x === "number" || typeof x === "boolean") return out.push(`${pad}${key ? key + ": " : ""}${x}`);
  if (Array.isArray(x)) return x.forEach((v) => walk(v, depth, ""));
  if (x && typeof x === "object") {
    if (x.type) out.push(`${pad}[${x.type}]`);
    for (const [k, v] of Object.entries(x)) if (!SKIP.has(k)) walk(v, depth + 1, typeof v === "object" ? "" : k);
  }
};
walk(sc);
console.log(out.join("\n"));
