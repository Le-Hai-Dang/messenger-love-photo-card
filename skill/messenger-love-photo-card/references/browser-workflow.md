# Browser Automation Reference — Messenger Love Photo Card

## Global Web URL (Works on Any Machine — No Local Repo Needed)

- **Global Live URL:** `https://le-hai-dang.github.io/messenger-love-photo-card/`
- **Source & Updates:** `https://github.com/Le-Hai-Dang/messenger-love-photo-card`

---

## AI-Native Control Protocol (`meo-con-studio-ai/1.0`)

The live page embeds a structured AI Control Protocol so any Antigravity / browser agent immediately understands **where to go, what each control changes, and how to satisfy user intent**:
- **Manifest JSON:** `script#ai-agent-manifest` (contains `workflow`, `intentPlaybook`, all 18 themes & 5 templates with mood/use-case descriptions, and `telemetryAttributes`).
- **Semantic DOM & A11y hints:** Every panel has `data-ai-section` + `data-ai-purpose`; key interactive elements carry `data-ai-action`, `data-ai-intent`, and `aria-description`.
- **Live Render Telemetry on `#result-stage`:** `data-state`, `data-theme`, `data-template`, `data-dimensions`, `data-message-count`, `data-font-size`, `data-chat-top-pct`, `data-chat-scale`, `data-photo-loaded`, `data-photo-cropped`, `data-photo-brightness`, `data-photo-zoom`, `data-fade-height`, `data-fade-softness`, `data-filename`.
- **Optional JS Bridge (when available):** `window.MeoConStudioAI.{getManifest, getState, setTheme, setTemplate, applySettings, setScript, insertEmoji, insertBigSticker}`.

### User Goal → Exact Web Action Playbook

| User Intent (Natural Language) | Exact Controls & Recommended Values |
|---|---|
| *"Ảnh tối quá / sáng quá / nhợt nhạt"* | `input#setting-photoBrightness` (`108–122` brighter, `75–90` darker); open `details#photo-more-details` for `input#setting-photoContrast` & `input#setting-photoSaturation` |
| *"Cắt bớt viền / cắt bỏ khung cũ / tập trung vào mặt"* | Click `#open-crop-modal` → choose `#crop-ratios [data-ratio="4:3\|1:1\|4:5\|9:16\|free"]` → drag `#crop-canvas` → click `#apply-crop` |
| *"Chỉnh phần mờ ngăn cách ảnh với khung chat mềm/sắc hơn"* | `input#setting-photoFadeHeight` (`20–95%`, default `58`), `input#setting-photoFadeSoftness` (`0px` sharp, `220px` natural, `380–520px` dreamy), `input#setting-backdropBlur` (`0–120px`), `input#setting-backdropTintOpacity` (`0–100%`) |
| *"Khung chat che mặt / đẩy chat thấp xuống / phóng to thu nhỏ"* | `input#setting-chatTopPercent` (`44–56` pushes lower, horizontally always auto-centered), `input#setting-chatScale` (`0.6–1.2` or `#chat-zoom-out`/`#chat-zoom-in`), `input#setting-photoZoom` (`0.5–3.0` or `#photo-zoom-out`/`#photo-zoom-in`), `input#setting-photoY` (negative lifts faces up) |
| *"Chữ to/nhỏ/đậm hơn / đổi tỉ lệ chữ Anh yêu"* | `input#setting-fontSize` (`22–64`, default `38`), `select#setting-fontWeight` (`400\|500\|600` in `#bubble-details`), `input#setting-headerScale` (`0.7–1.4` in `#card-details`), `input#setting-cardWidth` (`680–1060` in `#card-details`) |
| *"Đổi vibe / chủ đề tối, lãng mạn, chill, tối giản"* | Click `#open-theme-modal` → click `#theme-modal [data-theme="<id>"]` (`love`, `sakura`, `berry`, `candy`, `milk-tea`, `dark`, `astro`, `lofi`, `cyber-lavender`, `midnight-ocean`, `cottagecore`, `matcha`, `sunset`, `ocean`, `autumn`, `classic`, `tiedye`, `monochrome`) |
| *"Đổi kiểu bố cục Polaroid / ảnh full kính mờ / tờ đáy / thả nổi"* | Click `#open-template-modal` → click `#template-modal [data-template="<id>"]` (`fade-card`, `full-glass`, `polaroid`, `split-sheet`, `minimal-bubbles`); edit `input#setting-polaroidCaption` for Polaroid |
| *"Thêm emoji / gửi riêng tin nhắn sticker dễ thương"* | Click `#sticker-tabs [data-stk-tab="blob\|cuppy\|f3d\|emoji"]` → choose `#sticker-speaker-select` (`Nữ` or `Nam`) → click `[data-insert-image-sticker="<id>"]` (appends separate standalone message `Nữ: [sticker:<id>]` or `Nam: [sticker:<id>]`, 58 cute open-source stickers from BlobCats/Cuppy/Fluent3D) or use `emoji` tab (`[data-insert-emoji]`) for inline emojis; adjust size via `input#setting-stickerSize` (`110–320px`) |
| *"Xuất ảnh siêu nét 2×"* | Open `details#advanced-details` → set `select#setting-scale` to `"2"` (`2160×3840`) → click `a#download-png` |

