# Messenger Love Photo Card

**Global Live Web App:** https://le-hai-dang.github.io/messenger-love-photo-card/

Static 100% browser-only generator creating a single organic 9:16 (`1080 × 1920`, optional `2×`) TikTok photo card combining:
- A couple/portrait background photo on the upper half smoothly feathered into a soft Messenger Love pink backdrop
- An authentic Meta Messenger Love chat card (original floating-hearts wallpaper + bunny-eared cat avatar)
- **Reversed speaker sides (Girlfriend POV):** `Nữ:` on the right (pink `#f9025a` sender bubble) and `Nam:` on the left (`#fff5f5` receiver bubble with cat avatar)
- **Authentic Messenger proportions:** `38px` message typography balanced with `~40px` Semibold header name (`1004px` card width) and safe `"Hôm qua 22:15"` default timestamp
- **Direct drag-and-drop on preview:** drag photo freely (+ mousewheel zoom) and drag chat card vertically (always auto-centered horizontally)

Everything renders deterministically via Canvas 2D locally in your browser — no AI artifacts, no server upload, no watermark.

---

## Install as an Antigravity Skill (Any Machine — No Repo Clone Needed)

Any Antigravity instance can install this skill globally so sending **1 photo + 1 `Nữ:`/`Nam:` script** automatically drives the global web app at `https://le-hai-dang.github.io/messenger-love-photo-card/` and returns the exported `1080×1920` PNG.

### Direct Download Links (Global)
- **Packaged Skill ZIP:** https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip
- **Skill Definition (`SKILL.md`):** https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card/SKILL.md

### One-Line Global Install (macOS / Linux)
```bash
mkdir -p ~/.gemini/config/skills && \
curl -fsSL https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip -o /tmp/mlpc-skill.zip && \
unzip -o /tmp/mlpc-skill.zip -d ~/.gemini/config/skills && \
rm /tmp/mlpc-skill.zip
```

### One-Line Global Install (Windows PowerShell)
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\skills" | Out-Null
Invoke-WebRequest "https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip" -OutFile "$env:TEMP\mlpc-skill.zip"
Expand-Archive -Force "$env:TEMP\mlpc-skill.zip" -DestinationPath "$env:USERPROFILE\.gemini\config\skills"
Remove-Item "$env:TEMP\mlpc-skill.zip"
```

After installing, open any Antigravity conversation and send **1 photo + 1 `Nữ:` / `Nam:` script** (or type `/messenger-love-photo-card`).
