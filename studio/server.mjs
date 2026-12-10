import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { BASE_URL, DATA_DIR, JOBS_DIR, PORT, PREVIEWS_DIR, TMP_DIR, WEB_DIR } from "./lib/paths.mjs";

process.env.TMPDIR = TMP_DIR; // Remotion/Chrome temp files go to the data disk, not the full root disk

const { db, flush, newId, now, save } = await import("./lib/store.mjs");
const catalog = await import("./lib/catalog.mjs");
const pipeline = await import("./lib/pipeline.mjs");
const drive = await import("./lib/drive.mjs");

// ---------------- helpers ----------------
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const json = (res, status, body, headers = {}) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(JSON.stringify(body));
};
const download = (res, filename, body) =>
  json(res, 200, body, { "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"` });

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 20 * 1024 * 1024) throw new HttpError(413, "Body quá lớn (tối đa 20 MB).");
    chunks.push(c);
  }
  const text = Buffer.concat(chunks).toString("utf-8");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "JSON không hợp lệ.");
  }
}
const need = (x, msg = "Không tìm thấy.") => {
  if (!x) throw new HttpError(404, msg);
  return x;
};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".jpg": "image/jpeg",
  ".mp3": "audio/mpeg",
  ".json": "application/json; charset=utf-8",
};

function sendFile(req, res, file, extraHeaders = {}) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) throw new HttpError(404, "Không có file.");
  const size = fs.statSync(file).size;
  const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const start = range[1] ? Number(range[1]) : size - Number(range[2]);
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    res.writeHead(206, {
      "Content-Type": type,
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      ...extraHeaders,
    });
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes", ...extraHeaders });
  fs.createReadStream(file).pipe(res);
}

// ---------------- view models ----------------
const ROW_FIELDS = [
  "id", "folderId", "title", "scriptId", "videoType", "output",
  "status", "stage", "progress", "message", "videoFile", "driveLink", "uploadError",
  "createdAt", "updatedAt", "finishedAt",
];
// A video is named after its script; the row keeps no title of its own any more.
const rowView = (r) => ({
  ...Object.fromEntries(ROW_FIELDS.map((k) => [k, r[k] ?? null])),
  title: db.scripts.find((s) => s.id === r.scriptId)?.name ?? r.title ?? "",
});

const galleryView = (g) => ({
  id: g.id,
  name: g.name,
  category: g.category,
  description: g.description,
  videoType: g.videoType,
  theme: g.config.theme ?? "midnight",
  sceneCount: g.config.scenes.length,
  sceneTypes: [...new Set(g.config.scenes.map((sc) => sc.type))],
  durationSec: Math.round(g.config.scenes.reduce((a, sc) => a + (Number(sc.durationSec) || 0), 0)),
  preview: pipeline.previewStatus(g),
});
const scriptView = (s) => ({
  id: s.id,
  name: s.name,
  source: s.source,
  folderId: s.folderId ?? null,
  sceneCount: s.config?.scenes?.length ?? 0,
  createdAt: s.createdAt,
});

function newRow(folderId, patch = {}) {
  return {
    id: newId("row"),
    folderId,
    title: "",
    scriptId: null,
    videoType: catalog.DEFAULT_VIDEO_TYPE,
    output: "drive",
    status: "idle",
    stage: null,
    progress: 0,
    message: "",
    log: [],
    createdAt: now(),
    updatedAt: now(),
    ...patch,
  };
}

function addScript(name, config, source, folderId = null) {
  const s = { id: newId("scr"), name, source, folderId, config, createdAt: now() };
  db.scripts.push(s);
  return s;
}

function exportItem(row) {
  const item = { title: row.title || undefined, videoType: row.videoType, output: row.output };
  const s = db.scripts.find((x) => x.id === row.scriptId);
  if (s) item.config = s.config;
  return item;
}

// ---------------- routes ----------------
const routes = [];
const route = (method, pattern, handler) => {
  const keys = [];
  const re = new RegExp(`^${pattern.replace(/:(\w+)/g, (_, k) => (keys.push(k), "([^/]+)"))}$`);
  routes.push({ method, re, keys, handler });
};

// Changes whenever a file under web/ changes, so open tabs know to reload the new UI.
const webVersion = () => {
  let max = 0;
  for (const f of fs.readdirSync(WEB_DIR)) max = Math.max(max, fs.statSync(path.join(WEB_DIR, f)).mtimeMs);
  return String(Math.round(max));
};

route("GET", "/api/state", () => ({
  webVersion: webVersion(),
  folders: db.folders,
  rows: db.rows.map(rowView),
  scripts: db.scripts.map(scriptView),
  videoTypes: catalog.VIDEO_TYPES,
  gallery: catalog.GALLERY.map(galleryView),
  settings: db.settings,
  drive: drive.status(),
}));

// folders
route("POST", "/api/folders", async ({ body }) => {
  const name = String(body.name || "").trim();
  if (!name) throw new HttpError(400, "Tên thư mục không được trống.");
  const f = { id: newId("fld"), name, createdAt: now() };
  db.folders.push(f);
  save();
  return f;
});
route("PATCH", "/api/folders/:id", async ({ params, body }) => {
  const f = need(db.folders.find((x) => x.id === params.id));
  if (body.name?.trim()) f.name = body.name.trim();
  save();
  return f;
});
route("DELETE", "/api/folders/:id", async ({ params }) => {
  const rows = db.rows.filter((r) => r.folderId === params.id);
  if (rows.some((r) => pipeline.isBusy(r.id))) throw new HttpError(409, "Thư mục còn video đang chạy — dừng trước khi xoá.");
  for (const r of rows) fs.rmSync(pipeline.jobDir(r.id), { recursive: true, force: true });
  db.rows = db.rows.filter((r) => r.folderId !== params.id);
  const gone = new Set(db.scripts.filter((s) => s.folderId === params.id).map((s) => s.id));
  db.scripts = db.scripts.filter((s) => !gone.has(s.id));
  for (const r of db.rows) if (gone.has(r.scriptId)) r.scriptId = null;
  db.folders = db.folders.filter((f) => f.id !== params.id);
  save();
  return { ok: true };
});
route("POST", "/api/folders/:id/rows", async ({ params, body }) => {
  need(db.folders.find((x) => x.id === params.id));
  const last = db.rows.filter((r) => r.folderId === params.id).at(-1);
  // New rows inherit the previous row's type/output so filling a batch is fast.
  const script = body.scriptId ? db.scripts.find((s) => s.id === body.scriptId) : null;
  const row = newRow(params.id, {
    scriptId: script?.id ?? null,
    title: script?.name ?? "",
    videoType: body.videoType ?? last?.videoType ?? catalog.DEFAULT_VIDEO_TYPE,
    output: body.output ?? last?.output ?? "drive",
  });
  db.rows.push(row);
  save();
  return rowView(row);
});
route("POST", "/api/folders/:id/run-all", async ({ params }) => {
  let n = 0;
  for (const r of db.rows.filter((x) => x.folderId === params.id && x.status !== "done"))
    if (pipeline.enqueue(r.id)) n++;
  return { queued: n };
});
route("POST", "/api/folders/:id/import", async ({ params, body }) => {
  need(db.folders.find((x) => x.id === params.id));
  const items = catalog.normalizeImport(body);
  const added = [];
  const errors = [];
  for (const it of items) {
    if (it.error) {
      errors.push(`#${it.index + 1} ${it.title ?? ""}: ${it.error}`);
      continue;
    }
    try {
      const patch = { title: it.title, videoType: it.videoType ?? catalog.DEFAULT_VIDEO_TYPE, output: it.output ?? "drive" };
      const config = catalog.validateConfig(it.config, patch.videoType);
      patch.scriptId = addScript(it.title, config, "Import JSON", params.id).id;
      const row = newRow(params.id, patch);
      db.rows.push(row);
      added.push(row.id);
    } catch (e) {
      errors.push(`#${it.index + 1} ${it.title}: ${e.message}`);
    }
  }
  save();
  return { added: added.length, errors };
});
route("GET", "/api/folders/:id/export", async ({ params, res }) => {
  const f = need(db.folders.find((x) => x.id === params.id));
  const items = db.rows.filter((r) => r.folderId === f.id).map(exportItem);
  download(res, `${catalog.slug(f.name) || "folder"}.json`, { folder: f.name, items });
});

