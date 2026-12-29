const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1920;
const DEFAULT_AVATAR_URL = "./assets/avatar-cat.jpg";
const DEFAULT_WALLPAPER_URL = "./assets/love-wallpaper-original.jpg";

const DEFAULT_SETTINGS = {
  scale: 1,
  receiverName: "Anh yêu ❤️",
  receiverStatus: "Đang hoạt động",
  chatTime: "Hôm qua 22:15",
  chatTopPercent: 47,
  backdropStyle: "love-pink",
  photoOffsetY: 16,
  photoZoom: 1,
  photoFadeHeight: 60,
  cardWidth: 888,
  fontSize: 26,
  senderColor: "#f9025a",
  receiverColor: "#fff5f5",
  receiverText: "#080809",
  strokeReduction: 0.22,
  showHeader: true,
  showComposer: true,
  showSeen: true
};

const SAMPLE_SWEET = `Nữ: Anh ngủ chưa? Giải thích ngay cho em cái này!!
Nam: Ủa khoan... em đọc lén điện thoại anh à? 😨
Nữ: Đừng đánh trống lảng. "Bé Mèo" là con nào?? Đêm nay tới công chuyện với em 😤
Nam: Tiệm bánh kem "Bé Mèo" anh đặt bánh + nhẫn kỷ niệm cho em tuần sau đó trời ơi 😭 Lộ hết bất ngờ rồi!!
Nữ: ...Ủa vậy hả 🥺 Thôi coi như em chưa thấy gì nha, yêu anh nhứt ❤️`;

const SAMPLE_SHORT = `Nữ: Tối nay anh đi nhậu mấy giờ về để em biết đường khóa cổng?
Nam: Dạ báo cáo nóc nhà, 9h30 anh có mặt trước cửa kèm ly trà sữa full topping ạ 🥺
Nữ: 9h31 là ra ghế sofa ngủ với muỗi nha anh
Nam: 9h15 anh đứng đợi sẵn ở cổng luôn cho chắc kèo ❤️`;

const graphemeSegmenter = new Intl.Segmenter("vi", { granularity: "grapheme" });

const $ = (id) => document.getElementById(id);

const els = {
  script: $("script"),
  scriptCount: $("script-count"),
  photoUpload: $("photo-upload"),
  photoDropzone: $("photo-dropzone"),
  photoThumb: $("photo-thumb"),
  photoPlaceholder: $("photo-placeholder"),
  photoStatus: $("photo-status"),
  photoClear: $("photo-clear"),
  photoMeta: $("photo-meta"),
  avatarUpload: $("avatar-upload"),
  avatarPreview: $("avatar-preview"),
  avatarDescription: $("avatar-description"),
  avatarDefault: $("avatar-default"),
  generateBtn: $("generate"),
  downloadBtn: $("download-png"),
  resultStage: $("result-stage"),
  resultImage: $("result-image"),
  outputDimensions: $("output-dimensions"),
  outputMeta: $("output-meta"),
  previewSummary: $("preview-summary"),
  notice: $("notice"),
  saveState: $("save-state"),
  resetBtn: $("reset"),
  sampleSweet: $("sample-sweet"),
  sampleShort: $("sample-short")
};

let settings = { ...DEFAULT_SETTINGS };
let assets = {
  wallpaper: null,
  avatar: null,
  photo: null
};
let customAvatarDataUrl = null;
let currentPhotoName = "";
let currentBlobUrl = null;
let renderTimer = null;

function parseScript(raw) {
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  const messages = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = /^[\t ]*(Nam|Nữ|Nu)\s*:\s?/i.exec(line);
    if (match) {
      const token = match[1].toLowerCase();
      const speaker = token === "nam" ? "Nam" : "Nữ";
      messages.push({
        speaker,
        text: line.slice(match[0].length),
        sourceLine: i + 1
      });
    } else if (messages.length > 0) {
      messages[messages.length - 1].text += "\n" + line;
    } else if (line.trim()) {
      throw new Error(`Dòng ${i + 1}: Tin nhắn phải bắt đầu bằng Nữ: hoặc Nam:.`);
    }
  }
  if (!messages.length) {
    throw new Error("Dán ít nhất một tin nhắn bắt đầu bằng Nữ: hoặc Nam:.");
  }
  for (const msg of messages) {
    msg.text = msg.text.replace(/\s+$/g, "");
    if (!msg.text.trim()) {
      throw new Error(`Dòng ${msg.sourceLine}: ${msg.speaker} chưa có nội dung.`);
    }
  }
  return messages;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không đọc được file ảnh. Hãy thử PNG, JPG hoặc WebP."));
    img.src = src;
  });
}

