# Browser Automation Reference — Messenger Love Photo Card

## Global Web URL (Works on Any Machine — No Local Repo Needed)

- **Global Live URL:** `https://le-hai-dang.github.io/messenger-love-photo-card/`
- **Source & Updates:** `https://github.com/Le-Hai-Dang/messenger-love-photo-card`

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
| Dialogue script textarea | `textarea#script` | Exact `Nữ:` / `Nam:` lines |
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
| Generate button | `button#generate` | Wait for `#result-stage[data-state="ready"]` |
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