// rows
route("PATCH", "/api/rows/:id", async ({ params, body }) => {
  const row = need(db.rows.find((r) => r.id === params.id));
  if (pipeline.isBusy(row.id)) throw new HttpError(409, "Video đang chạy — dừng trước khi sửa.");
  if (typeof body.title === "string") row.title = body.title;
  if ("scriptId" in body) row.scriptId = db.scripts.some((s) => s.id === body.scriptId) ? body.scriptId : null;
  if (catalog.VIDEO_TYPES.some((t) => t.id === body.videoType)) row.videoType = body.videoType;
  if (body.output === "drive" || body.output === "local") row.output = body.output;
  row.updatedAt = now();
  save();
  return rowView(row);
});
route("DELETE", "/api/rows/:id", async ({ params }) => {
  if (pipeline.isBusy(params.id)) throw new HttpError(409, "Video đang chạy — dừng trước khi xoá.");
  fs.rmSync(pipeline.jobDir(params.id), { recursive: true, force: true });
  db.rows = db.rows.filter((r) => r.id !== params.id);
  save();
  return { ok: true };
});
route("POST", "/api/rows/:id/run", async ({ params }) => {
  need(db.rows.find((r) => r.id === params.id));
  return { queued: pipeline.enqueue(params.id) };
});
route("POST", "/api/rows/:id/cancel", async ({ params }) => ({ canceled: pipeline.cancel(params.id) }));
route("POST", "/api/rows/:id/upload", async ({ params }) => {
  const row = need(db.rows.find((r) => r.id === params.id));
  const file = await pipeline.uploadRow(row);
  row.uploadError = null;
  row.message = "Hoàn tất · đã lên Drive";
  save();
  return file;
});
route("GET", "/api/rows/:id/script", async ({ params, res }) => {
  const row = need(db.rows.find((r) => r.id === params.id));
  const config = need(db.scripts.find((s) => s.id === row.scriptId), "Hàng này chưa chọn kịch bản.").config;
  download(res, `${catalog.slug(row.title) || row.id}.json`, { name: row.title, config });
});
route("GET", "/api/rows/:id/log", async ({ params }) => need(db.rows.find((r) => r.id === params.id)).log ?? []);

