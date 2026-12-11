# Tech Reel Explainer — Remotion Template (`1080×1920`, 9:16)

Template Remotion dựng video ngắn dọc theo đúng phong cách kênh **Nghiền AI** (nền lưới tối `#080b14`, ánh sáng tỏa tròn đổi màu theo cảnh, khung cửa sổ macOS pan/zoom + viền highlight phát sáng, phụ đề karaoke highlight tím `#a253f3` chữ tối `#080b14`, terminal gõ chữ, con dấu đóng sập, và CTA tự đổi theo nền tảng).

## Tính năng nổi bật

- **8 loại cảnh dựng sẵn, cấu hình 100% bằng data** trong [`src/config/sampleReel.ts`](src/config/sampleReel.ts):
  1. `hook-player` — Tiêu đề 2 màu + khung player có playhead quét + 3 dấu `?` + 3 chip câu hỏi
  2. `showcase-zoom` — Cửa sổ macOS có pan/zoom mượt + khung highlight phát sáng (nhận **ảnh chụp thật** hoặc mockup GitHub/Pipeline/Bảng/Báo cáo dựng bằng code) + footer badge / số chạy `CountUpStat` / pill so sánh
  3. `classification` — Thanh timeline 6 ô phân loại + chú thích viền đôi xoay nghiêng
  4. `terminal` — Khung terminal gõ lệnh live (kiểu Claude Code / Codex)
  5. `info-cards` — Thẻ bo góc viền màu xếp dọc (chi phí, so sánh, tính năng)
  6. `warning-stamp` — Thẻ Nên / Không nên + con dấu nghiêng đóng sập + trích dẫn
  7. `recap-save` — Cảnh "Lưu lại" + 3 thanh tóm tắt + link repo
  8. `cta-outro` — Bong bóng câu hỏi trắng + nút CTA phát sáng **tự động đổi chữ theo nền tảng** (`facebook` → *Theo dõi trang*, `youtube` → *Đăng ký kênh*, `tiktok` → *Follow kênh*)
- **Vùng an toàn phụ đề (`captionSafeMode`)**:
  - `"reel-safe"` (mặc định Facebook/TikTok): đẩy phụ đề lên `bottom: 340px` tránh bị UI đáy che chữ.
  - `"classic"`: đặt phụ đề ở `bottom: 210px` giống bản YouTube Shorts gốc.
- **Tự động sinh phụ đề karaoke từ `narration`** hoặc nhận mảng `wordCaptions` chuẩn từng mili-giây xuất từ TTS / Whisper.

## Chạy nhanh

```bash
# 1. Cài đặt (nếu chưa cài)
npm install

# 2. Sinh giọng đọc tiếng Việt (VieNeu-TTS v3 Turbo 48 kHz) + word timestamps + nhạc nền 110 BPM
npm run audio
# (Hoặc dùng giọng Microsoft Edge TTS chạy siêu nhanh ~5 giây không cần tải model:)
npm run audio:edge

# 3. Mở Remotion Studio để xem trực tiếp và chỉnh sửa
npm run dev

# 4. Render video MP4 có đầy đủ tiếng & nhạc (1080x1920, 30fps, H.264)
npm run render        # Bản mặc định
npm run render:fb     # Bản Facebook Reels (Theo dõi trang + phụ đề vùng an toàn)
npm run render:yt     # Bản YouTube Shorts (Đăng ký kênh)
```

### Tùy chọn giọng đọc (`scripts/generate_audio.sh`)

- Mặc định dùng repo mã nguồn mở **`pnnbao97/VieNeu-TTS` (v3 Turbo 48 kHz ONNX CPU)**, giọng nam miền Bắc **`Hải Đăng`**, kết hợp **`faster-whisper`** căn timestamp khớp từng từ cho phụ đề karaoke.
- Đổi giọng preset khác (ví dụ `Minh Đức`, `Thiện Minh`, `Adam bựa`, `Mai Anh`, `Trúc Ly`):
  ```bash
  bash scripts/generate_audio.sh --engine vieneu --voice "Minh Đức"
  ```
- Nhân bản giọng nói thật của chính bạn từ file mẫu 3–8 giây:
  ```bash
  bash scripts/generate_audio.sh --engine vieneu --ref-audio my_voice.wav --ref-text "Nội dung câu mẫu"
  ```

## Cách tùy biến cho chủ đề mới

1. **Sửa kịch bản & cảnh:** Mở `src/config/sampleReel.ts` và sửa mảng `scenes`.
2. **Dùng ảnh chụp màn hình thật:** Đặt ảnh vào `public/screenshots/demo.png`, sau đó trong cảnh `showcase-zoom` đổi `content` thành:
   ```ts
   import { staticFile } from "remotion";
   // ...
   content: { kind: "image", src: staticFile("screenshots/demo.png") },
   zoom: { toScale: 1.8, originX: 75, originY: 25 },
   highlightRect: { x: 60, y: 15, width: 35, height: 18 },
   ```
3. **Gắn giọng đọc + nhạc nền:** Đặt file vào `public/audio/voiceover.mp3` và `public/audio/bgm.mp3`, rồi mở comment phần `audio` trong `src/config/sampleReel.ts`.
4. **Gắn timestamp phụ đề chính xác từ Whisper/TTS:** Truyền mảng `wordCaptions: [{ text, startSec, endSec }, ...]` vào `ReelProjectConfig`.

## Video Studio (giao diện quản lý video)

```bash
npm run app   # mở http://localhost:5170
```

