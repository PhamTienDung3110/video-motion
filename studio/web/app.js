// Video Studio — single-page UI (no build step).
const app = document.getElementById("app");
const fileInput = document.getElementById("file-input");
let state = null;
let renderedKey = ""; // structure signature of the current page; data-only changes patch in place

// ---------------- utils ----------------
const h = (tag, attrs = {}, ...children) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else if (k === "value") el.value = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
  return el;
};
const icon = (paths) => h("span", { html: `<svg viewBox="0 0 24 24">${paths}</svg>`, style: "display:inline-flex" });
const I = {
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M7 5l12 7-12 7z" fill="currentColor"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  drive: '<path d="M8 3h8l6 10-4 7H6l-4-7z"/><path d="M8 3l6 10h8M2 13h12l-4 7"/>',
};

async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = res.headers.get("content-type")?.includes("json") ? await res.json() : null;
  if (!res.ok) throw new Error(data?.error || `Lỗi ${res.status}`);
  return data;
}
const run = (fn) => async (...a) => {
  try {
    await fn(...a);
  } catch (e) {
    toast(e.message, "err");
  }
};

function toast(text, kind = "ok", ms = 4200) {
  const t = h("div", { class: `toast ${kind}` }, text);
  document.getElementById("toasts").append(t);
  setTimeout(() => t.remove(), ms);
}

function modal({ title, body, foot = [], wide = false, cls = "" }) {
  const close = () => {
    back.querySelectorAll("video").forEach((v) => v.pause());
    back.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e) => e.key === "Escape" && close();
  document.addEventListener("keydown", onKey);
  const back = h(
    "div",
    { class: "backdrop", onmousedown: (e) => e.target === back && close() },
    h(
      "div",
      { class: `modal ${wide ? "wide" : ""} ${cls}`, role: "dialog", "aria-modal": "true" },
      h("div", { class: "modal-head" }, h("h2", {}, title), h("button", { class: "icon-btn", onclick: close, "aria-label": "Đóng" }, icon(I.x))),
      h("div", { class: "modal-body" }, body),
      foot.length ? h("div", { class: "modal-foot" }, foot) : null,
    ),
  );
  document.body.append(back);
  back.querySelector("input, textarea")?.focus();
  return close;
}

function prompt2(title, label, initial = "", okText = "Lưu") {
  return new Promise((resolve) => {
    const input = h("input", { type: "text", value: initial });
    let close;
    const ok = () => {
      const v = input.value.trim();
      if (!v) return input.focus();
      close();
      resolve(v);
    };
    input.addEventListener("keydown", (e) => e.key === "Enter" && ok());
    close = modal({
      title,
      body: h("label", { class: "field" }, label, input),
      foot: [h("button", { onclick: () => (close(), resolve(null)) }, "Huỷ"), h("button", { class: "btn-primary", onclick: ok }, okText)],
    });
  });
}

function confirm2(title, text, okText = "Xoá") {
  return new Promise((resolve) => {
    let close;
    close = modal({
      title,
      body: h("p", { style: "margin:0;color:var(--text-2)" }, text),
      foot: [
        h("button", { onclick: () => (close(), resolve(false)) }, "Huỷ"),
        h("button", { class: "btn-primary", style: "background:#dc2626;border-color:#dc2626", onclick: () => (close(), resolve(true)) }, okText),
      ],
    });
  });
}

function pickJsonFiles() {
  return new Promise((resolve) => {
    fileInput.value = "";
    fileInput.onchange = async () => {
      const out = [];
      for (const f of fileInput.files) {
        try {
          out.push({ name: f.name, json: JSON.parse(await f.text()) });
        } catch {
          toast(`${f.name}: không phải JSON hợp lệ`, "err");
        }
      }
      resolve(out);
    };
    fileInput.click();
  });
}

const fmtTime = (iso) => (iso ? new Date(iso).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : "");
const isActive = (r) => r.status === "running" || r.status === "queued";

// ---------------- data ----------------
// render(true) after user actions; background polls patch in place.
let loadedWebVersion = null;
async function refresh(force = false) {
  state = await api("GET", "/api/state");
  // Server has a newer UI than this tab is running: reload instead of rendering with stale code.
  loadedWebVersion ??= state.webVersion;
  if (state.webVersion !== loadedWebVersion && !document.querySelector(".modal")) return location.reload();
  render(force);
}
let pollTimer;
function schedulePoll() {
  clearTimeout(pollTimer);
  const busy = state?.rows.some(isActive) || (parseRoute().name === "templates" && state?.gallery.some((g) => g.preview.state === "queued" || g.preview.state === "rendering"));
  pollTimer = setTimeout(async () => {
    try {
      await refresh();
    } catch {}
    schedulePoll();
  }, busy ? 1200 : 5000);
}

// ---------------- chrome ----------------
function renderChrome(route) {
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === route));
  const d = state.drive;
  const pill = document.getElementById("drive-pill");
  pill.className = `pill pill-btn ${d.connected ? "ok" : "warn"}`;
  pill.replaceChildren(h("span", { class: "dot" }), d.connected ? `Drive: ${d.email || "đã kết nối"}` : "Drive: chưa kết nối");
  const running = state.rows.filter((r) => r.status === "running").length;
  const queued = state.rows.filter((r) => r.status === "queued").length;
  const q = document.getElementById("queue-pill");
  q.className = "pill busy";
  q.style.display = running || queued ? "" : "none";
  q.replaceChildren(h("span", { class: "dot" }), `Đang chạy ${running} · chờ ${queued}`);
}

// ---------------- home ----------------
function folderStats(fid) {
  const rows = state.rows.filter((r) => r.folderId === fid);
  return {
    total: rows.length,
    done: rows.filter((r) => r.status === "done").length,
    active: rows.filter(isActive).length,
    error: rows.filter((r) => r.status === "error").length,
  };
}

const createFolder = run(async () => {
  const name = await prompt2("Thư mục mới", "Tên thư mục", "", "Tạo");
  if (!name) return;
  const f = await api("POST", "/api/folders", { name });
  location.hash = `#/f/${f.id}`;
});