// scripts library
route("GET", "/api/scripts/:id", async ({ params }) => need(db.scripts.find((s) => s.id === params.id)));
route("GET", "/api/scripts/:id/export", async ({ params, res }) => {
  const s = need(db.scripts.find((x) => x.id === params.id));
  download(res, `${catalog.slug(s.name) || s.id}.json`, { name: s.name, config: s.config });
});
route("DELETE", "/api/scripts/:id", async ({ params }) => {
  const used = db.rows.filter((r) => r.scriptId === params.id).length;
  if (used) throw new HttpError(409, `Kịch bản đang được ${used} hàng video dùng.`);
  db.scripts = db.scripts.filter((s) => s.id !== params.id);
  save();
  return { ok: true };
});
route("PATCH", "/api/scripts/:id", async ({ params, body }) => {
  const s = need(db.scripts.find((x) => x.id === params.id));
  if (typeof body.name === "string" && body.name.trim()) s.name = body.name.trim();
  if ("folderId" in body) {
    if (body.folderId !== null && !db.folders.some((f) => f.id === body.folderId)) throw new HttpError(400, "Thư mục không tồn tại.");
    s.folderId = body.folderId;
  }
  // Replace the script content (validated the same way as an import).
  if (body.config !== undefined) {
    catalog.validateConfig(body.config, catalog.DEFAULT_VIDEO_TYPE);
    s.config = body.config;
    s.updatedAt = now();
  }
  save();
  return scriptView(s);
});
route("POST", "/api/scripts/:id/duplicate", async ({ params, body }) => {
  const s = need(db.scripts.find((x) => x.id === params.id));
  const folderId = body.folderId !== undefined ? body.folderId : s.folderId;
  const copy = addScript(`${s.name} (bản sao)`, structuredClone(s.config), "Nhân bản", folderId);
  save();
  return scriptView(copy);
});
route("POST", "/api/scripts/import", async ({ body, url }) => {
  const folderId = url.searchParams.get("folderId") || null;
  if (folderId && !db.folders.some((f) => f.id === folderId)) throw new HttpError(400, "Thư mục không tồn tại.");
  const items = catalog.normalizeImport(body);
  let added = 0;
  const errors = [];
  for (const it of items) {
    try {
      if (!it.config) throw new Error(it.error || "Không có `config` (kịch bản).");
      addScript(it.title, catalog.validateConfig(it.config, it.videoType), "Import JSON", folderId);
      added++;
    } catch (e) {
      errors.push(`#${it.index + 1} ${it.title ?? ""}: ${e.message}`);
    }
  }
  save();
  return { added, errors };
});
// template gallery (popular Reels formats)
route("GET", "/api/gallery/:id", async ({ params }) => need(catalog.galleryById(params.id)));
route("GET", "/api/gallery/:id/export", async ({ params, res }) => {
  const g = need(catalog.galleryById(params.id));
  download(res, `mau-${g.id}.json`, { items: [{ title: g.name, videoType: g.videoType, config: g.config }] });
});
route("POST", "/api/gallery/:id/preview", async ({ params }) => {
  pipeline.queuePreview(need(catalog.galleryById(params.id)), true);
  return { ok: true };
});
/** Copy a gallery template into a folder's script library, optionally adding a video row for it. */
route("POST", "/api/gallery/:id/use", async ({ params, body }) => {
  const g = need(catalog.galleryById(params.id));
  const folderId = body.folderId ?? null;
  if (folderId) need(db.folders.find((f) => f.id === folderId));
  const name = String(body.name || g.name).trim().slice(0, 120) || g.name;
  const script = addScript(name, structuredClone(g.config), "Mẫu video", folderId);
  let row = null;
  if (folderId && body.createRow) {
    row = newRow(folderId, { scriptId: script.id, title: name, videoType: g.videoType });
    db.rows.push(row);
  }
  save();
  return { scriptId: script.id, rowId: row?.id ?? null };
});

