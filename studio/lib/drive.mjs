import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { BASE_URL, GOOGLE_CREDENTIALS_FILE, GOOGLE_TOKEN_FILE } from "./paths.mjs";

export const REDIRECT_URI = `${BASE_URL}/oauth/callback`;
const SCOPES = [
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/userinfo.email",
];

const readJson = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf-8")) : null);

function client() {
  const raw = readJson(GOOGLE_CREDENTIALS_FILE);
  const c = raw?.installed ?? raw?.web;
  return c?.client_id && c?.client_secret ? c : null;
}

export function saveCredentials(json) {
  const c = json?.installed ?? json?.web;
  if (!c?.client_id || !c?.client_secret)
    throw new Error("File không đúng: cần JSON OAuth client (có `installed` hoặc `web` với client_id, client_secret).");
  fs.writeFileSync(GOOGLE_CREDENTIALS_FILE, JSON.stringify(json, null, 2), { mode: 0o600 });
  if (fs.existsSync(GOOGLE_TOKEN_FILE)) fs.unlinkSync(GOOGLE_TOKEN_FILE);
}

export function status() {
  const token = readJson(GOOGLE_TOKEN_FILE);
  return {
    configured: Boolean(client()),
    connected: Boolean(client() && token?.refresh_token),
    email: token?.email ?? null,
    redirectUri: REDIRECT_URI,
  };
}

export function disconnect() {
  if (fs.existsSync(GOOGLE_TOKEN_FILE)) fs.unlinkSync(GOOGLE_TOKEN_FILE);
}

let pendingState = null;
export function authUrl() {
  const c = client();
  if (!c) throw new Error("Chưa có OAuth client. Dán credentials.json trong Cài đặt trước.");
  pendingState = crypto.randomBytes(12).toString("hex");
  const q = new URLSearchParams({
    client_id: c.client_id,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    scope: SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent",
    state: pendingState,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${q}`;
}

async function tokenRequest(params) {
  const c = client();
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: c.client_id, client_secret: c.client_secret, ...params }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`Google OAuth: ${body.error_description || body.error || res.status}`);
  return body;
}

export async function handleCallback(code, state) {
  if (!pendingState || state !== pendingState) throw new Error("OAuth state không khớp — thử kết nối lại.");
  pendingState = null;
  const t = await tokenRequest({ code, grant_type: "authorization_code", redirect_uri: REDIRECT_URI });
  if (!t.refresh_token) throw new Error("Google không trả refresh_token — hãy gỡ quyền app ở myaccount.google.com rồi kết nối lại.");
  let email = null;
  try {
    const u = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${t.access_token}` },
    }).then((r) => r.json());
    email = u.email ?? null;
  } catch {}
  fs.writeFileSync(
    GOOGLE_TOKEN_FILE,
    JSON.stringify({ ...t, email, expires_at: Date.now() + (t.expires_in - 60) * 1000 }, null, 2),
    { mode: 0o600 },
  );
}

async function accessToken() {
  const token = readJson(GOOGLE_TOKEN_FILE);
  if (!client() || !token?.refresh_token) throw new Error("Chưa kết nối Google Drive (Cài đặt → Kết nối Drive).");
  if (token.access_token && token.expires_at > Date.now()) return token.access_token;
  const t = await tokenRequest({ refresh_token: token.refresh_token, grant_type: "refresh_token" });
  const next = { ...token, access_token: t.access_token, expires_at: Date.now() + (t.expires_in - 60) * 1000 };
  fs.writeFileSync(GOOGLE_TOKEN_FILE, JSON.stringify(next, null, 2), { mode: 0o600 });
  return next.access_token;
}

async function api(url, init = {}) {
  const tok = await accessToken();
  const res = await fetch(url, { ...init, headers: { Authorization: `Bearer ${tok}`, ...(init.headers || {}) } });
  if (!res.ok) throw new Error(`Google Drive ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res;
}

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/'/g, "\\'");

/** Find (by id cache or name) or create a Drive folder. Returns its id. */
export async function ensureFolder(name, parentId, cachedId) {
  if (cachedId) {
    try {
      const f = await (await api(`https://www.googleapis.com/drive/v3/files/${cachedId}?fields=id,trashed`)).json();
      if (!f.trashed) return f.id;
    } catch {}
  }
  const q = [
    `name = '${esc(name)}'`,
    "mimeType = 'application/vnd.google-apps.folder'",
    "trashed = false",
    `'${parentId || "root"}' in parents`,
  ].join(" and ");
  const found = await (
    await api(`https://www.googleapis.com/drive/v3/files?${new URLSearchParams({ q, fields: "files(id)" })}`)
  ).json();
  if (found.files?.length) return found.files[0].id;
  const created = await (
    await api("https://www.googleapis.com/drive/v3/files?fields=id", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mimeType: "application/vnd.google-apps.folder", parents: [parentId || "root"] }),
    })
  ).json();
  return created.id;
}

/** Resumable upload (works for large mp4). Returns { id, webViewLink }. */
export async function uploadFile(filePath, name, parentId) {
  const size = fs.statSync(filePath).size;
  const init = await api(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,webViewLink",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": "video/mp4",
        "X-Upload-Content-Length": String(size),
      },
      body: JSON.stringify({ name: name || path.basename(filePath), parents: [parentId] }),
    },
  );
  const location = init.headers.get("location");
  const res = await fetch(location, {
    method: "PUT",
    headers: { "Content-Type": "video/mp4", "Content-Length": String(size) },
    body: fs.createReadStream(filePath),
    duplex: "half",
  });
  if (!res.ok) throw new Error(`Upload Drive lỗi ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}