function renderHome() {
  const cards = state.folders.map((f) => {
    const s = folderStats(f.id);
    return h(
      "div",
      { class: "folder-card", onclick: (e) => !e.target.closest(".menu") && (location.hash = `#/f/${f.id}`) },
      h("div", { class: "ico" }, icon(I.folder)),
      h("div", { class: "name" }, f.name),
      h(
        "div",
        { class: "meta" },
        h("span", {}, `${s.total} video`),
        s.done ? h("span", { style: "color:var(--green)" }, `${s.done} xong`) : null,
        s.active ? h("span", { style: "color:var(--accent-2)" }, `${s.active} đang chạy`) : null,
        s.error ? h("span", { style: "color:var(--red)" }, `${s.error} lỗi`) : null,
      ),
      folderMenu(f),
    );
  });
  app.replaceChildren(
    h(
      "div",
      { class: "page-head" },
      h("div", {}, h("h1", {}, "Thư mục video"), h("div", { class: "sub" }, "Mỗi thư mục là một nhóm video, khi lên Drive cũng nằm trong thư mục cùng tên.")),
      h("div", { class: "actions" }, h("button", { class: "btn-primary", onclick: createFolder }, icon(I.plus), "Thư mục mới")),
    ),
    state.folders.length
      ? h("div", { class: "folder-grid" }, cards, h("div", { class: "folder-card new", onclick: createFolder }, icon(I.plus), "Thư mục mới"))
      : h(
          "div",
          { class: "empty" },
          h("h3", {}, "Chưa có thư mục nào"),
          h("div", {}, "Tạo thư mục đầu tiên, rồi thêm các hàng video vào trong."),
          h("div", { class: "actions" }, h("button", { class: "btn-primary", onclick: createFolder }, icon(I.plus), "Tạo thư mục")),
        ),
  );
}

function folderMenu(f) {
  return h(
    "details",
    { class: "menu" },
    h("summary", { class: "btn icon-btn", "aria-label": "Tuỳ chọn" }, icon(I.more)),
    h(
      "div",
      { class: "menu-list" },
      h("button", { onclick: run(async () => {
        const name = await prompt2("Đổi tên thư mục", "Tên mới", f.name);
        if (name) await api("PATCH", `/api/folders/${f.id}`, { name }), refresh();
      }) }, "Đổi tên"),
      h("a", { href: `/api/folders/${f.id}/export` }, "Export JSON"),
      h("div", { class: "sep" }),
      h("button", { class: "danger", onclick: run(async () => {
        const n = folderStats(f.id).total;
        if (!(await confirm2("Xoá thư mục?", `Xoá “${f.name}” cùng ${n} hàng video và file render trên máy. Video đã lên Drive vẫn giữ nguyên.`))) return;
        await api("DELETE", `/api/folders/${f.id}`);
        if (location.hash.includes(f.id)) location.hash = "#/";
        refresh();
      }) }, "Xoá thư mục"),
    ),
  );
}

// ---------------- folder ----------------
const STAGES = [
  ["script", "Kịch bản"],
  ["audio", "Giọng đọc"],
  ["render", "Render"],
  ["upload", "Drive"],
];
const STATUS_LABEL = { idle: "Chưa chạy", queued: "Đang chờ", running: "Đang chạy", done: "Hoàn tất", error: "Lỗi", canceled: "Đã dừng" };

const pendingEdits = new Map();
function patchRow(id, patch, delay = 0) {
  const prev = pendingEdits.get(id);
  clearTimeout(prev?.timer);
  const merged = { ...(prev?.patch || {}), ...patch };
  const timer = setTimeout(run(async () => {
    pendingEdits.delete(id);
    const updated = await api("PATCH", `/api/rows/${id}`, merged);
    const i = state.rows.findIndex((r) => r.id === id);
    if (i >= 0) state.rows[i] = updated;
  }), delay);
  pendingEdits.set(id, { timer, patch: merged });
}
async function flushEdits(id) {
  const p = pendingEdits.get(id);
  if (!p) return;
  clearTimeout(p.timer);
  pendingEdits.delete(id);
  await api("PATCH", `/api/rows/${id}`, p.patch);
}

function statusBlock(r) {
  const stageIdx = STAGES.findIndex(([k]) => k === r.stage);
  const steps = STAGES.map(([k], i) => {
    let cls = "";
    if (r.status === "done") cls = k === "upload" && r.output !== "drive" ? "" : "done";
    else if (r.status === "running") cls = i < stageIdx ? "done" : i === stageIdx ? "active" : "";
    const span = h("span", { class: cls });
    if (cls === "active") {
      const local = k === "render" ? Math.min(100, Math.max(5, ((r.progress - 40) / 50) * 100)) : 45;
      span.style.setProperty("--p", `${local}%`);
    }
    return span;
  });
  const links = [];
  if (r.videoFile) {
    const [rid, file] = r.videoFile.split("/");
    links.push(h("a", { href: "#", onclick: (e) => (e.preventDefault(), showVideo(r)) }, "▶ Xem video"));
    links.push(h("a", { href: `/media/${rid}/${encodeURIComponent(file)}?download=1` }, "Tải MP4"));
  }
  if (r.driveLink) links.push(h("a", { href: r.driveLink, target: "_blank", rel: "noopener" }, "Mở trên Drive ↗"));
  return h(
    "div",
    { class: "status" },
    h("span", { class: `badge ${r.status}` }, STATUS_LABEL[r.status] || r.status, r.status === "running" ? ` · ${r.progress}%` : ""),
    r.status === "running" || r.status === "done" ? [h("div", { class: "steps" }, steps), h("div", { class: "steps-label" }, STAGES.map(([, l]) => h("span", {}, l)))] : null,
    r.message ? h("div", { class: `msg ${r.status === "error" || r.uploadError ? "err" : ""}`, title: r.message }, r.message) : null,
    links.length ? h("div", { class: "links" }, links) : null,
  );
}

