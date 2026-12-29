---
name: messenger-love-photo-card
description: >-
  Generate a single organic 9:16 (1080×1920) TikTok chat photo card using **Mèo Con Studio**
  (global public web app: https://le-hai-dang.github.io/messenger-love-photo-card/) with 1
  portrait/couple photo and 1 Nam/Nữ dialogue script. Supports 18 curated Messenger themes
  (Tình yêu, Hoa anh đào, Dâu rừng, Kẹo ngọt, Trà sữa, Đêm tối, Vũ trụ sao, Lo-Fi Đêm mưa,
  Tím khói, Biển đêm, Đồng quê Cottagecore, Matcha, Hoàng hôn, Biển xanh, Mùa thu, Xanh gốc,
  Sắc màu Tie-Dye, Tối giản) via a compact mini-card popup gallery and 5 layout templates
  (Thẻ tan mờ, Kính mờ Full, Polaroid, Tờ đáy iOS, Thả nổi) with reversed speaker sides
  (Nữ sender on right, Nam receiver on left with bunny-eared cat avatar), balanced 38px text,
  and "Hôm qua" default timestamp. Runs 100% via the global web URL with no local repository
  required. Use automatically or via `/messenger-love-photo-card` whenever the user supplies a
  photo + Nam/Nữ script to produce a single 9:16 chat photo card.
---

# Mèo Con Studio (`messenger-love-photo-card`) — Portable Antigravity Skill

Turn **2 inputs** (**1 real couple/portrait photo** + **1 `Nữ:` / `Nam:` dialogue script**) into **1 organic `1080×1920` (`9:16`) PNG photo card** rendered deterministically via Canvas 2D on **Mèo Con Studio** — **no local repo, no local server, no AI-generated fake UI**.

> **Global Web App (No Repo Required):**
> `https://le-hai-dang.github.io/messenger-love-photo-card/`
>
> Everything runs 100% client-side in the browser (images and scripts are never uploaded to any backend server).
> Supports **18 Messenger themes** (`love`, `sakura`, `berry`, `candy`, `milk-tea`, `dark`, `astro`, `lofi`, `cyber-lavender`, `midnight-ocean`, `cottagecore`, `matcha`, `sunset`, `ocean`, `autumn`, `classic`, `tiedye`, `monochrome`) and **5 layout templates** (`fade-card`, `full-glass`, `polaroid`, `split-sheet`, `minimal-bubbles`) via clean mini-card popups.

> **Detailed selectors, drag/layout tuning, and browser subagent prompt template:**
> [references/browser-workflow.md](./references/browser-workflow.md)
>
> **Sample input script:**
> [examples/sample_script.txt](./examples/sample_script.txt)

---

## Core Design Contract (Locked Defaults on Global Web)

- **Canvas:** `1080 × 1920` (`9:16` native TikTok photo; optional `2×` = `2160 × 3840`).
- **Reversed Speaker Sides (Girlfriend POV):**
  - **`Nữ:` (Sender — RIGHT):** Messenger Love pink `#f9025a`, white text `#ffffff`, subtle mini cat-avatar read receipt below the last `Nữ` bubble.
  - **`Nam:` (Receiver — LEFT):** Blush-white `#fff5f5`, dark text `#080809`, bunny-eared cat avatar (`avatar-cat.jpg`) on the left.
- **Authentic Messenger Love Look:** Real Meta floating-hearts wallpaper, frosted header (`Anh yêu ❤️` / `Đang hoạt động` / phone + video icons), clean `"Hôm qua 22:15"` timestamp, authentic composer bar (`Nhắn tin` + heart).
- **Mobile-First Readability & Real Messenger Ratio:** `38px` message font balanced with `~40px` Semibold header name (`Anh yêu ❤️`), `1004px` card width, chat card placed in the lower region (`42%` default, auto-centered horizontally), top photo smoothly feathered into pastel rose.
- **AI-Native Control Protocol (`meo-con-studio-ai/1.0`):** The global web embeds a full machine-readable manifest (`script#ai-agent-manifest`), semantic `data-ai-section` / `data-ai-action` / `data-ai-intent` / `aria-description` hints on controls, live state telemetry on `#result-stage[data-*]`, and `window.MeoConStudioAI`. Always translate the user's goal (brighter photo, crop edges, softer/sharper fade divider, lower/smaller chat, dark/sweet/nature vibe, Polaroid/full-glass/sheet/floating-bubbles layout, stickers/emojis) into the matching web parameters instead of sticking rigidly to defaults.
- **Independent Channel:** Do **not** invoke video/CapCut/MP3 pipelines or modify any other installed skills.

---

## 4-Step Execution Workflow

### Step 1: Prepare Photo & Script Inputs
1. Locate the user's input photo (uploaded chat image or local file path).
2. Normalize the script without rewriting dialogue:
   - Keep exact Vietnamese spelling, diacritics, punctuation, line breaks, and emojis verbatim.
   - Ensure every turn starts with `Nữ:` or `Nam:` (strip accidental leading/trailing blank lines).
   - Note any explicit user overrides (receiver name, timestamp, font size, chat vertical position, photo zoom/position, hiding header/composer). If unspecified, **keep all global web defaults**.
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
4. **Prohibited:** Never use an AI image generator to draw fake Messenger UI or bake text. Always export directly from the global web app's deterministic Canvas 2D renderer.

### Step 3: Save Output & Mandatory Visual QC (`read_file`)
1. Copy the downloaded PNG into a clean output directory inside the active workspace (e.g., `./MessengerLove-PhotoCard/outputs/<YYYYMMDD_HHMMSS>_<slug>/`, or the folder requested by the user) alongside `script.txt`.
2. **Inspect the exported PNG visually with `read_file`** against all 6 checks:
   1. **Faces unobstructed:** Couple/subject faces at the top are sharp and never covered by the chat card or cropped awkwardly.
   2. **Seamless feather fade:** Bottom (and any exposed edge) of the photo blends softly into the pink backdrop with zero hard seam.
   3. **Authentic Messenger Love theme:** Real floating-hearts wallpaper, crisp header/composer, safe `"Hôm qua"` timestamp (or user-specified time).
   4. **Correct sides & cat avatar:** `Nữ` right (pink), `Nam` left (white + bunny-eared cat avatar).
   5. **Mobile-readable text:** Message text is large, crisp, complete, with valid Vietnamese diacritics and emojis, zero overlap or clipping.
   6. **Balanced lower placement:** Chat card is centered horizontally and sits cleanly in the lower region.
3. If framing needs adjustment (e.g., faces sit slightly low or chat card needs shifting):
   - Reuse the open `browser` subagent via `send_message` to tweak `input#setting-photoX`, `input#setting-photoY`, `input#setting-photoZoom`, `input#setting-chatTopPercent`, or `input#setting-fontSize` (or drag directly on `#phone-frame`), click `button#generate`, re-download `a#download-png`, and re-verify with `read_file`.

### Step 4: Deliver Final Result
- Return a clickable `file://` link to the saved `1080×1920` PNG, along with dimensions, font size, chat vertical position (`%`), and any framing adjustments made.
- Mention that the user can also fine-tune photo position/zoom or drag the auto-centered chat card directly at `https://le-hai-dang.github.io/messenger-love-photo-card/`.
