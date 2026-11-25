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