function rowActions(r) {
  const active = isActive(r);
  const main = active
    ? h("button", { class: "btn-sm", onclick: run(async () => (await api("POST", `/api/rows/${r.id}/cancel`), refresh())) }, icon(I.stop), "Dừng")
    : h("button", { class: "btn-sm btn-primary", onclick: run(async () => {
        await flushEdits(r.id);
        await api("POST", `/api/rows/${r.id}/run`);
        refresh();
      }) }, icon(I.play), r.status === "done" ? "Chạy lại" : "Chạy");
  const menu = h(
    "details",
    { class: "menu" },
    h("summary", { class: "btn btn-sm icon-btn", "aria-label": "Tuỳ chọn hàng" }, icon(I.more)),
    h(
      "div",
      { class: "menu-list" },
      h("button", { onclick: () => showLog(r) }, "Xem nhật ký"),
      h("button", { disabled: !r.scriptId, onclick: () => (location.href = `/api/rows/${r.id}/script`) }, "Tải kịch bản JSON"),
      h("button", { disabled: !r.scriptId, onclick: () => viewScript(state.scripts.find((s) => s.id === r.scriptId) || { id: r.scriptId, name: r.title }) }, "Xem kịch bản"),
      h("button", { disabled: active || !r.videoFile, onclick: run(async () => {
        toast("Đang tải lên Drive…");
        await api("POST", `/api/rows/${r.id}/upload`);
        toast("Đã tải lên Google Drive.");
        refresh();
      }) }, icon(I.upload), "Tải lên Drive"),
      h("div", { class: "sep" }),
      h("button", { class: "danger", disabled: active, onclick: run(async () => {
        if (!(await confirm2("Xoá hàng?", "Xoá hàng video này và file render trên máy."))) return;
        await api("DELETE", `/api/rows/${r.id}`);
        refresh();
      }) }, "Xoá hàng"),
    ),
  );
  return [main, menu];
}

function rowEl(r, idx) {
  const locked = isActive(r);
  const vt = state.videoTypes.find((t) => t.id === r.videoType);
  const own = state.scripts.filter((s) => s.folderId === r.folderId);
  const shared = state.scripts.filter((s) => !s.folderId);
  const current = state.scripts.find((s) => s.id === r.scriptId);
  const opt = (s) => h("option", { value: s.id, selected: s.id === r.scriptId }, `${s.name} · ${s.sceneCount} cảnh`);
  const scriptSelect = h(
    "select",
    {
      disabled: locked,
      class: r.scriptId ? "" : "unset",
      onchange: (e) => {
        const s = state.scripts.find((x) => x.id === e.target.value);
        e.target.classList.toggle("unset", !s);
        patchRow(r.id, { scriptId: s?.id ?? null }); // the video is named after its script
      },
    },
    h("option", { value: "" }, own.length || shared.length ? "— Chọn kịch bản —" : "Thư viện trống — import kịch bản trước"),
    own.length ? h("optgroup", { label: "Kịch bản của thư mục này" }, own.map(opt)) : null,
    shared.length ? h("optgroup", { label: "Mẫu chung" }, shared.map(opt)) : null,
    current && current.folderId && current.folderId !== r.folderId ? h("optgroup", { label: "Thư mục khác" }, opt(current)) : null,
  );

  return h(
    "div",
    { class: `vrow ${r.status === "running" ? "running" : ""}`, "data-row": r.id },
    h("div", { class: "idx" }, String(idx + 1)),
    h(
      "div",
      { class: "prompt-cell" },
      h("div", { class: "prompt-top" }, scriptSelect),
    ),
    h(
      "div",
      {},
      h(
        "select",
        { disabled: locked, onchange: (e) => (patchRow(r.id, { videoType: e.target.value }), (e.target.nextSibling.textContent = state.videoTypes.find((t) => t.id === e.target.value)?.description || "")) },
        state.videoTypes.map((t) => h("option", { value: t.id, selected: t.id === r.videoType }, t.name)),
      ),
      h("div", { class: "type-desc" }, vt?.description || ""),
    ),
    h(
      "select",
      { disabled: locked, onchange: (e) => patchRow(r.id, { output: e.target.value }) },
      h("option", { value: "drive", selected: r.output !== "local" }, "Google Drive"),
      h("option", { value: "local", selected: r.output === "local" }, "Chỉ lưu máy"),
    ),
    h("div", { class: "status-cell" }, statusBlock(r)),
    h("div", { class: "row-actions" }, rowActions(r)),
  );
}

const addRow = (fid) => run(async () => {
  await api("POST", `/api/folders/${fid}/rows`, {});
  await refresh(true);
  const rows = app.querySelectorAll(".vrow");
  rows[rows.length - 1]?.querySelector("select")?.focus();
});

const importInto = (fid) => run(async () => {
  const files = await pickJsonFiles();
  let added = 0;
  const errors = [];
  for (const f of files) {
    const r = await api("POST", `/api/folders/${fid}/import`, f.json);
    added += r.added;
    errors.push(...r.errors.map((e) => `${f.name} ${e}`));
  }
  if (added) toast(`Đã thêm ${added} kịch bản vào thư viện của thư mục và ${added} hàng video.`);
  if (errors.length) toast(`Bỏ qua ${errors.length} mục:\n${errors.slice(0, 5).join("\n")}`, "err", 9000);
  refresh(true);
});

function renderFolder(fid) {
  const f = state.folders.find((x) => x.id === fid);
  if (!f) {
    app.replaceChildren(h("div", { class: "empty" }, h("h3", {}, "Không tìm thấy thư mục"), h("a", { href: "#/" }, "← Về trang chủ")));
    return;
  }
  const rows = state.rows.filter((r) => r.folderId === fid);
  const pending = rows.filter((r) => r.status !== "done" && !isActive(r)).length;
  const head = h(
    "div",
    { class: "page-head" },
    h(
      "div",
      {},
      h("div", { class: "crumbs" }, h("a", { href: "#/" }, "Thư mục"), " / "),
      h("input", {
        class: "title-edit",
        value: f.name,
        "aria-label": "Tên thư mục",
        onchange: run(async (e) => e.target.value.trim() && (await api("PATCH", `/api/folders/${fid}`, { name: e.target.value }), refresh())),
      }),
    ),
    h(
      "div",
      { class: "actions" },
      h("a", { class: "btn", href: `#/library/${fid}` }, "📄 Kịch bản của thư mục (", String(state.scripts.filter((s) => s.folderId === fid).length), ")"),
      h("a", { class: "btn", href: "/api/template" }, icon(I.download), "Export template"),
      h("button", { onclick: importInto(fid) }, icon(I.upload), "Import JSON"),
      h("a", { class: "btn", href: `/api/folders/${fid}/export` }, icon(I.download), "Export thư mục"),
      h("button", { class: "btn-primary", disabled: !pending, onclick: run(async () => {
        for (const r of rows) await flushEdits(r.id);
        const { queued } = await api("POST", `/api/folders/${fid}/run-all`);
        toast(`Đã xếp hàng ${queued} video.`);
        refresh();
      }) }, icon(I.play), `Chạy tất cả${pending ? ` (${pending})` : ""}`),
    ),
  );
  const body = rows.length
    ? [
        h("div", { class: "rows-head" }, h("div", {}, "#"), h("div", {}, "Kịch bản"), h("div", {}, "Kiểu video"), h("div", {}, "Output"), h("div", {}, "Trạng thái"), h("div", {})),
        h("div", { id: "row-list" }, rows.map(rowEl)),
        h("button", { class: "add-row", onclick: addRow(fid) }, icon(I.plus), "Thêm hàng"),
      ]
    : h(
        "div",
        { class: "empty" },
        h("h3", {}, "Thư mục trống"),
        h("div", {}, "Thêm từng hàng video, hoặc import một file JSON chứa danh sách đầu vào."),
        h(
          "div",
          { class: "actions" },
          h("button", { class: "btn-primary", onclick: addRow(fid) }, icon(I.plus), "Thêm hàng"),
          h("button", { onclick: importInto(fid) }, icon(I.upload), "Import JSON"),
          h("a", { class: "btn", href: "/api/template" }, icon(I.download), "Tải template mẫu"),
        ),
      );
  app.replaceChildren(head, h("div", {}, body));
}

