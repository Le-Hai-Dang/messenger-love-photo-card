# Mèo Con Studio

**Global Live Web App:** https://le-hai-dang.github.io/messenger-love-photo-card/

Static 100% browser-only studio creating organic 9:16 (`1080 × 1920`, optional `2×`) TikTok chat photo cards:
- **5 Layout Templates (via compact popup):** `Thẻ tan mờ` (`fade-card`), `Kính mờ Full` (`full-glass`), `Polaroid` (`polaroid`), `Tờ đáy iOS` (`split-sheet`), and `Thả nổi` (`minimal-bubbles`)
- **18 Authentic Messenger Themes (via mini-card popup with category tabs):** `Tình yêu` (Meta Love), `Hoa anh đào`, `Dâu rừng` (Berry), `Kẹo ngọt`, `Trà sữa`, `Đêm tối` (Dark Mode), `Vũ trụ sao` (Astrology), `Lo-Fi Đêm mưa`, `Tím khói` (Cyber Lavender), `Biển đêm` (Vapor Blue), `Đồng quê` (Cottagecore), `Matcha`, `Hoàng hôn`, `Biển xanh`, `Mùa thu`, `Xanh gốc`, `Sắc màu` (Tie-Dye), and `Tối giản` (Monochrome)
- **Reversed speaker sides (Girlfriend POV):** `Nữ:` on the right (sender) and `Nam:` on the left (receiver with bunny-eared cat avatar)
- **Balanced authentic Messenger proportions:** `38px` message typography balanced with `~40px` Semibold header name and safe `"Hôm qua 22:15"` default timestamp
- **Full interactive control:** built-in non-destructive **original photo cropper** (`free`, `4:3`, `1:1`, `4:5`, `9:16`), **photo brightness / contrast / saturation**, drag photo freely, drag chat vertically (auto-centered), zoom both photo & chat card, fine-tune the clear-to-blur transition divider, colors, spacing, custom avatar, and custom chat wallpaper

Everything renders deterministically via Canvas 2D locally in your browser — no AI artifacts, no server upload, no watermark.

---

## Install as an Antigravity Skill (Any Machine — No Repo Clone Needed)

Any Antigravity instance can install this skill globally so sending **1 photo + 1 `Nữ:`/`Nam:` script** (optionally specifying a theme/template) automatically drives **Mèo Con Studio** at `https://le-hai-dang.github.io/messenger-love-photo-card/` and returns the exported `1080×1920` PNG.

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