---

## Stable DOM Selectors

| Control | Selector | Default / Notes |
|---|---|---|
| Layout template popup (5) | Click `#open-template-modal` → `#template-modal [data-template="<id>"]` | `fade-card` (default), `full-glass`, `polaroid`, `split-sheet`, `minimal-bubbles` |
| Messenger theme popup (18) | Click `#open-theme-modal` → `#theme-modal [data-theme="<id>"]` | `love` (default), `sakura`, `berry`, `candy`, `milk-tea`, `dark`, `astro`, `lofi`, `cyber-lavender`, `midnight-ocean`, `cottagecore`, `matcha`, `sunset`, `ocean`, `autumn`, `classic`, `tiedye`, `monochrome` |
| Polaroid caption | `input#setting-polaroidCaption` | Visible when `template="polaroid"` (default `Kỷ niệm của tụi mình ♡`) |
| Dark Mode header/composer toggle | `input#setting-darkChrome` | Auto-enabled by `dark` theme, manually toggleable anytime |
| Photo file input | `input#photo-upload` | Use `setInputFiles` with bare `<filename>` staged in `browser_sandbox/uploads/` |
| Original photo cropper modal | Click `#open-crop-modal` → `#crop-modal` (`#crop-ratios [data-ratio="free|4:3|1:1|4:5|9:16"]`, `#apply-crop`, `#reset-crop`) | Non-destructive interactive crop on original uploaded photo |
| Photo brightness / contrast / saturation (%) | `input#setting-photoBrightness`, `input#setting-photoContrast`, `input#setting-photoSaturation` | Defaults `100`, `100`, `100` (brightness `40–160%`, contrast `50–160%`, saturation `0–180%`) |
| Photo upload status | `#photo-status` | Ready when `data-has-photo="true"` |
| Photo zoom (×) | `input#setting-photoZoom` / `#photo-zoom-in` / `#photo-zoom-out` | Default `1` (`0.5`–`3.0`; slider + mousewheel on photo area) |
| Photo horizontal / vertical shift (px) | `input#setting-photoX`, `input#setting-photoY` | Default `0`, `0` (also directly draggable on `#phone-frame`) |
| Clear photo boundary (%) | `input#setting-photoFadeHeight` | Default `58` (`20`–`95`; where sharp photo ends) |
| Fade divider thickness (px) | `input#setting-photoFadeSoftness` | Default `220` (`0`–`650`; blur/feather transition band between clear photo & chat) |
| Lower backdrop blur (px) | `input#setting-backdropBlur` | Default `68` (`0`–`120`) |
| Lower color veil opacity (%) | `input#setting-backdropTintOpacity` | Default `85` (`0`–`100`) |
| Backdrop gradient style & custom color | `select#setting-backdropStyle`, `input#setting-backdropColor` | `love-pink` (default), `photo-blur`, `warm-peach`, `custom` |
| Dialogue script textarea | `textarea#script` | Exact `Nữ:` / `Nam:` lines (auto-updates preview live on every keystroke; 1–3 emoji-only lines render as large bubble-free stickers) |
| Cute Image Sticker & Emoji bar (58 stickers + 32 emojis) | `#sticker-bar`, `#sticker-tabs [data-stk-tab="blob\|cuppy\|f3d\|emoji"]`, `[data-insert-image-sticker="<id>"]`, `[data-insert-emoji]`, `#sticker-speaker-select`, `input#setting-stickerSize` | Sends standalone bubble-free Messenger image sticker turn (`Nữ: [sticker:<id>]` or `Nam: [sticker:<id>]`) or inserts inline emoji at cursor |
| Receiver name / status | `input#setting-receiverName`, `input#setting-receiverStatus` | Default `Anh yêu ❤️` / `Đang hoạt động` |
| Timestamp | `input#setting-chatTime` | Default `Hôm qua 22:15` (clear to hide) |
| Chat vertical position (%) | `input#setting-chatTopPercent` | Default `42` (`2`–`78`; always auto-centered horizontally; also vertically draggable on `#phone-frame`) |
| Whole chat card zoom/scale (×) | `input#setting-chatScale` / `#chat-zoom-in` / `#chat-zoom-out` | Default `1` (`0.6`–`1.2`; slider + mousewheel over chat card) |
| Message font size / weight / line height | `input#setting-fontSize`, `select#setting-fontWeight`, `input#setting-lineHeightRatio` | Default `38` (`22`–`64`), `400`, `1.28` |
| Chat card width / radius / shadow / opacity | `input#setting-cardWidth`, `input#setting-cardRadius`, `input#setting-cardShadow`, `input#setting-wallpaperOpacity` | Defaults `1004`, `34`, `100`, `100` |
| Header scale / chrome opacity / border | `input#setting-headerScale`, `input#setting-chromeOpacity`, `input#setting-cardBorderOpacity` | Defaults `1`, `88`, `56` |
| Bubble gap / padding / radius / avatar size | `input#setting-messageGap`, `input#setting-bubblePadScale`, `input#setting-bubbleRadius`, `input#setting-avatarSize` | Defaults `15`, `1`, `31`, `56` |
| Colors (sender, receiver, accent) | `input#setting-senderColor`, `input#setting-senderText`, `input#setting-receiverColor`, `input#setting-receiverText`, `input#setting-accentColor` | Defaults `#f9025a`, `#ffffff`, `#fff5f5`, `#080809`, `#e71460` |
| Export resolution scale | `select#setting-scale` | `1` (`1080×1920`, default) or `2` (`2160×3840`) |
| Header / Active Dot / Composer / Seen toggles | `input#setting-showHeader`, `input#setting-showActiveDot`, `input#setting-showComposer`, `input#setting-showSeen` | All checked by default |
| Receiver cat avatar & Chat wallpaper | `input#avatar-upload`, `input#wallpaper-upload` | Keep default cat & Meta Love wallpaper unless user asks to change |
| Interactive preview canvas | `#phone-frame` / `canvas#live-canvas` | Drag photo freely; drag chat card up/down (auto-centered); scroll wheel zooms hovered element |
| Generate button (`Tạo ảnh`) | `button#generate` | Optional strict validate/regenerate; preview already auto-syncs live when editing |
| Render state container | `#result-stage` | `data-state="ready"`, `data-dimensions`, `data-filename` |
| PNG download link | `a#download-png` | Direct `blob:` PNG download to `browser_sandbox/downloads/` |
| Output summary labels | `#output-dimensions`, `#output-meta` | Verify exact output size, font size, and chat `%` |