- **Thư mục**: tạo thư mục, trong mỗi thư mục bấm **Thêm hàng**. Mỗi hàng là một video.
- **Kịch bản**: mỗi hàng chọn 1 kịch bản trong **Thư viện kịch bản**. Thư viện chia theo các thư mục video; hàng trong thư mục nào thì chọn được kịch bản của thư mục đó và của nhóm **Mẫu chung**.
- **Kiểu video**: Facebook Reels / Instagram Reels / TikTok / YouTube Shorts. **Output** mặc định Google Drive (thư mục `Video Studio/<tên thư mục>`), hoặc chỉ lưu máy.
- **Export template** tải file mẫu đầu vào. **Import JSON** nhận 1 hoặc nhiều file, mỗi file là 1 kịch bản hoặc danh sách (`[...]` / `{ "items": [...] }`), mỗi mục có `config`. Import ở trang thư mục video thì vừa thêm kịch bản vào thư viện của thư mục, vừa tạo hàng video; import ở Thư viện thì chỉ thêm kịch bản.
- **Mẫu video** (tab riêng): 23 mẫu theo các kiểu phổ biến trên Facebook / Instagram Reels / TikTok, gồm listicle, so sánh, đố vui, tier list, chọn 1 trong 2, truyện tin nhắn, kể chuyện bằng chữ, biểu đồ, carousel, flash sale, và nhóm **Lịch sử** (ngày này năm xưa, bản đồ trận đánh, chân dung nhân vật, “bạn có biết” tư liệu, dòng thời gian triều đại, lầm tưởng lịch sử). Server tự render preview (không tiếng, nửa độ phân giải) vào `previews/` khi rảnh, và render lại khi mẫu hoặc code Remotion đổi. **Dùng mẫu này** chép mẫu thành kịch bản trong thư mục được chọn, có thể tạo luôn hàng video. Mẫu nằm ở `studio/gallery/*.json`.
- Kiểu cảnh cho các mẫu: `src/scenes/FormatScenes.tsx` (`title-hook`, `list-item`, `quote`, `split-compare`, `quiz`, `big-stat`, `checklist`), `FormatScenes2.tsx` (`chat`, `tier-list`, `this-or-that`, `timeline`, `stage`, `text-story`, `bar-chart`, `carousel`, `product-sale`), `HistoryScenes.tsx` (`on-this-day`, `map-story`, `figure-profile`, `archive-fact`). Tông nền `config.theme`: `midnight` | `sunset` | `ocean` | `noir` | `vintage`.
- Google Drive: Cài đặt → dán OAuth client (loại *Desktop app*, bật Google Drive API) → **Kết nối Google Drive**.
- Dữ liệu, file render và token Google nằm ở `/mnt/D/video-studio-data` (đổi bằng biến môi trường `STUDIO_DATA_DIR`).
- Pipeline mỗi hàng: kịch bản → giọng đọc + phụ đề + nhạc nền (`scripts/generate_audio.py`) → render composition `DynamicReel` → upload Drive. Các video chạy lần lượt theo hàng đợi.

## Video khoá học (`content/`)

Kịch bản video cho khoá học Claude Architect, viết bằng code để dễ sửa và đồng bộ lại.

```bash
node content/dump.mjs <screenId> [module1]      # xem nội dung một màn hình của khoá học (đọc từ ~/claude/data)
node content/build.mjs module1                  # gom content/module1/s*.mjs → content/module1.json
node content/build.mjs module1 --sync           # đẩy lên Studio (folder "Claude Architect · Module 1"):
                                                #   kịch bản trùng tên → cập nhật config, kịch bản mới → tạo script + dòng
node content/stills.mjs module1 05.3 /tmp/x carousel   # render ảnh tĩnh từng cảnh để soát bố cục (không cần TTS)
```

- `content/lib.mjs`: hàm tạo cảnh (`hook`, `cards` ≤3 thẻ, `item`, `compare` — dòng trên luôn bị gạch nên chỉ dùng cho cặp sai/đúng, `check`, `quiz`, `slides`, `flow` (timeline đánh số), `tier` (xếp nhóm, nhãn tầng dài được), `bars`, `stat`, `chat`, `story`, `quote`, `recap`, `outro`) và `video(part, title, scenes)`.
- Mỗi tệp `content/module1/sNN.mjs` là một mục của khoá học, mỗi mục tách thành nhiều video ~1–2 phút; tên video `M1 · <phần> · <tiêu đề>` để xếp đúng thứ tự.
- Từ viết tắt đọc sai thì thêm quy tắc vào `prepare_tts_text` trong `scripts/generate_audio.py`.

### Làm video cho dự án khác (brief)

1. Mở phiên AI trong source code dự án cần làm video, dán [`prompts/VIDEO_BRIEF_PROMPT.md`](prompts/VIDEO_BRIEF_PROMPT.md) và nói “làm theo prompt này”. Agent sẽ hỏi bạn về người xem, phạm vi, độ dài, tốc độ…, trình dàn ý để duyệt, rồi xuất `video-brief.md`.
2. Ở repo này:
   ```bash
   node content/import-brief.mjs /duong/dan/video-brief.md ten-bo-video   # kiểm tra + nhập (lỗi sẽ được liệt kê)
   node content/build.mjs ten-bo-video --times --speed=1                   # ước tính thời lượng
   node content/build.mjs ten-bo-video --sync                              # đưa vào Video Studio
   ```
3. Trong Studio: đặt tốc độ đọc theo brief, rồi bấm “Chạy tất cả” ở thư mục của bộ video.

Bộ nhập lưu brief tại `content/<ten-bo-video>/brief.json`; sửa file đó rồi chạy lại `build.mjs --sync` để cập nhật kịch bản.
