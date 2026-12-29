---
name: messenger-love-photo-card
description: >-
  Tự động kích hoạt khi người dùng nói hoặc nhắn các câu đời thường như "Tạo hình ảnh",
  "Tạo hình ảnh từ kịch bản", "Tạo ảnh", "Tạo ảnh chat", "Tạo ảnh tin nhắn", "Ghép ảnh với kịch bản",
  "Làm ảnh tin nhắn", "Làm ảnh cặp đôi", "Tạo ảnh Mèo Con", "Mở Mèo Con Studio", hoặc gửi 1 ảnh
  kèm kịch bản/hội thoại Nam Nữ (không kèm MP3 dựng video CapCut). Tự động mở trang web global
  Mèo Con Studio (https://le-hai-dang.github.io/messenger-love-photo-card/) để dựng 1 ảnh 9:16
  (1080×1920) organic với 18 chủ đề Messenger, 5 template bố cục, cắt ảnh gốc, chỉnh sáng tối,
  bảng sticker/emoji, ngược vế Nữ gửi phải / Nam nhận trái kèm avatar mèo. Thân thiện tuyệt đối
  cho người dùng không rành công nghệ (không cần gõ slash command). Cũng kích hoạt qua
  `/messenger-love-photo-card`.
---

# Mèo Con Studio (`messenger-love-photo-card`) — Portable Antigravity Skill

Biến **1 ảnh cặp đôi/chân dung** + **1 kịch bản hội thoại Nam/Nữ** thành **1 ảnh PNG `1080×1920` (`9:16`) organic** bằng cách tự động điều khiển trang web global **Mèo Con Studio** — **không cần repo local, không cần server, không dùng AI vẽ giả giao diện Messenger**.

> **Global Web App (No Repo Required):**
> `https://le-hai-dang.github.io/messenger-love-photo-card/`
>
> **Detailed AI Protocol, User-Intent Playbook & Selectors:**
> [references/browser-workflow.md](./references/browser-workflow.md)
>
> **Sample input script:**
> [examples/sample_script.txt](./examples/sample_script.txt)

---

## Kích hoạt bằng giọng nói / ngôn ngữ đời thường (Dành cho người dùng không rành công nghệ)

Người dùng cuối có thể **không biết công nghệ và không nhớ lệnh `/messenger-love-photo-card`**. Hãy **tự động kích hoạt skill này ngay lập tức** khi gặp bất kỳ tín hiệu nào sau đây (chỉ trừ trường hợp người dùng gửi file MP3 hoặc yêu cầu dựng video CapCut):

- **Câu nói / câu nhắn kích hoạt tự nhiên:**
  - *"Tạo hình ảnh"*, *"Tạo hình ảnh từ kịch bản"*, *"Tạo ảnh từ kịch bản"*
  - *"Tạo ảnh"*, *"Tạo ảnh chat"*, *"Tạo ảnh tin nhắn"*, *"Làm ảnh tin nhắn"*
  - *"Ghép ảnh với kịch bản"*, *"Ghép ảnh tin nhắn"*, *"Làm ảnh cặp đôi"*
  - *"Tạo ảnh Mèo Con"*, *"Mở Mèo Con Studio"*, *"Làm tấm ảnh giống Messenger"*
  - Hoặc người dùng chỉ đơn giản thả **1 tấm ảnh + đoạn hội thoại Nam/Nữ (hoặc Anh/Em)** vào khung chat.
- **Cách giao tiếp thân thiện với người dùng low-tech:**
  - **Không bao giờ dùng thuật ngữ kỹ thuật** khi trả lời người dùng (không nhắc tên selector CSS, DOM, JSON, `browser_sandbox`, `data-state`, Canvas 2D...).
  - Nếu người dùng mới chỉ nói *"Tạo hình ảnh"* hoặc *"Tạo hình ảnh từ kịch bản"* mà **chưa gửi ảnh hoặc chưa gửi kịch bản**: hỏi lại ngắn gọn, nhẹ nhàng bằng tiếng Việt dễ hiểu:
    > *"Dạ em sẵn sàng tạo ảnh trên Mèo Con Studio rồi ạ! Bạn gửi giúp em 2 thứ này nha:*
    > *1. **1 tấm ảnh** bạn muốn ghép*
    > *2. **Đoạn kịch bản tin nhắn** (ai nói câu nào, ví dụ Nữ: ... Nam: ... — hoặc kể ý để em tự chia giúp cũng được ạ)."*
  - Nếu người dùng gõ/đọc giọng nói tự nhiên dùng **`Em:` / `Anh:`** hoặc **`Gái:` / `Trai:`** thay vì `Nữ:` / `Nam:`: **tự động đổi nhãn** sang `Nữ:` (bên phải gửi) và `Nam:` (bên trái nhận) giúp họ mà không bắt họ gõ lại; vẫn giữ nguyên nội dung lời thoại, dấu câu và emoji.
  - Khi người dùng yêu cầu chỉnh sửa bằng lời nói đời thường sau khi xem ảnh (ví dụ *"ảnh tối quá cho sáng lên"*, *"cắt bớt phần dưới ảnh"*, *"đẩy khung chat xuống thấp hơn"*, *"đổi sang nền tối / hoa anh đào / Polaroid"*, *"chữ to thêm chút"*, *"thêm icon khóc / sticker lớn"*): tự ánh xạ sang đúng điều khiển trong [references/browser-workflow.md](./references/browser-workflow.md) và `script#ai-agent-manifest`, cập nhật ngay trên trang web và gửi lại ảnh mới.

---

## Core Design Contract (Locked Defaults on Global Web)

- **Canvas:** `1080 × 1920` (`9:16` native TikTok photo; optional `2×` = `2160 × 3840`).
- **Reversed Speaker Sides (Girlfriend POV):**
  - **`Nữ:` (Sender — RIGHT):** Messenger Love pink `#f9025a` (or theme sender gradient), white text `#ffffff`, subtle mini cat-avatar read receipt below the last `Nữ` bubble.
  - **`Nam:` (Receiver — LEFT):** Blush-white `#fff5f5` (or theme receiver bubble), dark/light text, bunny-eared cat avatar (`avatar-cat.jpg`) on the left.
- **18 Themes & 5 Templates:** Supports 18 curated Messenger themes (`love`, `sakura`, `berry`, `candy`, `milk-tea`, `dark`, `astro`, `lofi`, `cyber-lavender`, `midnight-ocean`, `cottagecore`, `matcha`, `sunset`, `ocean`, `autumn`, `classic`, `tiedye`, `monochrome`) and 5 layout templates (`fade-card`, `full-glass`, `polaroid`, `split-sheet`, `minimal-bubbles`) via clean mini-card popups.
- **Mobile-First Readability & Real Messenger Ratio:** `38px` message font balanced with `~40px` Semibold header name (`Anh yêu ❤️`), `1004px` card width, safe `"Hôm qua 22:15"` default timestamp, chat card in the lower region (`42%` default, auto-centered horizontally), top photo smoothly feathered into pastel backdrop.
- **AI-Native Control Protocol (`meo-con-studio-ai/1.0`):** The global web embeds a full machine-readable JSON-LD manifest (`script#ai-agent-manifest`), semantic `data-ai-section` / `data-ai-action` / `data-ai-intent` / `aria-description` hints on controls, live state telemetry on `#result-stage[data-*]`, and `window.MeoConStudioAI`. Always translate the user's goal into the matching web parameters instead of sticking rigidly to defaults.
- **Independent Channel:** Do **not** invoke video/CapCut/MP3 pipelines or modify any other installed skills.

---

## 4-Step Execution Workflow

### Step 1: Prepare Photo & Script Inputs
1. Locate the user's input photo (uploaded chat image or local file path). If photo or script is missing, politely ask for the missing item in plain everyday Vietnamese (see Low-Tech rules above) and wait.
2. Normalize the script without altering the user's wording:
   - Keep exact Vietnamese spelling, diacritics, punctuation, line breaks, and emojis verbatim.
   - Normalize speaker prefixes cleanly (`Nữ:` / `Em:` / `Gái:` → `Nữ:`, `Nam:` / `Anh:` / `Trai:` → `Nam:`).
   - Note any styling/editing intent expressed in plain language (brighter/darker photo, crop edges, softer/sharper fade divider, theme mood, template layout, font size, receiver name, timestamp, stickers/emojis). If unspecified, **keep all global web defaults**.
3. Stage the input photo for the `browser` subagent using a **single-segment ASCII filename** inside your conversation's artifact upload sandbox:
   ```bash
   mkdir -p "<Artifact Directory Path>/browser_sandbox/uploads"
   cp "<source_photo_path>" "<Artifact Directory Path>/browser_sandbox/uploads/input_photo.<ext>"
   ```
   *(Never pass a nested path or workspace path to `setInputFiles`; copy to `browser_sandbox/uploads/<filename>` and pass only `<filename>`.)*

### Step 2: Drive the Global Web via `browser` Subagent
1. Call `invoke_subagent` with `TypeName: "browser"` and `Model: "flash"` using the exact prompt template and DOM selectors in [references/browser-workflow.md](./references/browser-workflow.md).
2. Target URL: `https://le-hai-dang.github.io/messenger-love-photo-card/`
3. Required browser actions:
   - Wait for `#result-stage[data-state="ready"]`.
   - Upload `input_photo.<ext>` into `input#photo-upload` via `setInputFiles`, then wait for `#photo-status[data-has-photo="true"]`.
   - If the user's photo has unwanted edges/overlays or needs reframing, open `#open-crop-modal`, pick a ratio (`free`, `4:3`, `1:1`, `4:5`, `9:16`), drag `#crop-canvas`, and click `#apply-crop`.
   - Replace `textarea#script` verbatim with the prepared `Nữ:` / `Nam:` script (updates preview automatically on every change; standalone 1–3 emoji lines render as large bubble-free Messenger stickers, and `#sticker-bar` provides quick Windows-friendly emoji/sticker insertion).
   - Map user styling goals to the web's semantic controls (see [references/browser-workflow.md](./references/browser-workflow.md) and `script#ai-agent-manifest` on the page): template popup (`#open-template-modal`), 18-theme popup (`#open-theme-modal`), brightness/contrast/saturation, fade divider height & softness, photo/chat zoom & vertical placement, typography, colors, or `2×` export. Do **not** replace the default cat avatar unless asked.
   - Wait for `#result-stage[data-state="ready"]` (or click `button#generate` labeled `Tạo ảnh` to force strict validation), inspect `#result-stage` telemetry attributes (`data-theme`, `data-template`, `data-chat-top-pct`, `data-font-size`, `data-photo-brightness`, `data-photo-cropped`), then click `a#download-png` to download the final PNG into `browser_sandbox/downloads/`.
4. **Prohibited:** Never use an AI image generator to draw fake Messenger UI or bake text. Always export directly from **Mèo Con Studio**'s deterministic Canvas 2D renderer.

### Step 3: Save Output & Mandatory Visual QC (`read_file`)
1. Copy the downloaded PNG into a clean output directory inside the active workspace (e.g., `./MessengerLove-PhotoCard/outputs/<YYYYMMDD_HHMMSS>_<slug>/`, or the folder requested by the user) alongside `script.txt`.
2. **Inspect the exported PNG visually with `read_file`** against all 6 checks:
   1. **Faces unobstructed:** Couple/subject faces at the top are sharp and never covered by the chat card or cropped awkwardly.
   2. **Seamless feather fade:** Bottom (and any exposed edge) of the photo blends softly into the lower backdrop with zero hard seam.
   3. **Authentic Messenger look:** Crisp theme wallpaper, balanced header/composer, safe `"Hôm qua"` timestamp (or user-specified time).
   4. **Correct sides & cat avatar:** `Nữ` right (sender), `Nam` left (receiver + bunny-eared cat avatar).
   5. **Mobile-readable text:** Message text is crisp, complete, with valid Vietnamese diacritics and emojis, zero overlap or clipping.
   6. **Balanced lower placement:** Chat card is centered horizontally and sits cleanly in the lower region.
3. If framing or lighting needs adjustment:
   - Reuse the open `browser` subagent via `send_message` to adjust brightness, crop, photo zoom/position, fade divider, or chat vertical position, wait for `#result-stage[data-state="ready"]`, re-download `a#download-png`, and re-verify with `read_file`.

### Step 4: Deliver Final Result (Plain, Friendly Vietnamese)
- Return a clickable `file://` link to the saved `1080×1920` PNG in simple, warm, non-technical Vietnamese.
- Invite the user naturally to ask for tweaks in plain words (e.g., *"Nếu bạn muốn ảnh sáng hơn, đổi sang màu khác, cắt lại ảnh hay đẩy khung chat lên/xuống cứ nhắn mình chỉnh ngay nhé!"*).
