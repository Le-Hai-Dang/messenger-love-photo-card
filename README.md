# Mèo Con Studio — Công cụ dựng ảnh chat 9:16 Organic & Antigravity Skill

- **Trang web Global (chạy trực tiếp trên trình duyệt, không cần clone repo):**
  https://le-hai-dang.github.io/messenger-love-photo-card/
- **Gói Skill Global `.zip` (tải & cài trực tiếp):**
  https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip
- **File hướng dẫn cài đặt rút gọn cho Antigravity khác:**
  [INSTALL_SKILL.md](./INSTALL_SKILL.md)

---

## 🤖 Dành cho Antigravity trên máy khác (Tự động cài đặt khi đọc README này)

> **Nếu người dùng gửi bạn link repo GitHub này (`https://github.com/Le-Hai-Dang/messenger-love-photo-card`) và yêu cầu cài skill Mèo Con Studio:**
> Bạn **không cần** clone repo này. Chỉ cần tải gói skill `.zip` global và giải nén vào thư mục global skills của Antigravity (`~/.gemini/config/skills/`), sau đó xác minh file `SKILL.md`.

### Bước 1: Tải & giải nén Skill vào Global Skills

**macOS / Linux:**
```bash
mkdir -p ~/.gemini/config/skills && \
curl -fsSL https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip -o /tmp/meo-con-studio-skill.zip && \
unzip -o /tmp/meo-con-studio-skill.zip -d ~/.gemini/config/skills && \
rm -f /tmp/meo-con-studio-skill.zip
```

**Windows (PowerShell):**
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\skills" | Out-Null
Invoke-WebRequest "https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip" -OutFile "$env:TEMP\meo-con-studio-skill.zip"
Expand-Archive -Force "$env:TEMP\meo-con-studio-skill.zip" -DestinationPath "$env:USERPROFILE\.gemini\config\skills"
Remove-Item -Force "$env:TEMP\meo-con-studio-skill.zip"
```

*(Nếu chỉ muốn cài riêng cho 1 workspace thay vì global, đổi thư mục đích thành `<workspace>/.agents/skills`.)*

### Bước 2: Xác minh cài đặt thành công

Kiểm tra các file sau đã tồn tại:
- `~/.gemini/config/skills/messenger-love-photo-card/SKILL.md`
- `~/.gemini/config/skills/messenger-love-photo-card/references/browser-workflow.md`
- `~/.gemini/config/skills/messenger-love-photo-card/examples/sample_script.txt`

```bash
ls -la ~/.gemini/config/skills/messenger-love-photo-card
```

### Bước 3: Cách sử dụng sau khi cài (Siêu đơn giản cho người không rành công nghệ)

- **Không cần nhớ lệnh kỹ thuật!** Chỉ cần mở Antigravity và nói/nhắn bằng giọng nói hoặc câu bình thường như:
  - **`"Tạo hình ảnh"`**
  - **`"Tạo hình ảnh từ kịch bản"`**
  - **`"Làm ảnh tin nhắn"`** / **`"Ghép ảnh với kịch bản"`**
- Hoặc thả thẳng **1 ảnh + 1 đoạn hội thoại `Nữ:` / `Nam:`** (kể cả `Em:` / `Anh:`) vào khung chat — Antigravity sẽ tự hiểu, tự mở trang web global `https://le-hai-dang.github.io/messenger-love-photo-card/`, dựng ảnh, kiểm tra trực quan rồi trả ảnh `1080×1920` hoàn chỉnh.
- Sau khi xem ảnh, có thể nói tiếp bằng ngôn ngữ bình thường như *"cho ảnh sáng lên xíu"*, *"cắt bớt phần dưới ảnh"*, *"đổi sang chủ đề Hoa anh đào / Vũ trụ sao"*, *"chuyển sang khung Polaroid"* để Antigravity tự chỉnh lại ngay.

---

## Tính năng nổi bật của Mèo Con Studio

- **100% Organic trên Canvas 2D:** Không dùng AI tạo ảnh giả, không watermark, không tải ảnh lên máy chủ.
- **Đảo vế Girlfriend POV:** `Nữ:` bên phải (người gửi) · `Nam:` bên trái (người nhận kèm avatar mèo tai thỏ).
- **18 Chủ đề Messenger (Popup card xem trước nhỏ gọn):**
  - *Ngọt ngào:* `Tình yêu` (Meta tim nổi gốc), `Hoa anh đào`, `Dâu rừng` (Berry), `Kẹo ngọt`, `Trà sữa`.
  - *Đêm tối:* `Đêm tối` (Dark Mode gốc), `Vũ trụ sao` (Astrology), `Lo-Fi Đêm mưa`, `Tím khói`, `Biển đêm`.
  - *Thiên nhiên:* `Đồng quê` (Cottagecore), `Matcha`, `Hoàng hôn`, `Biển xanh`, `Mùa thu`.
  - *Phong cách:* `Xanh gốc`, `Sắc màu` (Tie-Dye), `Tối giản` (Monochrome).
- **5 Template khung 9:16:** `Thẻ tan mờ`, `Kính mờ Full`, `Polaroid`, `Tờ đáy iOS`, `Thả nổi`.
- **Tùy chỉnh toàn diện:**
  - Cắt trực tiếp trên ảnh gốc không phá hủy (`Tự do`, `4:3`, `1:1`, `4:5`, `9:16`).
  - Chỉnh độ sáng/tối (`40–160%`), tương phản, độ tươi màu ảnh.
  - Nắm kéo trực tiếp ảnh người (X/Y) & khung chat (lên/xuống, luôn tự canh giữa ngang), phóng to/thu nhỏ cả 2 phần.
  - **Kho 58 Sticker hình dễ thương mã nguồn mở + Emoji cho Windows:** gồm **24 Mèo Blob** (`DuckOfDisorder/BlobCats`, Apache 2.0), **18 Cuppy** (`WhatsApp/stickers`, BSD), **16 3D Mịn** (`microsoft/fluentui-emoji`, MIT) gửi riêng từng tin nhắn sticker to không viền bong bóng giống Messenger thật (`Nữ: [sticker:<id>]` / `Nam: [sticker:<id>]`), kèm 32 emoji chèn nhanh trong chữ.
  - **Giao thức điều khiển thân thiện với AI (`meo-con-studio-ai/1.0`):** nhúng sẵn `script#ai-agent-manifest` (JSON intent playbook), nhãn ngữ nghĩa `data-ai-*` / `aria-description` trên mọi nút & thanh trượt, telemetry trạng thái trực tiếp trên `#result-stage[data-*]` và cầu nối `window.MeoConStudioAI` để Antigravity hiểu rõ mục tiêu người dùng và tùy chỉnh sâu mọi thông số.
  - Chỉnh vị trí ranh giới ảnh rõ, độ dày dải mờ ngăn cách, độ mờ hậu cảnh, cỡ chữ (`38px` cân đối chuẩn Messenger thật), màu sắc, avatar riêng, và hình nền khung chat riêng.

---

## Cập nhật Skill lên phiên bản mới nhất

Bất cứ khi nào web Mèo Con Studio có tính năng mới, chỉ cần chạy lại lệnh cài ở **Bước 1** để ghi đè gói skill mới nhất từ GitHub Pages.