function setFont(ctx, fontSize, weight = 400) {
  ctx.font = `${weight} ${fontSize}px -apple-system, BlinkMacSystemFont, system-ui, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
  ctx.textBaseline = "alphabetic";
}

function wrapText(text, maxWidth, measure) {
  const out = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    const tokens = paragraph.match(/\s+|\S+/gu) ?? [];
    for (const token of tokens) {
      if (/^\s+$/u.test(token)) {
        line += token;
        continue;
      }
      if (measure(line + token) <= maxWidth) {
        line += token;
        continue;
      }
      if (line) {
        out.push(line.trimEnd());
        line = "";
      }
      if (measure(token) <= maxWidth) {
        line = token;
        continue;
      }
      for (const { segment } of graphemeSegmenter.segment(token)) {
        if (line && measure(line + segment) > maxWidth) {
          out.push(line);
          line = "";
        }
        line += segment;
      }
    }
    out.push(line.trimEnd());
  }
  while (out.length > 1 && !out[out.length - 1].trim()) {
    out.pop();
  }
  return out;
}

function applyStrokeReduction(ctx, width, height, strength, step) {
  if (strength <= 0) return;
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const alpha = new Uint8Array(width * height);
  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = data[i * 4 + 3];
  }
  const s = Math.max(1, Math.round(step));
  for (let y = s; y < height - s; y++) {
    for (let x = s; x < width - s; x++) {
      const idx = y * width + x;
      const a = alpha[idx];
      if (!a) continue;
      const minNeighbor = Math.min(
        a,
        alpha[idx - s],
        alpha[idx + s],
        alpha[idx - width * s],
        alpha[idx + width * s]
      );
      data[idx * 4 + 3] = Math.round(a - strength * (a - minNeighbor));
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

function drawRoundedRectPath(ctx, x, y, w, h, radii) {
  const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
  const rTL = Math.min(tl, w / 2, h / 2);
  const rTR = Math.min(tr, w / 2, h / 2);
  const rBR = Math.min(br, w / 2, h / 2);
  const rBL = Math.min(bl, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rTL, y);
  ctx.lineTo(x + w - rTR, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rTR);
  ctx.lineTo(x + w, y + h - rBR);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rBR, y + h);
  ctx.lineTo(x + rBL, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rBL);
  ctx.lineTo(x, y + rTL);
  ctx.quadraticCurveTo(x, y, x + rTL, y);
  ctx.closePath();
}

function drawCoverImage(ctx, img, dx, dy, dw, dh, alignX = 0.5, alignY = 0.5, zoom = 1) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const baseScale = Math.max(dw / iw, dh / ih) * zoom;
  const sw = iw * baseScale;
  const sh = ih * baseScale;
  const x = dx + (dw - sw) * alignX;
  const y = dy + (dh - sh) * alignY;
  ctx.drawImage(img, x, y, sw, sh);
}

function drawCircularImage(ctx, img, cx, cy, diameter) {
  const r = diameter / 2;
  const minSide = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - minSide) / 2;
  const sy = (img.naturalHeight - minSide) / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, sx, sy, minSide, minSide, cx - r, cy - r, diameter, diameter);
  ctx.restore();
}

function samplePhotoEdgeColor(photo) {
  const probe = document.createElement("canvas");
  probe.width = 24;
  probe.height = 24;
  const pctx = probe.getContext("2d");
  pctx.drawImage(photo, 0, 0, 24, 24);
  const pixels = pctx.getImageData(0, 12, 24, 12).data;
  let r = 0, g = 0, b = 0, count = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    r += pixels[i];
    g += pixels[i + 1];
    b += pixels[i + 2];
    count++;
  }
  return {
    r: Math.round(r / count),
    g: Math.round(g / count),
    b: Math.round(b / count)
  };
}

function drawBackdropAndPhoto(ctx, photo, cfg) {
  // 1. Base atmospheric layer across full 9:16
  if (photo) {
    ctx.save();
    ctx.filter = "blur(68px) saturate(1.12)";
    drawCoverImage(ctx, photo, -80, -80, CANVAS_WIDTH + 160, CANVAS_HEIGHT + 160, 0.5, 0.5, 1.08);
    ctx.restore();
  } else {
    const sampleGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    sampleGrad.addColorStop(0, "#e8d7df");
    sampleGrad.addColorStop(0.45, "#e7c1d1");
    sampleGrad.addColorStop(1, "#d99db5");
    ctx.fillStyle = sampleGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  // 2. Soft Messenger Love rose atmospheric veil in lower portion
  const veil = ctx.createLinearGradient(0, CANVAS_HEIGHT * 0.28, 0, CANVAS_HEIGHT);
  if (cfg.backdropStyle === "photo-blur" && photo) {
    const c = samplePhotoEdgeColor(photo);
    const mixR = Math.round(c.r * 0.55 + 232 * 0.45);
    const mixG = Math.round(c.g * 0.55 + 178 * 0.45);
    const mixB = Math.round(c.b * 0.55 + 198 * 0.45);
    veil.addColorStop(0, `rgba(${mixR}, ${mixG}, ${mixB}, 0.0)`);
    veil.addColorStop(0.32, `rgba(${mixR}, ${mixG}, ${mixB}, 0.58)`);
    veil.addColorStop(0.72, `rgba(${mixR}, ${mixG}, ${mixB}, 0.82)`);
    veil.addColorStop(1, `rgba(${Math.max(0, mixR - 18)}, ${Math.max(0, mixG - 22)}, ${Math.max(0, mixB - 16)}, 0.90)`);
  } else if (cfg.backdropStyle === "warm-peach") {
    veil.addColorStop(0, "rgba(248, 212, 214, 0.0)");
    veil.addColorStop(0.32, "rgba(241, 194, 198, 0.62)");
    veil.addColorStop(0.7, "rgba(232, 168, 180, 0.84)");
    veil.addColorStop(1, "rgba(215, 146, 166, 0.92)");
  } else {
    // love-pink (bright soft organic pastel rose matching Messenger Love palette)
    veil.addColorStop(0, "rgba(250, 218, 230, 0.0)");
    veil.addColorStop(0.28, "rgba(244, 196, 215, 0.66)");
    veil.addColorStop(0.65, "rgba(235, 176, 200, 0.85)");
    veil.addColorStop(1, "rgba(222, 154, 184, 0.92)");
  }
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle soft glow in lower-middle behind card for organic depth
  const glow = ctx.createRadialGradient(
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.66,
    60,
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.66,
    720
  );
  glow.addColorStop(0, "rgba(255, 224, 236, 0.34)");
  glow.addColorStop(1, "rgba(255, 224, 236, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // 3. Sharp top photo with smooth feathered bottom edge (zero hard seam, no forced zoom on wide photos)
  if (photo) {
    const targetFadeBottomY = Math.round(CANVAS_HEIGHT * (cfg.photoFadeHeight / 100));
    const naturalHeightAtFullWidth = Math.round((CANVAS_WIDTH * photo.naturalHeight) / photo.naturalWidth);
    const fadeBottomY = Math.max(
      Math.round(CANVAS_HEIGHT * 0.34),
      Math.min(targetFadeBottomY, Math.round(naturalHeightAtFullWidth * cfg.photoZoom))
    );
    const featherBand = Math.min(Math.round(CANVAS_HEIGHT * 0.16), Math.round(fadeBottomY * 0.26));
    const sharpEnd = Math.max(0, fadeBottomY - featherBand);

    const photoLayer = document.createElement("canvas");
    photoLayer.width = CANVAS_WIDTH;
    photoLayer.height = fadeBottomY;
    const pctx = photoLayer.getContext("2d");

    drawCoverImage(
      pctx,
      photo,
      0,
      0,
      CANVAS_WIDTH,
      fadeBottomY,
      0.5,
      cfg.photoOffsetY / 100,
      cfg.photoZoom
    );

    // Smooth cubic-like vertical alpha mask
    pctx.globalCompositeOperation = "destination-in";
    const mask = pctx.createLinearGradient(0, sharpEnd, 0, fadeBottomY);
    mask.addColorStop(0, "rgba(0,0,0,1)");
    mask.addColorStop(0.28, "rgba(0,0,0,0.92)");
    mask.addColorStop(0.58, "rgba(0,0,0,0.56)");
    mask.addColorStop(0.82, "rgba(0,0,0,0.18)");
    mask.addColorStop(1, "rgba(0,0,0,0)");
    pctx.fillStyle = mask;
    pctx.fillRect(0, 0, CANVAS_WIDTH, fadeBottomY);

    ctx.drawImage(photoLayer, 0, 0);
    photoLayer.width = 1;
    photoLayer.height = 1;
  } else {
    // Clean minimal hint in top area when no photo has been uploaded yet
    ctx.save();
    ctx.fillStyle = "rgba(85, 52, 68, 0.42)";
    setFont(ctx, 28, 500);
    ctx.textAlign = "center";
    ctx.fillText("Ảnh cặp đôi của bạn sẽ hiển thị ở đây", CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.24);
    ctx.restore();
  }
}

function measureChatLayout(messages, cfg, density = 1) {
  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");

  const cardWidth = cfg.cardWidth;
  const fontSize = Math.round(cfg.fontSize * density * 10) / 10;
  const lineHeight = Math.round(fontSize * 1.34);
  const padX = Math.round(20 * density);
  const padY = Math.round(12 * density);
  const bubbleRadius = Math.round(24 * density);
  const tightRadius = Math.round(7 * density);
  const sidePad = Math.round(20 * density);
  const avatarSize = Math.round(44 * density);
  const avatarGap = Math.round(12 * density);
  const sameGap = Math.round(5 * density);
  const diffGap = Math.round(14 * density);

  const headerH = cfg.showHeader ? Math.round(92 * density) : 0;
  const composerH = cfg.showComposer ? Math.round(72 * density) : 0;
  const topPad = Math.round(18 * density);
  const bottomPad = Math.round(18 * density);
  const timeH = cfg.chatTime.trim() ? Math.round(34 * density) : 0;

  // Measure at true logical fontSize so wrapping and rendering match 1:1
  setFont(mctx, fontSize, 400);
  const measure = (txt) => mctx.measureText(txt).width;

  const maxSenderW = Math.round((cardWidth - sidePad * 2) * 0.72);
  const maxReceiverW = Math.round((cardWidth - sidePad * 2 - avatarSize - avatarGap) * 0.76);

  let y = headerH + topPad;
  const timeY = timeH ? y + Math.round(18 * density) : null;
  if (timeH) y += timeH;

  const items = [];
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const isSender = msg.speaker === "Nữ"; // Reversed: Nữ = RIGHT sender, Nam = LEFT receiver
    const prevSame = i > 0 && messages[i - 1].speaker === msg.speaker;
    const nextSame = i < messages.length - 1 && messages[i + 1].speaker === msg.speaker;

    if (i > 0) {
      y += prevSame ? sameGap : diffGap;
    }

    const maxBubbleW = isSender ? maxSenderW : maxReceiverW;
    const lines = wrapText(msg.text, maxBubbleW - padX * 2, measure);
    const widestLine = Math.max(...lines.map((l) => measure(l)), fontSize * 0.8);
    const hasWrapped = msg.text.split("\n").some((p) => measure(p) > maxBubbleW - padX * 2);
    const bubbleW = hasWrapped
      ? maxBubbleW
      : Math.min(maxBubbleW, Math.max(bubbleRadius * 2, Math.ceil(widestLine) + padX * 2));
    const bubbleH = lines.length * lineHeight + padY * 2;
    const rowH = Math.max(bubbleH, !isSender && !nextSame ? avatarSize : 0);

    const bubbleX = isSender
      ? cardWidth - sidePad - bubbleW
      : sidePad + avatarSize + avatarGap;
    const bubbleY = y + rowH - bubbleH;

    // Messenger authentic grouped bubble corner radii: [TL, TR, BR, BL]
    let radii;
    if (isSender) {
      radii = [
        bubbleRadius,
        prevSame ? tightRadius : bubbleRadius,
        nextSame ? tightRadius : bubbleRadius,
        bubbleRadius
      ];
    } else {
      radii = [
        prevSame ? tightRadius : bubbleRadius,
        bubbleRadius,
        bubbleRadius,
        nextSame ? tightRadius : bubbleRadius
      ];
    }

    const avatar =
      !isSender && !nextSame
        ? {
            x: sidePad,
            y: y + rowH - avatarSize,
            size: avatarSize
          }
        : null;

    items.push({
      msg,
      isSender,
      lines,
      bubble: { x: bubbleX, y: bubbleY, w: bubbleW, h: bubbleH, radii },
      avatar
    });

    y += rowH;
  }

  const lastIsSender = messages.length > 0 && messages[messages.length - 1].speaker === "Nữ";
  const seenH = cfg.showSeen && lastIsSender ? Math.round(28 * density) : 0;
  const seenY = seenH ? y + Math.round(6 * density) : null;
  y += seenH + bottomPad + composerH;

  return {
    density,
    cardWidth,
    cardHeight: y,
    headerH,
    composerH,
    fontSize,
    lineHeight,
    padX,
    padY,
    sidePad,
    avatarSize,
    timeY,
    seenY,
    items
  };
}

function drawMessengerHeader(ctx, cardX, cardY, layout, cfg, avatarImg) {
  const d = layout.density * 0.9;
  const w = layout.cardWidth;
  const h = layout.headerH;

  // Frosted Messenger Love header strip
  ctx.fillStyle = "rgba(255, 245, 249, 0.88)";
  ctx.fillRect(cardX, cardY, w, h);

  // Subtle hairline bottom divider
  ctx.fillStyle = "rgba(225, 180, 200, 0.42)";
  ctx.fillRect(cardX, cardY + h - 1, w, 1);

  const cy = cardY + h / 2;
  const pink = "#e71460";

  // Back chevron (<)
  ctx.save();
  ctx.strokeStyle = pink;
  ctx.lineWidth = 4.4 * d;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const chevX = cardX + 34 * d;
  ctx.beginPath();
  ctx.moveTo(chevX + 11 * d, cy - 13 * d);
  ctx.lineTo(chevX, cy);
  ctx.lineTo(chevX + 11 * d, cy + 13 * d);
  ctx.stroke();
  ctx.restore();

  // Receiver cat avatar + real Messenger green active dot
  const avSize = 60 * d;
  const avCx = cardX + 94 * d;
  drawCircularImage(ctx, avatarImg, avCx, cy, avSize);

  if (cfg.receiverStatus.trim()) {
    const dotR = 7.5 * d;
    const dotX = avCx + avSize * 0.35;
    const dotY = cy + avSize * 0.35;
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR + 3 * d, 0, Math.PI * 2);
    ctx.fillStyle = "#fff5f9";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = "#31a24c";
    ctx.fill();
  }

  // Receiver name & status
  const textX = avCx + avSize / 2 + 16 * d;
  const hasStatus = Boolean(cfg.receiverStatus.trim());
  ctx.save();
  ctx.fillStyle = "#1c1e21";
  setFont(ctx, 27 * d, 600);
  ctx.fillText(cfg.receiverName || "Anh yêu ❤️", textX, hasStatus ? cy - 4 * d : cy + 9 * d);

  if (hasStatus) {
    ctx.fillStyle = "#65676b";
    setFont(ctx, 19.5 * d, 400);
    ctx.fillText(cfg.receiverStatus, textX, cy + 23 * d);
  }
  ctx.restore();

  // Right icons: Phone call + Video camera (authentic iOS Messenger pink silhouettes)
  ctx.save();
  ctx.fillStyle = pink;

  // Phone handset icon
  const phoneCx = cardX + w - 112 * d;
  ctx.save();
  ctx.translate(phoneCx, cy);
  ctx.scale(d * 1.15, d * 1.15);
  ctx.beginPath();
  ctx.moveTo(-9, -11);
  ctx.quadraticCurveTo(-13, -11, -13, -6);
  ctx.quadraticCurveTo(-12, 11, 6, 13);
  ctx.quadraticCurveTo(11, 13, 11, 9);
  ctx.lineTo(11, 5.5);
  ctx.quadraticCurveTo(11, 3.5, 8.5, 3);
  ctx.lineTo(4.5, 2.2);
  ctx.quadraticCurveTo(2.8, 1.8, 1.8, 3.4);
  ctx.lineTo(0.2, 5.2);
  ctx.quadraticCurveTo(-3.6, 3.2, -5.4, -0.4);
  ctx.lineTo(-3.4, -2);
  ctx.quadraticCurveTo(-2, -3.1, -2.4, -4.8);
  ctx.lineTo(-3.2, -8.6);
  ctx.quadraticCurveTo(-3.7, -11, -5.8, -11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Video camera icon
  const camCx = cardX + w - 48 * d;
  ctx.save();
  ctx.translate(camCx, cy);
  ctx.scale(d * 1.15, d * 1.15);
  drawRoundedRectPath(ctx, -15, -9.5, 20, 19, 4.5);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6.5, -3.5);
  ctx.lineTo(14.5, -8.5);
  ctx.quadraticCurveTo(16, -9.2, 16, -7.2);
  ctx.lineTo(16, 7.2);
  ctx.quadraticCurveTo(16, 9.2, 14.5, 8.5);
  ctx.lineTo(6.5, 3.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawMessengerComposer(ctx, cardX, cardY, layout) {
  const d = layout.density * 0.92;
  const w = layout.cardWidth;
  const h = layout.composerH;
  const y = cardY + layout.cardHeight - h;
  const cy = y + h / 2;
  const pink = "#e71460";

  // Frosted Messenger Love composer bar
  ctx.fillStyle = "rgba(255, 245, 249, 0.90)";
  ctx.fillRect(cardX, y, w, h);

  ctx.fillStyle = "rgba(225, 180, 200, 0.40)";
  ctx.fillRect(cardX, y, w, 1);

  ctx.save();
  // Plus circle icon
  const plusX = cardX + 38 * d;
  ctx.fillStyle = pink;
  ctx.beginPath();
  ctx.arc(plusX, cy, 14.5 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff5f9";
  ctx.lineWidth = 3 * d;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(plusX - 6.5 * d, cy);
  ctx.lineTo(plusX + 6.5 * d, cy);
  ctx.moveTo(plusX, cy - 6.5 * d);
  ctx.lineTo(plusX, cy + 6.5 * d);
  ctx.stroke();

  // Camera icon
  const camX = cardX + 86 * d;
  ctx.fillStyle = pink;
  drawRoundedRectPath(ctx, camX - 14 * d, cy - 9 * d, 28 * d, 20 * d, 5 * d);
  ctx.fill();
  drawRoundedRectPath(ctx, camX - 7 * d, cy - 13 * d, 14 * d, 6 * d, 3 * d);
  ctx.fill();
  ctx.fillStyle = "#fff5f9";
  ctx.beginPath();
  ctx.arc(camX, cy + 1 * d, 5.5 * d, 0, Math.PI * 2);
  ctx.fill();

  // Photo gallery icon
  const galX = cardX + 134 * d;
  ctx.fillStyle = pink;
  drawRoundedRectPath(ctx, galX - 13 * d, cy - 11 * d, 26 * d, 22 * d, 5 * d);
  ctx.fill();
  ctx.fillStyle = "#fff5f9";
  ctx.beginPath();
  ctx.arc(galX - 5 * d, cy - 4 * d, 2.8 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(galX - 9 * d, cy + 7 * d);
  ctx.lineTo(galX - 1 * d, cy - 1 * d);
  ctx.lineTo(galX + 3 * d, cy + 3 * d);
  ctx.lineTo(galX + 6 * d, cy);
  ctx.lineTo(galX + 10 * d, cy + 7 * d);
  ctx.closePath();
  ctx.fill();

  // Input pill ("Nhắn tin")
  const pillX = cardX + 168 * d;
  const pillW = w - 242 * d;
  const pillH = 48 * d;
  drawRoundedRectPath(ctx, pillX, cy - pillH / 2, pillW, pillH, pillH / 2);
  ctx.fillStyle = "rgba(232, 212, 222, 0.45)";
  ctx.fill();

  ctx.fillStyle = "#7a6d74";
  setFont(ctx, 22 * d, 400);
  ctx.fillText("Nhắn tin", pillX + 20 * d, cy + 7.5 * d);

  // Smiley icon inside right side of pill
  const smileX = pillX + pillW - 26 * d;
  ctx.fillStyle = pink;
  ctx.beginPath();
  ctx.arc(smileX, cy, 12.5 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff5f9";
  ctx.beginPath();
  ctx.arc(smileX - 4.2 * d, cy - 2.6 * d, 1.8 * d, 0, Math.PI * 2);
  ctx.arc(smileX + 4.2 * d, cy - 2.6 * d, 1.8 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff5f9";
  ctx.lineWidth = 2 * d;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(smileX, cy + 0.5 * d, 5.2 * d, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Right Heart reaction icon (Love theme signature)
  const heartX = cardX + w - 38 * d;
  ctx.fillStyle = "#f9025a";
  ctx.save();
  ctx.translate(heartX, cy + 1 * d);
  ctx.scale(d * 1.15, d * 1.15);
  ctx.beginPath();
  ctx.moveTo(0, 12.5);
  ctx.bezierCurveTo(-14, 3.5, -16, -6.5, -9, -11.5);
  ctx.bezierCurveTo(-4.5, -14.5, 0, -10.5, 0, -6.8);
  ctx.bezierCurveTo(0, -10.5, 4.5, -14.5, 9, -11.5);
  ctx.bezierCurveTo(16, -6.5, 14, 3.5, 0, 12.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function renderCardToCanvas(messages, cfg) {
  const scale = cfg.scale;
  const outCanvas = document.createElement("canvas");
  outCanvas.width = CANVAS_WIDTH * scale;
  outCanvas.height = CANVAS_HEIGHT * scale;
  const ctx = outCanvas.getContext("2d");
  ctx.scale(scale, scale);

  // 1. Background photo + organic pink fade
  drawBackdropAndPhoto(ctx, assets.photo, cfg);

  // 2. Measure chat layout & auto-fit nicely in lower region
  const bottomSafeMargin = 104;
  const minTopY = Math.round(CANVAS_HEIGHT * 0.35);
  const desiredTopY = Math.round(CANVAS_HEIGHT * (cfg.chatTopPercent / 100));

  let density = 1;
  let layout = measureChatLayout(messages, cfg, density);
  let cardY = desiredTopY;

  if (cardY + layout.cardHeight > CANVAS_HEIGHT - bottomSafeMargin) {
    cardY = Math.max(minTopY, CANVAS_HEIGHT - bottomSafeMargin - layout.cardHeight);
  }
  while (cardY + layout.cardHeight > CANVAS_HEIGHT - bottomSafeMargin && density > 0.74) {
    density = Math.round((density - 0.04) * 100) / 100;
    layout = measureChatLayout(messages, cfg, density);
    cardY = Math.max(minTopY, CANVAS_HEIGHT - bottomSafeMargin - layout.cardHeight);
  }

  const cardX = Math.round((CANVAS_WIDTH - layout.cardWidth) / 2);
  const cardRadius = 34;

  // 3. Soft realistic drop shadow behind card
  ctx.save();
  ctx.shadowColor = "rgba(64, 18, 38, 0.18)";
  ctx.shadowBlur = 52;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 20;
  drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, layout.cardHeight, cardRadius);
  ctx.fillStyle = "#fce7ef";
  ctx.fill();
  ctx.restore();

  // 4. Clipped Messenger Love card contents
  ctx.save();
  drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, layout.cardHeight, cardRadius);
  ctx.clip();

  // Authentic Meta Messenger Love floating hearts wallpaper
  drawCoverImage(ctx, assets.wallpaper, cardX, cardY, layout.cardWidth, layout.cardHeight, 0.5, 0.5, 1);

  // Header
  if (cfg.showHeader) {
    drawMessengerHeader(ctx, cardX, cardY, layout, cfg, assets.avatar);
  }

  // Optional subtle timestamp (organic Messenger style)
  if (layout.timeY !== null) {
    ctx.save();
    ctx.fillStyle = "rgba(104, 88, 97, 0.82)";
    setFont(ctx, 18.5 * layout.density, 500);
    ctx.textAlign = "center";
    ctx.fillText(cfg.chatTime.trim(), cardX + layout.cardWidth / 2, cardY + layout.timeY);
    ctx.restore();
  }

  // Bubbles
  for (const item of layout.items) {
    const bx = cardX + item.bubble.x;
    const by = cardY + item.bubble.y;
    drawRoundedRectPath(ctx, bx, by, item.bubble.w, item.bubble.h, item.bubble.radii);
    ctx.fillStyle = item.isSender ? cfg.senderColor : cfg.receiverColor;
    ctx.fill();

    if (!item.isSender) {
      ctx.strokeStyle = "rgba(218, 174, 192, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (item.avatar) {
      drawCircularImage(
        ctx,
        assets.avatar,
        cardX + item.avatar.x + item.avatar.size / 2,
        cardY + item.avatar.y + item.avatar.size / 2,
        item.avatar.size
      );
    }
  }

  // Crisp 2x supersampled text layer at 1:1 logical coordinates with subtle strokeReduction
  const textCanvas = document.createElement("canvas");
  textCanvas.width = Math.round(layout.cardWidth * scale * 2);
  textCanvas.height = Math.round(layout.cardHeight * scale * 2);
  const tctx = textCanvas.getContext("2d", { willReadFrequently: true });
  tctx.scale(scale * 2, scale * 2);
  setFont(tctx, layout.fontSize, 400);

  const metrics = tctx.measureText("Ágjệ");
  const ascent = metrics.fontBoundingBoxAscent ?? layout.fontSize * 0.8;
  const descent = metrics.fontBoundingBoxDescent ?? layout.fontSize * 0.24;
  const baselineShift = (layout.lineHeight - ascent - descent) / 2 + ascent;

  for (const item of layout.items) {
    tctx.fillStyle = item.isSender ? "#ffffff" : cfg.receiverText;
    item.lines.forEach((line, lineIdx) => {
      const tx = item.bubble.x + layout.padX;
      const ty = item.bubble.y + layout.padY + lineIdx * layout.lineHeight + baselineShift - 0.5;
      tctx.fillText(line, tx, ty);
    });
  }

  if (cfg.strokeReduction > 0) {
    applyStrokeReduction(tctx, textCanvas.width, textCanvas.height, cfg.strokeReduction, scale * 2);
  }

  ctx.drawImage(textCanvas, cardX, cardY, layout.cardWidth, layout.cardHeight);
  textCanvas.width = 1;
  textCanvas.height = 1;

  // Authentic Messenger seen indicator (tiny circular avatar on bottom-right below last Nữ message)
  if (layout.seenY !== null) {
    const miniSize = Math.round(22 * layout.density);
    const miniCx = cardX + layout.cardWidth - layout.sidePad - miniSize / 2;
    const miniCy = cardY + layout.seenY + miniSize / 2;
    drawCircularImage(ctx, assets.avatar, miniCx, miniCy, miniSize);
  }

  // Composer bar
  if (cfg.showComposer) {
    drawMessengerComposer(ctx, cardX, cardY, layout);
  }

  ctx.restore();

  // Crisp delicate outer glass border on card
  ctx.save();
  drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, layout.cardHeight, cardRadius);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.56)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  return {
    canvas: outCanvas,
    layout,
    cardX,
    cardY
  };
}

function showNotice(msg) {
  els.notice.hidden = !msg;
  els.notice.textContent = msg ?? "";
}

function readSettingsFromDOM() {
  const next = { ...settings };
  for (const el of document.querySelectorAll("[data-setting]")) {
    const key = el.dataset.setting;
    if (el.type === "checkbox") {
      next[key] = el.checked;
    } else if (typeof DEFAULT_SETTINGS[key] === "number") {
      const val = Number(el.value);
      next[key] = Number.isFinite(val) ? val : DEFAULT_SETTINGS[key];
    } else {
      next[key] = el.value;
    }
  }
  return next;
}

function syncSettingsToDOM() {
  for (const el of document.querySelectorAll("[data-setting]")) {
    const key = el.dataset.setting;
    if (el.type === "checkbox") {
      el.checked = Boolean(settings[key]);
    } else {
      el.value = String(settings[key]);
    }
  }
  els.avatarPreview.src = customAvatarDataUrl ?? DEFAULT_AVATAR_URL;
  els.avatarDescription.textContent = customAvatarDataUrl
    ? "Ảnh avatar riêng · chỉ lưu trên máy bạn"
    : "Mèo tai thỏ · ảnh mặc định giống web gốc";
}

function updateScriptCount() {
  try {
    const msgs = parseScript(els.script.value);
    els.scriptCount.textContent = `${msgs.length} tin`;
  } catch {
    els.scriptCount.textContent = "Kiểm tra kịch bản";
  }
}

function saveDraft() {
  try {
    const payload = {
      script: els.script.value,
      settings: readSettingsFromDOM()
    };
    localStorage.setItem("messenger-love-photo-card-v1", JSON.stringify(payload));
    els.saveState.textContent = "Đã lưu trên máy";
  } catch {
    els.saveState.textContent = "Chạy cục bộ";
  }
}

function restoreDraft() {
  try {
    const raw = localStorage.getItem("messenger-love-photo-card-v1");
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data?.script) els.script.value = data.script;
    if (data?.settings) {
      const migrated = { ...DEFAULT_SETTINGS, ...data.settings };
      if (migrated.chatTime === "Hôm nay 22:15") {
        migrated.chatTime = DEFAULT_SETTINGS.chatTime;
      }
      settings = migrated;
    }
  } catch {
    // Ignore corrupt local draft
  }
}

async function generate() {
  if (!assets.wallpaper || !assets.avatar) return;
  showNotice(null);
  els.resultStage.dataset.state = "generating";
  els.generateBtn.disabled = true;

  try {
    settings = readSettingsFromDOM();
    const messages = parseScript(els.script.value);
    await document.fonts.ready;

    const { canvas, layout, cardY } = renderCardToCanvas(messages, settings);
    const blob = await new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Không xuất được PNG."))), "image/png")
    );
    canvas.width = 1;
    canvas.height = 1;

    if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
    currentBlobUrl = URL.createObjectURL(blob);

    const w = CANVAS_WIDTH * settings.scale;
    const h = CANVAS_HEIGHT * settings.scale;
    const stamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, "");
    const baseName = currentPhotoName
      ? currentPhotoName.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 32)
      : "love_card";
    const filename = `MessengerLove_${baseName}_${stamp}.png`;

    els.resultImage.src = currentBlobUrl;
    els.downloadBtn.href = currentBlobUrl;
    els.downloadBtn.download = filename;
    els.downloadBtn.classList.remove("disabled");
    els.downloadBtn.setAttribute("aria-disabled", "false");

    const nuCount = messages.filter((m) => m.speaker === "Nữ").length;
    const namCount = messages.filter((m) => m.speaker === "Nam").length;
    els.outputDimensions.textContent = `${w} × ${h}`;
    els.outputMeta.textContent = `PNG · ${w} × ${h} · Khung chat ở ${Math.round((cardY / CANVAS_HEIGHT) * 100)}%`;
    els.previewSummary.textContent = `${nuCount} tin Nữ (phải) · ${namCount} tin Nam (trái) · Độ co chữ ${Math.round(layout.density * 100)}%.`;

    els.resultStage.dataset.state = "ready";
    els.resultStage.dataset.dimensions = `${w}x${h}`;
    els.resultStage.dataset.filename = filename;
    saveDraft();
  } catch (err) {
    els.resultStage.dataset.state = "error";
    showNotice(err instanceof Error ? err.message : "Không dựng được ảnh.");
  } finally {
    els.generateBtn.disabled = false;
  }
}

function scheduleGenerate() {
  updateScriptCount();
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    generate();
  }, 120);
}

async function handlePhotoFile(file) {
  if (!file) return;
  try {
    if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type)) {
      throw new Error("Chỉ hỗ trợ ảnh PNG, JPG, WebP hoặc AVIF.");
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      assets.photo = img;
      currentPhotoName = file.name;
      els.photoThumb.src = url;
      els.photoThumb.hidden = false;
      els.photoPlaceholder.hidden = true;
      els.photoClear.hidden = false;
      els.photoStatus.textContent = "Đã tải ảnh";
      els.photoStatus.dataset.hasPhoto = "true";
      els.photoMeta.textContent = `${file.name} (${img.naturalWidth} × ${img.naturalHeight})`;
      showNotice(null);
      await generate();
    } catch (err) {
      URL.revokeObjectURL(url);
      throw err;
    }
  } catch (err) {
    showNotice(err instanceof Error ? err.message : "Không đọc được ảnh nền.");
  }
}

async function handleAvatarFile(file) {
  if (!file) return;
  try {
    if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type)) {
      throw new Error("Chỉ hỗ trợ ảnh avatar PNG, JPG, WebP hoặc AVIF.");
    }
    const url = URL.createObjectURL(file);
    let img;
    try {
      img = await loadImage(url);
    } finally {
      URL.revokeObjectURL(url);
    }
    const c = document.createElement("canvas");
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const outSide = Math.min(side, 512);
    c.width = outSide;
    c.height = outSide;
    c.getContext("2d").drawImage(
      img,
      (img.naturalWidth - side) / 2,
      (img.naturalHeight - side) / 2,
      side,
      side,
      0,
      0,
      outSide,
      outSide
    );
    customAvatarDataUrl = c.toDataURL("image/png");
    assets.avatar = await loadImage(customAvatarDataUrl);
    syncSettingsToDOM();
    await generate();
  } catch (err) {
    showNotice(err instanceof Error ? err.message : "Không đổi được avatar.");
  }
}

function bindEvents() {
  els.photoUpload.addEventListener("change", (e) => {
    const file = e.currentTarget.files?.[0];
    if (file) handlePhotoFile(file);
    e.currentTarget.value = "";
  });

  els.photoDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.photoDropzone.classList.add("dragging");
  });
  els.photoDropzone.addEventListener("dragleave", () => {
    els.photoDropzone.classList.remove("dragging");
  });
  els.photoDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    els.photoDropzone.classList.remove("dragging");
    const file = e.dataTransfer?.files?.[0];
    if (file) handlePhotoFile(file);
  });

  els.photoClear.addEventListener("click", () => {
    assets.photo = null;
    currentPhotoName = "";
    els.photoThumb.hidden = true;
    els.photoThumb.removeAttribute("src");
    els.photoPlaceholder.hidden = false;
    els.photoClear.hidden = true;
    els.photoStatus.textContent = "Chưa chọn ảnh";
    els.photoStatus.dataset.hasPhoto = "false";
    els.photoMeta.textContent = "Đang dùng nền mẫu dịu";
    generate();
  });

  els.avatarUpload.addEventListener("change", (e) => {
    const file = e.currentTarget.files?.[0];
    if (file) handleAvatarFile(file);
    e.currentTarget.value = "";
  });

  els.avatarDefault.addEventListener("click", async () => {
    customAvatarDataUrl = null;
    assets.avatar = await loadImage(DEFAULT_AVATAR_URL);
    syncSettingsToDOM();
    generate();
  });

  els.script.addEventListener("input", scheduleGenerate);
  els.script.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      generate();
    }
  });

  for (const el of document.querySelectorAll("[data-setting]")) {
    el.addEventListener("input", scheduleGenerate);
    el.addEventListener("change", scheduleGenerate);
  }

  els.generateBtn.addEventListener("click", generate);

  els.sampleSweet.addEventListener("click", () => {
    els.script.value = SAMPLE_SWEET;
    scheduleGenerate();
  });

  els.sampleShort.addEventListener("click", () => {
    els.script.value = SAMPLE_SHORT;
    scheduleGenerate();
  });

  els.resetBtn.addEventListener("click", async () => {
    settings = { ...DEFAULT_SETTINGS };
    customAvatarDataUrl = null;
    assets.avatar = await loadImage(DEFAULT_AVATAR_URL);
    syncSettingsToDOM();
    showNotice(null);
    generate();
  });
}

async function init() {
  els.script.value = SAMPLE_SWEET;
  restoreDraft();
  syncSettingsToDOM();
  updateScriptCount();
  bindEvents();

  try {
    const [wallpaper, avatar] = await Promise.all([
      loadImage(DEFAULT_WALLPAPER_URL),
      loadImage(DEFAULT_AVATAR_URL)
    ]);
    assets.wallpaper = wallpaper;
    assets.avatar = avatar;
    await generate();
  } catch (err) {
    showNotice(err instanceof Error ? err.message : "Không tải được asset gốc.");
  }
}

init();
