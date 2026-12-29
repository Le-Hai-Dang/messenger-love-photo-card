# Hướng Dẫn Cài Đặt Skill **Mèo Con Studio** (`messenger-love-photo-card`) Cho Antigravity

> **Gửi file này (hoặc gửi link GitHub `https://github.com/Le-Hai-Dang/messenger-love-photo-card`) cho Antigravity trên bất kỳ máy nào và nhắn:**
> *"Hãy đọc hướng dẫn này và cài đặt global skill Mèo Con Studio cho tôi."*

---

## Thông tin nguồn Global (Không cần clone repo)

- **Trang web Global (dùng trực tiếp):** `https://le-hai-dang.github.io/messenger-love-photo-card/`
- **Gói Skill `.zip` chính thức:** `https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip`
- **File `SKILL.md` gốc:** `https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card/SKILL.md`
- **Public GitHub Repo:** `https://github.com/Le-Hai-Dang/messenger-love-photo-card`

---

## Hướng dẫn thực thi cho Antigravity

### Bước 1: Cài đặt Global Skill (áp dụng cho mọi workspace trên máy)

Chạy lệnh tương ứng với hệ điều hành của máy hiện tại:

#### macOS / Linux
```bash
mkdir -p ~/.gemini/config/skills && \
curl -fsSL https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip -o /tmp/meo-con-studio-skill.zip && \
unzip -o /tmp/meo-con-studio-skill.zip -d ~/.gemini/config/skills && \
rm -f /tmp/meo-con-studio-skill.zip
```

#### Windows (PowerShell)
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\skills" | Out-Null
Invoke-WebRequest "https://le-hai-dang.github.io/messenger-love-photo-card/skill/messenger-love-photo-card.zip" -OutFile "$env:TEMP\meo-con-studio-skill.zip"
Expand-Archive -Force "$env:TEMP\meo-con-studio-skill.zip" -DestinationPath "$env:USERPROFILE\.gemini\config\skills"
Remove-Item -Force "$env:TEMP\meo-con-studio-skill.zip"
```

*(Tùy chọn: nếu người dùng chỉ muốn cài cục bộ trong 1 dự án thay vì toàn máy, giải nén vào `<workspace>/.agents/skills/` thay vì `~/.gemini/config/skills/`.)*

---

### Bước 2: Xác minh cài đặt

Kiểm tra cấu trúc thư mục sau đã có đủ 3 file:
```text
~/.gemini/config/skills/messenger-love-photo-card/
├── SKILL.md
├── references/
│   └── browser-workflow.md
└── examples/
    └── sample_script.txt
```

Lệnh kiểm tra nhanh (macOS / Linux):
```bash
ls -la ~/.gemini/config/skills/messenger-love-photo-card ~/.gemini/config/skills/messenger-love-photo-card/references
```

Lệnh kiểm tra nhanh (Windows PowerShell):
```powershell
Get-ChildItem -Recurse "$env:USERPROFILE\.gemini\config\skills\messenger-love-photo-card"
```

---

### Bước 3: Báo hoàn tất & Cách dùng bằng giọng nói tự nhiên (Cho người không rành công nghệ)

Sau khi xác nhận đủ 3 file, báo người dùng đã cài xong skill **Mèo Con Studio** (`messenger-love-photo-card`).

**Người dùng không cần nhớ lệnh `/messenger-love-photo-card` hay thuật ngữ kỹ thuật** — chỉ cần nói/nhắn câu đời thường như:
- **`"Tạo hình ảnh"`**
- **`"Tạo hình ảnh từ kịch bản"`**
- **`"Làm ảnh tin nhắn"`** / **`"Ghép ảnh với kịch bản"`**

Nếu người dùng chưa gửi kèm ảnh hoặc kịch bản, Antigravity sẽ hỏi lại nhẹ nhàng, dễ hiểu để họ gửi **1 ảnh + đoạn hội thoại** (kể cả gõ `Em:`/`Anh:` cũng tự chuyển sang `Nữ:`/`Nam:`).

Ví dụ người dùng nói/nhắn bình thường:
```text
Tạo hình ảnh từ kịch bản giúp em, chọn chủ đề Hoa anh đào khung Polaroid nha:

Nữ: Tối nay anh đi nhậu mấy giờ về để em biết đường khóa cổng?
Nam: Dạ báo cáo nóc nhà, 9h30 anh có mặt kèm ly trà sữa full topping ạ 🥺
Nữ: 9h31 là ra ghế sofa ngủ với muỗi nha anh
Nam: 9h15 anh đứng đợi sẵn ở cổng luôn cho chắc kèo ❤️
```

Antigravity sẽ tự mở trang web global `https://le-hai-dang.github.io/messenger-love-photo-card/`, tự đọc giao thức AI trên trang (`meo-con-studio-ai/1.0`), upload ảnh, nhập kịch bản, chỉnh đúng chủ đề/template/sáng tối/cắt ảnh theo ý người dùng, xuất PNG `1080×1920` organic, tự mở ảnh kiểm tra trực quan và trả kết quả hoàn chỉnh bằng lời giải thích dễ hiểu.
