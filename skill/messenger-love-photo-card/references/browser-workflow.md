# Browser Automation Reference — Messenger Love Photo Card

## Global Web URL (Works on Any Machine — No Local Repo Needed)

- **Global Live URL:** `https://le-hai-dang.github.io/messenger-love-photo-card/`
- **Source & Updates:** `https://github.com/Le-Hai-Dang/messenger-love-photo-card`

---

## Stable DOM Selectors

| Control | Selector | Default / Notes |
|---|---|---|
| Photo file input | `input#photo-upload` | Use `setInputFiles` with bare `<filename>` staged in `browser_sandbox/uploads/` |
| Photo upload status | `#photo-status` | Ready when `data-has-photo="true"` |
| Photo horizontal / vertical shift (px) | `input#setting-photoX`, `input#setting-photoY` | Default `0`, `0` (also directly draggable on `#phone-frame`) |
| Photo zoom (×) | `input#setting-photoZoom` | Default `1` (`0.8`–`2.5`; mousewheel on photo area also zooms) |
| Dialogue script textarea | `textarea#script` | Exact `Nữ:` / `Nam:` lines |
| Receiver name (Nam) | `input#setting-receiverName` | Default `Anh yêu ❤️` |
| Timestamp | `input#setting-chatTime` | Default `Hôm qua 22:15` (clear to hide) |
| Chat vertical position (%) | `input#setting-chatTopPercent` | Default `42` (`5`–`75`; always auto-centered horizontally; also vertically draggable on `#phone-frame`) |
| Message font size (px) | `input#setting-fontSize` | Default `38` (`26`–`64`; balanced 1:1 with ~40px header name like real Messenger) |
| Chat card width (px) | `input#setting-cardWidth` | Default `1004` (`820`–`1056`, inside `details#advanced-details`) |
| Backdrop gradient style | `select#setting-backdropStyle` | `love-pink` (default), `photo-blur`, `warm-peach` (inside `details#advanced-details`) |
| Export resolution scale | `select#setting-scale` | `1` (`1080×1920`, default) or `2` (`2160×3840`) |
| Header / Composer / Seen toggles | `input#setting-showHeader`, `input#setting-showComposer`, `input#setting-showSeen` | All checked by default |
| Receiver cat avatar | `input#avatar-upload` / `button#avatar-default` | Keep default bunny-eared cat unless user asks to change |
| Interactive preview canvas | `#phone-frame` / `canvas#live-canvas` | Drag photo freely; drag chat card up/down (auto-centered) |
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