route("GET", "/api/template", async ({ res }) => download(res, "video-inputs-template.json", catalog.buildTemplate()));

// settings + drive
route("PATCH", "/api/settings", async ({ body }) => {
  const s = db.settings;
  if (body.engine === "vieneu" || body.engine === "edge") s.engine = body.engine;
  if (typeof body.voice === "string") s.voice = body.voice.trim();
  if (Number(body.speed) >= 0.7 && Number(body.speed) <= 2) s.speed = Number(body.speed);
  if (Number(body.bpm) >= 60 && Number(body.bpm) <= 160) s.bpm = Number(body.bpm);
  if (typeof body.driveRootName === "string" && body.driveRootName.trim() && body.driveRootName.trim() !== s.driveRootName) {
    s.driveRootName = body.driveRootName.trim();
    s.driveRootId = null;
    for (const f of db.folders) f.driveFolderId = null;
  }
  save();
  return s;
});
route("POST", "/api/drive/credentials", async ({ body }) => {
  drive.saveCredentials(body);
  return drive.status();
});
route("POST", "/api/drive/disconnect", async () => {
  drive.disconnect();
  return drive.status();
});
route("GET", "/api/drive/auth", async ({ res }) => {
  res.writeHead(302, { Location: drive.authUrl() });
  res.end();
});
route("GET", "/oauth/callback", async ({ url, res }) => {
  const err = url.searchParams.get("error");
  let msg = "Đã kết nối Google Drive.";
  try {
    if (err) throw new Error(err);
    await drive.handleCallback(url.searchParams.get("code"), url.searchParams.get("state"));
  } catch (e) {
    msg = `Kết nối Drive thất bại: ${e.message}`;
  }
  res.writeHead(302, { Location: `/#/?notice=${encodeURIComponent(msg)}` });
  res.end();
});

// media (job outputs) + static web
route("GET", "/media/:rowId/:file", async ({ req, res, params, url }) => {
  const name = params.file;
  if (!/^row_[a-f0-9]+$/.test(params.rowId) || name.includes("..") || name.includes("/"))
    throw new HttpError(400, "Đường dẫn lỗi.");
  const headers = url.searchParams.has("download")
    ? { "Content-Disposition": `attachment; filename="${encodeURIComponent(name)}"` }
    : {};
  sendFile(req, res, path.join(JOBS_DIR, params.rowId, name), headers);
});

route("GET", "/previews/:file", async ({ req, res, params }) => {
  if (!/^[a-z0-9-]+\.(mp4|jpg)$/.test(params.file)) throw new HttpError(400, "Đường dẫn lỗi.");
  // File names carry a content hash, so they can be cached for good.
  sendFile(req, res, path.join(PREVIEWS_DIR, params.file), { "Cache-Control": "public, max-age=31536000, immutable" });
});

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, BASE_URL);
  try {
    for (const r of routes) {
      if (r.method !== req.method) continue;
      const m = url.pathname.match(r.re);
      if (!m) continue;
      const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
      const body = ["POST", "PATCH", "PUT"].includes(req.method) ? await readBody(req) : null;
      const out = await r.handler({ req, res, url, params, body });
      if (!res.headersSent && out !== undefined) json(res, 200, out);
      return;
    }
    if (req.method !== "GET" || url.pathname.startsWith("/api/")) throw new HttpError(404, "Không có API này.");
    const file = path.join(WEB_DIR, url.pathname === "/" ? "index.html" : path.normalize(url.pathname));
    if (!file.startsWith(WEB_DIR)) throw new HttpError(400, "Đường dẫn lỗi.");
    sendFile(req, res, file, { "Cache-Control": "no-cache" });
  } catch (e) {
    if (!(e instanceof HttpError)) console.error(e);
    if (!res.headersSent) json(res, e.status || 500, { error: e.message });
    else res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Video Studio: ${BASE_URL}`);
  console.log(`Data: ${DATA_DIR}`);
});
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => (flush(), process.exit(0)));