/** Poll update: refresh only status/actions/locks so text being typed is never clobbered. */
function patchFolder(fid) {
  const rows = state.rows.filter((r) => r.folderId === fid);
  for (const r of rows) {
    const el = app.querySelector(`[data-row="${r.id}"]`);
    if (!el) continue;
    const wasLocked = el.dataset.locked === "1";
    const locked = isActive(r);
    if (wasLocked !== locked) {
      el.replaceWith(rowEl(r, rows.indexOf(r)));
      app.querySelector(`[data-row="${r.id}"]`).dataset.locked = locked ? "1" : "0";
      continue;
    }
    el.classList.toggle("running", r.status === "running");
    el.querySelector(".status-cell").replaceChildren(statusBlock(r));
    if (!el.querySelector("details[open]")) el.querySelector(".row-actions").replaceChildren(...rowActions(r));
  }
  const pending = rows.filter((r) => r.status !== "done" && !isActive(r)).length;
  const runAll = [...app.querySelectorAll(".page-head .btn-primary")].at(-1);
  if (runAll) {
    runAll.disabled = !pending;
    runAll.lastChild.textContent = `Chạy tất cả${pending ? ` (${pending})` : ""}`;
  }
}

function showVideo(r) {
  const [rid, file] = r.videoFile.split("/");
  const src = `/media/${rid}/${encodeURIComponent(file)}`;
  const vt = state.videoTypes.find((t) => t.id === r.videoType);
  const video = h("video", { src, controls: true, autoplay: true, playsinline: true, preload: "auto" });
  modal({
    title: r.title || file,
    cls: "video-modal",
    body: [
      h("div", { class: "player" }, video),
      h(
        "div",
        { class: "video-meta" },
        h("span", { class: "tag" }, vt?.name || r.videoType),
        r.finishedAt ? h("span", { class: "muted" }, `Xong lúc ${fmtTime(r.finishedAt)}`) : null,
        h("span", { class: "muted", "data-dur": "" }),
      ),
    ],
    foot: [
      r.driveLink ? h("a", { class: "btn", href: r.driveLink, target: "_blank", rel: "noopener" }, icon(I.drive), "Mở trên Drive") : null,
      h("a", { class: "btn", href: src, target: "_blank" }, "Mở tab mới"),
      h("a", { class: "btn btn-primary", href: `${src}?download=1` }, icon(I.download), "Tải MP4"),
    ].filter(Boolean),
  });
  video.addEventListener("loadedmetadata", () => {
    const d = Math.round(video.duration);
    document.querySelector(".video-modal [data-dur]").textContent = `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
  });
}

function showLog(r) {
  const pre = h("pre", { class: "code" }, "Đang tải…");
  modal({ title: `Nhật ký · ${r.title || "video"}`, body: pre, wide: true });
  api("GET", `/api/rows/${r.id}/log`).then((log) => (pre.textContent = log.length ? log.join("\n") : "(trống)"));
}

// ---------------- library ----------------
const SCENE_LABEL = {
  "on-this-day": "Ngày này năm xưa",
  "map-story": "Bản đồ",
  "figure-profile": "Nhân vật",
  "archive-fact": "Bạn có biết",
  chat: "Tin nhắn",
  "tier-list": "Tier list",
  "this-or-that": "Chọn 1 trong 2",
  timeline: "Dòng thời gian",
  stage: "Giai đoạn",
  "text-story": "Truyện chữ",
  "bar-chart": "Biểu đồ",
  carousel: "Carousel",
  "product-sale": "Sản phẩm / sale",
  "title-hook": "Hook chữ lớn",
  "list-item": "Mục top list",
  quote: "Trích dẫn",
  "split-compare": "So sánh",
  quiz: "Đố vui",
  "big-stat": "Con số lớn",
  checklist: "Checklist",
  "hook-player": "Hook player",
  "showcase-zoom": "Cửa sổ zoom",
  classification: "Phân loại",
  terminal: "Terminal",
  "info-cards": "Thẻ thông tin",
  "warning-stamp": "Cảnh báo",
  "recap-save": "Tóm tắt",
  "cta-outro": "Kêu gọi (CTA)",
};
const sceneSummary = (sc) =>
  (sc.type === "on-this-day" && `${sc.day}/${sc.month}/${sc.year} · ${sc.headline}`) ||
  (sc.type === "figure-profile" && `${sc.name}${sc.years ? ` (${sc.years})` : ""}`) ||
  (sc.type === "map-story" && (sc.title || `${sc.markers?.length ?? 0} địa điểm`)) ||
  (sc.type === "chat" && `${sc.contactName}: ${sc.messages?.[0]?.text ?? ""} (${sc.messages?.length ?? 0} tin)`) ||
  (sc.type === "this-or-that" && `${sc.left?.label} hay ${sc.right?.label}`) ||
  (sc.type === "stage" && `${sc.index}/${sc.total} · ${sc.title}`) ||
  (sc.type === "carousel" && `${sc.slides?.length ?? 0} thẻ: ${sc.slides?.map((x) => x.title).join(" · ")}`) ||
  (sc.type === "product-sale" && `${sc.name} · ${sc.price}`) ||
  (sc.type === "timeline" && (sc.title || sc.events?.map((e) => e.year).join(" → "))) ||
  (sc.lines && sc.lines.join(" ")) ||
  (sc.type === "list-item" && `#${sc.number} ${sc.title}`) ||
  sc.question || sc.text || (sc.type === "big-stat" && `${sc.prefix ?? ""}${sc.value}${sc.suffix ?? ""} ${sc.label}`) ||
  (sc.top && `${sc.top.label} → ${sc.bottom.label}`) ||
  (sc.questionLines && sc.questionLines.join(" ")) ||
  sc.title || sc.headlineTop || sc.titleTop || sc.eyebrow || sc.id;
const sceneListEl = (scenes) =>
  h("div", { class: "scene-list" }, scenes.map((sc, i) => h("div", { class: "scene" }, h("b", {}, String(i + 1).padStart(2, "0")), h("span", { class: "tag" }, SCENE_LABEL[sc.type] || sc.type), h("span", {}, sceneSummary(sc)), h("span", { class: "muted" }, `${Math.round(sc.durationSec)}s`))));

const viewScript = run(async (s) => {
  const full = await api("GET", `/api/scripts/${s.id}`);
  modal({
    title: full.name,
    wide: true,
    body: [
      sceneListEl(full.config.scenes),
      h("details", {}, h("summary", { class: "muted", style: "cursor:pointer" }, "Xem JSON"), h("pre", { class: "code", style: "margin-top:8px" }, JSON.stringify(full.config, null, 2))),
    ],
    foot: [h("a", { class: "btn", href: `/api/scripts/${s.id}/export` }, icon(I.download), "Export JSON")],
  });
});

const folderName = (id) => (id ? state.folders.find((f) => f.id === id)?.name ?? "?" : "Mẫu chung");

function moveScript(s) {
  const sel = h("select", {}, h("option", { value: "" , selected: !s.folderId }, "Mẫu chung (mọi thư mục đều thấy)"), state.folders.map((f) => h("option", { value: f.id, selected: f.id === s.folderId }, f.name)));
  const copy = h("input", { type: "checkbox" });
  let close;
  close = modal({
    title: `Chuyển / sao chép “${s.name}”`,
    body: [h("label", { class: "field" }, "Tới thư mục", sel), h("label", { style: "display:flex;gap:8px;align-items:center" }, copy, "Giữ bản gốc (tạo bản sao)")],
    foot: [
      h("button", { onclick: () => close() }, "Huỷ"),
      h("button", { class: "btn-primary", onclick: run(async () => {
        const folderId = sel.value || null;
        if (copy.checked) await api("POST", `/api/scripts/${s.id}/duplicate`, { folderId });
        else await api("PATCH", `/api/scripts/${s.id}`, { folderId });
        close();
        toast(copy.checked ? `Đã sao chép sang “${folderName(folderId)}”.` : `Đã chuyển sang “${folderName(folderId)}”.`);
        refresh(true);
      }) }, "Xác nhận"),
    ],
  });
}

function renderLibrary(sel) {
  const folderId = sel === "common" ? null : sel;
  if (folderId && !state.folders.some((f) => f.id === folderId)) return (location.hash = "#/library/common");
  const list = state.scripts.filter((s) => (s.folderId ?? null) === folderId);
  const count = (id) => state.scripts.filter((s) => (s.folderId ?? null) === id).length;
  const usedBy = (id) => state.rows.filter((r) => r.scriptId === id).length;

  const importScripts = run(async () => {
    const files = await pickJsonFiles();
    let added = 0;
    const errors = [];
    for (const f of files) {
      const r = await api("POST", `/api/scripts/import${folderId ? `?folderId=${folderId}` : ""}`, f.json);
      added += r.added;
      errors.push(...r.errors.map((e) => `${f.name} ${e}`));
    }
    if (added) toast(`Đã thêm ${added} kịch bản vào “${folderName(folderId)}”.`);
    if (errors.length) toast(`Bỏ qua ${errors.length} mục:\n${errors.slice(0, 5).join("\n")}`, "err", 9000);
    refresh(true);
  });
  const addToVideos = run(async (s) => {
    await api("POST", `/api/folders/${folderId}/rows`, { scriptId: s.id });
    toast(`Đã thêm hàng video “${s.name}” vào thư mục.`);
    refresh(true);
  });

  const side = h(
    "aside",
    { class: "lib-side" },
    h("div", { class: "lib-side-title" }, "Thư mục"),
    h("a", { href: "#/library/common", class: `lib-folder ${folderId === null ? "active" : ""}` }, h("span", {}, "⭐ Mẫu chung"), h("span", { class: "count" }, String(count(null)))),
    state.folders.map((f) => h("a", { href: `#/library/${f.id}`, class: `lib-folder ${folderId === f.id ? "active" : ""}` }, h("span", {}, icon(I.folder), f.name), h("span", { class: "count" }, String(count(f.id))))),
    state.folders.length ? null : h("div", { class: "muted", style: "padding:8px 10px;font-size:12px" }, "Chưa có thư mục video. Tạo ở trang Thư mục."),
  );

  const table = list.length
    ? h(
        "table",
        { class: "table" },
        h("thead", {}, h("tr", {}, h("th", {}, "Tên kịch bản"), h("th", {}, "Số cảnh"), h("th", {}, "Đang dùng"), h("th", {}, "Nguồn"), h("th", {}, "Ngày tạo"), h("th", {}))),
        h(
          "tbody",
          {},
          list.map((s) =>
            h(
              "tr",
              {},
              h("td", {}, h("a", { href: "#", onclick: (e) => (e.preventDefault(), viewScript(s)) }, s.name)),
              h("td", {}, String(s.sceneCount)),
              h("td", { class: "muted" }, usedBy(s.id) ? `${usedBy(s.id)} video` : "—"),
              h("td", {}, h("span", { class: "tag" }, s.source || "")),
              h("td", { class: "muted" }, fmtTime(s.createdAt)),
              h(
                "td",
                { class: "actions" },
                folderId ? h("button", { class: "btn-sm", onclick: () => addToVideos(s) }, icon(I.plus), "Tạo video") : null,
                h(
                  "details",
                  { class: "menu", style: "display:inline-block;margin-left:6px" },
                  h("summary", { class: "btn btn-sm icon-btn", "aria-label": "Tuỳ chọn kịch bản" }, icon(I.more)),
                  h(
                    "div",
                    { class: "menu-list" },
                    h("button", { onclick: () => viewScript(s) }, "Xem kịch bản"),
                    h("button", { onclick: run(async () => {
                      const name = await prompt2("Đổi tên kịch bản", "Tên mới", s.name);
                      if (name) await api("PATCH", `/api/scripts/${s.id}`, { name }), refresh(true);
                    }) }, "Đổi tên"),
                    h("button", { onclick: () => moveScript(s) }, "Chuyển / sao chép sang thư mục…"),
                    h("a", { href: `/api/scripts/${s.id}/export` }, "Export JSON"),
                    h("div", { class: "sep" }),
                    h("button", { class: "danger", onclick: run(async () => {
                      if (!(await confirm2("Xoá kịch bản?", `Xoá “${s.name}” khỏi thư viện.`))) return;
                      await api("DELETE", `/api/scripts/${s.id}`);
                      refresh(true);
                    }) }, "Xoá"),
                  ),
                ),
              ),
            ),
          ),
        ),
      )
    : h(
        "div",
        { class: "empty" },
        h("h3", {}, `“${folderName(folderId)}” chưa có kịch bản`),
        h("div", {}, "Chọn một mẫu ở ", h("a", { href: "#/templates" }, "Mẫu video"), ", hoặc import file JSON (1 kịch bản hoặc danh sách)."),
        h("div", { class: "actions" }, h("button", { class: "btn-primary", onclick: importScripts }, icon(I.upload), "Import JSON"), h("a", { class: "btn", href: "/api/template" }, icon(I.download), "Export template")),
      );

  app.replaceChildren(
    h(
      "div",
      { class: "page-head" },
      h(
        "div",
        {},
        h("h1", {}, "Thư viện kịch bản"),
        h("div", { class: "sub" }, folderId ? ["Kịch bản của thư mục ", h("a", { href: `#/f/${folderId}` }, folderName(folderId)), ". Hàng video trong thư mục này chọn được kịch bản ở đây và trong Mẫu chung."] : "Mẫu chung: mọi thư mục video đều chọn được."),
      ),
      h(
        "div",
        { class: "actions" },
        h("a", { class: "btn", href: "/api/template" }, icon(I.download), "Export template"),
        h("button", { class: "btn-primary", onclick: importScripts }, icon(I.upload), `Import vào “${folderName(folderId)}”`),
      ),
    ),
    h("div", { class: "lib-layout" }, side, h("div", {}, table)),
  );
}

// ---------------- template gallery ----------------
const THEME_LABEL = { midnight: "Nền tối", sunset: "Hoàng hôn", ocean: "Đại dương", noir: "Đen tối giản", vintage: "Cổ điển" };
let galleryFilter = "all";
const previewSrc = (g) => ({ video: `/previews/${g.preview.video}`, poster: `/previews/${g.preview.poster}` });
const fmtDur = (sec) => `~${sec}s`;

function tplMedia(g) {
  const p = g.preview;
  if (p.state === "ready") {
    const { video, poster } = previewSrc(g);
    const v = h("video", { src: video, muted: true, loop: true, playsinline: true, preload: "none" });
    v.muted = true;
    return h("div", { class: "tpl-media" }, h("img", { src: poster, alt: "", loading: "lazy" }), v, h("span", { class: "hover-hint" }, "▶ Rê chuột để xem"));
  }
  if (p.state === "error")
    return h(
      "div",
      { class: "tpl-media" },
      h("div", { class: "tpl-pending err" }, "Tạo preview lỗi", h("button", { class: "btn-sm", onclick: run(async (e) => {
        e.stopPropagation();
        await api("POST", `/api/gallery/${g.id}/preview`);
        refresh(true);
      }) }, "Thử lại")),
    );
  return h(
    "div",
    { class: "tpl-media" },
    h(
      "div",
      { class: "tpl-pending" },
      h("div", { class: "spinner" }),
      h("span", { "data-tpl-label": g.id }, p.state === "rendering" ? `Đang tạo preview… ${p.progress}%` : "Chờ tạo preview…"),
      h("div", { class: "bar" }, h("i", { "data-tpl-bar": g.id, style: `width:${p.progress || 0}%` })),
    ),
  );
}

function tplCard(g) {
  const vt = state.videoTypes.find((t) => t.id === g.videoType);
  const card = h(
    "div",
    { class: "tpl-card", onclick: () => openTemplate(g) },
    tplMedia(g),
    h("div", { class: "tpl-name" }, g.name),
    h("div", { class: "tpl-tags" }, h("span", { class: "tag" }, g.category), h("span", { class: "tag" }, vt?.name || g.videoType), h("span", { class: "tag" }, `${g.sceneCount} cảnh · ${fmtDur(g.durationSec)}`)),
    h("div", { class: "tpl-desc" }, g.description),
  );
  const v = card.querySelector("video");
  if (v) {
    card.addEventListener("mouseenter", () => v.play().then(() => v.classList.add("playing")).catch(() => {}));
    card.addEventListener("mouseleave", () => (v.pause(), (v.currentTime = 0), v.classList.remove("playing")));
  }
  return card;
}

function renderTemplates() {
  const cats = [...new Set(state.gallery.map((g) => g.category))];
  if (galleryFilter !== "all" && !cats.includes(galleryFilter)) galleryFilter = "all";
  const list = state.gallery.filter((g) => galleryFilter === "all" || g.category === galleryFilter);
  const chip = (id, label) => h("button", { class: `chip ${galleryFilter === id ? "active" : ""}`, onclick: () => ((galleryFilter = id), render(true)) }, label);
  app.replaceChildren(
    h(
      "div",
      { class: "page-head" },
      h("div", {}, h("h1", {}, "Mẫu video"), h("div", { class: "sub" }, "Các kiểu video đang chạy tốt trên Facebook / Instagram Reels, dựng bằng Remotion. Rê chuột lên thẻ để xem nhanh, bấm để xem đầy đủ và đưa mẫu vào thư mục.")),
    ),
    h("div", { class: "chips" }, chip("all", `Tất cả (${state.gallery.length})`), cats.map((c) => chip(c, c))),
    h("div", { class: "tpl-grid" }, list.map(tplCard)),
  );
}

/** Poll update while previews render: move progress bars without rebuilding cards. */
function patchTemplates() {
  for (const g of state.gallery) {
    const label = app.querySelector(`[data-tpl-label="${g.id}"]`);
    const bar = app.querySelector(`[data-tpl-bar="${g.id}"]`);
    if (label) label.textContent = g.preview.state === "rendering" ? `Đang tạo preview… ${g.preview.progress}%` : "Chờ tạo preview…";
    if (bar) bar.style.width = `${g.preview.progress || 0}%`;
  }
}

const openTemplate = run(async (g) => {
  const full = await api("GET", `/api/gallery/${g.id}`);
  const vt = state.videoTypes.find((t) => t.id === g.videoType);
  const ready = g.preview.state === "ready";
  const media = ready
    ? h("video", { src: previewSrc(g).video, poster: previewSrc(g).poster, controls: true, autoplay: true, loop: true, muted: true, playsinline: true })
    : h("div", { class: "tpl-media", style: "width:min(40vh,300px)" }, tplMedia(g).firstChild);
  if (ready) media.muted = true;

  const here = parseRoute();
  const lastFolder = here.name === "folder" ? here.id : state.folders.at(-1)?.id ?? "";
  const folderSel = h(
    "select",
    {},
    state.folders.map((f) => h("option", { value: f.id, selected: f.id === lastFolder }, f.name)),
    h("option", { value: "", selected: !state.folders.length }, "⭐ Mẫu chung (mọi thư mục)"),
  );
  const nameInput = h("input", { type: "text", value: g.name });
  const mkRow = h("input", { type: "checkbox", checked: true });
  const rowLabel = h("label", { style: "display:flex;gap:8px;align-items:center" }, mkRow, "Tạo luôn 1 hàng video trong thư mục");
  const syncRow = () => {
    mkRow.disabled = !folderSel.value;
    rowLabel.style.opacity = folderSel.value ? "1" : "0.45";
  };
  folderSel.addEventListener("change", syncRow);
  syncRow();

  let close;
  const use = run(async () => {
    const folderId = folderSel.value || null;
    const createRow = !!folderId && mkRow.checked;
    await api("POST", `/api/gallery/${g.id}/use`, { folderId, createRow, name: nameInput.value });
    close();
    toast(createRow ? `Đã thêm kịch bản “${nameInput.value}” và 1 hàng video vào “${folderName(folderId)}”.` : `Đã thêm kịch bản “${nameInput.value}” vào “${folderName(folderId)}”.`);
    await refresh(true);
    location.hash = createRow ? `#/f/${folderId}` : `#/library/${folderId ?? "common"}`;
  });

  close = modal({
    title: g.name,
    cls: "tpl-modal",
    body: h(
      "div",
      { class: "tpl-detail" },
      media,
      h(
        "div",
        { class: "tpl-side" },
        h("div", { style: "color:var(--text-2)" }, g.description),
        h("div", { class: "tpl-tags", style: "display:flex;gap:6px;flex-wrap:wrap" }, h("span", { class: "tag" }, g.category), h("span", { class: "tag" }, vt?.name || g.videoType), h("span", { class: "tag" }, THEME_LABEL[g.theme] || g.theme), h("span", { class: "tag" }, `${g.sceneCount} cảnh · ${fmtDur(g.durationSec)}`)),
        h("div", { class: "muted", style: "font-size:12px" }, "Preview không có tiếng và phụ đề chạy theo thời lượng ước tính. Khi tạo video thật sẽ có giọng đọc, nhạc nền và phụ đề khớp lời."),
        sceneListEl(full.config.scenes),
        h(
          "div",
          { class: "use-box" },
          h("b", {}, "Dùng mẫu này"),
          h("label", { class: "field" }, "Tên kịch bản", nameInput),
          h("label", { class: "field" }, "Đưa vào thư viện của", folderSel),
          rowLabel,
          h("div", { class: "muted", style: "font-size:12px" }, "Mẫu được chép thành kịch bản riêng. Muốn đổi nội dung: Tải JSON, sửa chữ rồi import lại."),
        ),
      ),
    ),
    foot: [
      h("a", { class: "btn", href: `/api/gallery/${g.id}/export` }, icon(I.download), "Tải JSON"),
      h("button", { class: "btn-primary", onclick: use }, icon(I.plus), "Dùng mẫu này"),
    ],
  });
});

// ---------------- settings ----------------
const VOICES = {
  vieneu: ["Hải Đăng", "Minh Đức", "Thiện Minh", "Mai Anh", "Trúc Ly"],
  edge: ["vi-VN-NamMinhNeural", "vi-VN-HoaiMyNeural"],
};
function openSettings() {
  const s = state.settings;
  const d = state.drive;
  const credText = h("textarea", { rows: 4, placeholder: '{"installed":{"client_id":"…","client_secret":"…", …}}' });
  const credFile = h("input", { type: "file", accept: ".json", onchange: async (e) => (credText.value = await e.target.files[0].text()) });
  let driveSection;
  if (!d.configured) {
    driveSection = [
      h(
        "ol",
        {},
        h("li", {}, "Vào Google Cloud Console → tạo (hoặc chọn) project → bật ", h("b", {}, "Google Drive API"), "."),
        h("li", {}, "APIs & Services → Credentials → Create credentials → ", h("b", {}, "OAuth client ID"), " → loại ", h("b", {}, "Desktop app"), "."),
        h("li", {}, "Nếu chọn loại Web application: thêm Authorized redirect URI ", h("span", { class: "code" }, d.redirectUri), "."),
        h("li", {}, "OAuth consent screen ở chế độ Testing: thêm email của bạn vào Test users."),
        h("li", {}, "Tải file JSON về rồi chọn file / dán nội dung vào đây."),
      ),
      credFile,
      credText,
      h("div", {}, h("button", { class: "btn-primary", onclick: run(async () => {
        await api("POST", "/api/drive/credentials", JSON.parse(credText.value || "null"));
        toast("Đã lưu OAuth client. Bấm “Kết nối Google Drive”.");
        await refresh(true);
        closeIt();
        openSettings();
      }) }, "Lưu credentials")),
    ];
  } else if (!d.connected) {
    driveSection = [
      h("div", { class: "muted" }, "Đã có OAuth client. Đăng nhập Google để cấp quyền tải video lên Drive (app chỉ thấy file do chính nó tạo)."),
      h("div", { style: "display:flex;gap:8px" },
        h("a", { class: "btn btn-primary", href: "/api/drive/auth" }, icon(I.drive), "Kết nối Google Drive"),
        h("button", { onclick: () => { d.configured = false; closeIt(); openSettingsWith(d); } }, "Đổi credentials"),
      ),
    ];
  } else {
    driveSection = [
      h("div", {}, "Đã kết nối: ", h("b", {}, d.email || "tài khoản Google")),
      h("div", { style: "display:flex;gap:8px" },
        h("button", { onclick: run(async () => {
          await api("POST", "/api/drive/disconnect");
          await refresh(true);
          closeIt();
          openSettings();
        }) }, "Ngắt kết nối"),
      ),
    ];
  }

  const engine = h("select", {}, h("option", { value: "vieneu", selected: s.engine === "vieneu" }, "VieNeu-TTS (chất lượng cao, chạy CPU)"), h("option", { value: "edge", selected: s.engine === "edge" }, "Microsoft Edge TTS (nhanh, cần mạng)"));
  const voiceList = h("datalist", { id: "voice-list" });
  const fillVoices = () => voiceList.replaceChildren(...VOICES[engine.value].map((v) => h("option", { value: v })));
  fillVoices();
  engine.addEventListener("change", () => ((voice.value = ""), fillVoices()));
  const voice = h("input", { type: "text", list: "voice-list", value: s.voice || "", placeholder: "Mặc định của engine" });
  const speed = h("input", { type: "number", step: "0.05", min: "0.7", max: "2", value: s.speed ?? 1 });
  const bpm = h("input", { type: "number", step: "1", min: "60", max: "160", value: s.bpm ?? 110 });
  const root = h("input", { type: "text", value: s.driveRootName || "Video Studio" });

  const closeIt = modal({
    title: "Cài đặt",
    body: [
      h("div", { class: "section" }, h("h3", {}, icon(I.drive), "Google Drive"), driveSection, h("label", { class: "field" }, "Thư mục gốc trên Drive (mỗi thư mục của app thành thư mục con)", root)),
      h(
        "div",
        { class: "section" },
        h("h3", {}, "Giọng đọc & nhạc nền"),
        h("div", { class: "grid-2" }, h("label", { class: "field" }, "Engine", engine), h("label", { class: "field" }, "Giọng", voice, voiceList)),
        h("div", { class: "grid-2" }, h("label", { class: "field" }, "Tốc độ đọc (VieNeu, 0.7–2)", speed), h("label", { class: "field" }, "Nhịp nhạc nền (BPM)", bpm)),
      ),
    ],
    foot: [
      h("button", { onclick: () => closeIt() }, "Đóng"),
      h("button", { class: "btn-primary", onclick: run(async () => {
        await api("PATCH", "/api/settings", { engine: engine.value, voice: voice.value, speed: speed.value, bpm: bpm.value, driveRootName: root.value });
        toast("Đã lưu cài đặt.");
        closeIt();
        refresh(true);
      }) }, "Lưu cài đặt"),
    ],
  });
}
function openSettingsWith(d) {
  state.drive = d;
  openSettings();
}

// ---------------- router ----------------
function parseRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const [p, query] = hash.split("?");
  const m = p.match(/^\/f\/([^/]+)/);
  if (m) return { name: "folder", id: m[1], query };
  const lib = p.match(/^\/library(?:\/([^/]+))?/);
  if (lib) return { name: "library", id: lib[1] || "common", query };
  if (p.startsWith("/templates")) return { name: "templates", query };
  return { name: "home", query };
}

function render(force = false) {
  if (!state) return;
  const r = parseRoute();
  renderChrome(r.name === "folder" ? "home" : r.name);
  if (r.name === "folder") {
    const ids = state.rows.filter((x) => x.folderId === r.id).map((x) => x.id).join(",");
    const key = `folder:${r.id}:${ids}:${state.scripts.map((x) => `${x.id}@${x.folderId}:${x.name}`).join(",")}`;
    if (force || key !== renderedKey) {
      renderFolder(r.id);
      app.querySelectorAll("[data-row]").forEach((el) => (el.dataset.locked = isActive(state.rows.find((x) => x.id === el.dataset.row)) ? "1" : "0"));
    } else patchFolder(r.id);
    renderedKey = key;
  } else if (r.name === "templates") {
    const key = `templates:${state.gallery.map((g) => `${g.id}:${g.preview.state}:${g.preview.video ?? ""}`).join(",")}`;
    if (force || key !== renderedKey) renderTemplates();
    else patchTemplates();
    renderedKey = key;
  } else {
    const key = `${r.name}:${r.id}:${JSON.stringify(r.name === "home" ? [state.folders, state.rows.map((x) => x.status)] : [state.folders, state.scripts, state.rows.map((x) => x.scriptId)])}`;
    // Keep an open dropdown menu stable during background polls.
    if (force || (key !== renderedKey && !app.querySelector("details[open]"))) {
      r.name === "library" ? renderLibrary(r.id) : renderHome();
      renderedKey = key;
    }
  }
}
window.addEventListener("hashchange", () => {
  renderedKey = "";
  const { query } = parseRoute();
  const notice = new URLSearchParams(query || "").get("notice");
  if (notice) {
    toast(notice, notice.includes("thất bại") ? "err" : "ok", 7000);
    history.replaceState(null, "", "#/");
  }
  render(true);
});
document.addEventListener("click", (e) => {
  for (const d of document.querySelectorAll("details.menu[open]")) if (!d.contains(e.target)) d.removeAttribute("open");
});
document.getElementById("settings-btn").addEventListener("click", openSettings);
document.getElementById("drive-pill").addEventListener("click", openSettings);

(async () => {
  try {
    await refresh(true);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } catch (e) {
    app.replaceChildren(h("div", { class: "empty" }, h("h3", {}, "Không kết nối được server"), e.message));
  }
  schedulePoll();
})();