---

## `browser` Subagent Prompt Template (`Model: "flash"`)

> **Before calling `invoke_subagent`:** copy the source photo to `<Artifact Directory Path>/browser_sandbox/uploads/<filename>` (single-segment filename, e.g., `input_photo.jpg`).

```text
Open https://le-hai-dang.github.io/messenger-love-photo-card/ in the browser.
1. Wait for the page to load and `#result-stage[data-state="ready"]`.
2. Upload `<filename>` into `input#photo-upload` via `setInputFiles`.
3. Wait for `#photo-status[data-has-photo="true"]` and `#result-stage[data-state="ready"]`.
4. Replace the entire text inside `textarea#script` verbatim with the script below (preserve every Vietnamese character, punctuation mark, line break, and emoji):
---
<EXACT_SCRIPT_HERE>
---
5. (Optional — include only if requested by the user) Update `input#setting-receiverName`, `input#setting-chatTime`, `input#setting-chatTopPercent`, `input#setting-fontSize`, `input#setting-photoX`, `input#setting-photoY`, or `input#setting-photoZoom`. Do NOT change the default cat avatar or colors unless explicitly requested.
6. Click `button#generate` and wait for `#result-stage[data-state="ready"]`.
7. Click `a#download-png` to download the generated PNG.
8. Return the exact downloaded file path in `browser_sandbox/downloads/`, `#output-dimensions`, `#output-meta`, and any console/page error if present.
```

---

## Visual QC Auto-Adjustment Guide

- **Chat card slightly touches chins/faces:** Increase `input#setting-chatTopPercent` (`44`–`52`) or shift photo upward with negative `input#setting-photoY` (`-40` to `-120`).
- **Wide/landscape photo leaves too much pink space above chat card:** Shift photo downward with positive `input#setting-photoY` (`+40` to `+100`), zoom slightly (`input#setting-photoZoom` = `1.1`–`1.25`), or pull chat slightly higher (`36`–`40`).
- **Very long dialogue (7–10+ lines):** The web auto-scales `density` down to `64%` to avoid clipping; inspect visually to ensure every line remains comfortable to read on a mobile screen, or shorten slightly / adjust `input#setting-fontSize` to `38`–`40`.
