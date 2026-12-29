const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1920;
const DEFAULT_AVATAR_URL = "./assets/avatar-cat.jpg";
const DEFAULT_WALLPAPER_URL = "./assets/love-wallpaper-original.jpg";
const STORAGE_KEY = "meo-con-studio-v2";
const LEGACY_STORAGE_KEYS = [
  "meo-con-studio-v1",
  "messenger-love-photo-card-v5",
  "messenger-love-photo-card-v4",
  "messenger-love-photo-card-v3",
  "messenger-love-photo-card-v2",
  "messenger-love-photo-card-v1"
];

const THEMES = {
  // Sweet & Romantic
  love: {
    label: "Tình yêu",
    subtitle: "Tim hồng Meta gốc",
    category: "sweet",
    wallpaperMode: "image",
    motif: "hearts",
    bgStops: ["#ffe6f0", "#ffd1e4"],
    senderColor: "#f9025a",
    senderGradient: null,
    senderText: "#ffffff",
    receiverColor: "#fff5f5",
    receiverText: "#080809",
    accentColor: "#e71460",
    darkChrome: false,
    chromeBg: [255, 245, 249],
    backdropStyle: "love-pink",
    backdropColor: "#e4a4bf"
  },
  sakura: {
    label: "Hoa anh đào",
    subtitle: "Cánh hoa rơi dịu",
    category: "sweet",
    wallpaperMode: "procedural",
    motif: "petals",
    bgStops: ["#fff6f9", "#ffe7f0", "#ffd8e8"],
    bokehColor: "rgba(255, 130, 175, 0.22)",
    senderColor: "#f04e87",
    senderGradient: ["#ff6b9d", "#e83e7c"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#28151d",
    accentColor: "#e83e7c",
    darkChrome: false,
    chromeBg: [255, 247, 250],
    backdropStyle: "custom",
    backdropColor: "#edb8cd"
  },
  berry: {
    label: "Dâu rừng",
    subtitle: "Berry tím hồng",
    category: "sweet",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#fdf3f8", "#f6dff1", "#ebd0f5"],
    bokehColor: "rgba(216, 27, 96, 0.14)",
    senderColor: "#c2185b",
    senderGradient: ["#e91e63", "#8e24aa"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#221024",
    accentColor: "#c2185b",
    darkChrome: false,
    chromeBg: [253, 244, 249],
    backdropStyle: "custom",
    backdropColor: "#d39ec9"
  },
  candy: {
    label: "Kẹo ngọt",
    subtitle: "Pastel kẹo bông",
    category: "sweet",
    wallpaperMode: "procedural",
    motif: "tiedye",
    bgStops: ["#fff0f8", "#eef6ff", "#f3ecff"],
    bokehColor: "rgba(255, 105, 180, 0.18)",
    senderColor: "#ff4d94",
    senderGradient: ["#ff5ea8", "#9b5de5"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#21162a",
    accentColor: "#ec4899",
    darkChrome: false,
    chromeBg: [255, 246, 252],
    backdropStyle: "custom",
    backdropColor: "#deb7dd"
  },
  "milk-tea": {
    label: "Trà sữa",
    subtitle: "Kem caramel ấm",
    category: "sweet",
    wallpaperMode: "procedural",
    motif: "boba",
    bgStops: ["#fdf9f3", "#f6eadb", "#ecdac4"],
    bokehColor: "rgba(176, 107, 66, 0.16)",
    senderColor: "#b06b42",
    senderGradient: ["#c47c50", "#9e5a34"],
    senderText: "#ffffff",
    receiverColor: "#fffdf9",
    receiverText: "#2b1c12",
    accentColor: "#a86138",
    darkChrome: false,
    chromeBg: [253, 249, 243],
    backdropStyle: "custom",
    backdropColor: "#d5b599"
  },

  // Dark & Midnight
  dark: {
    label: "Đêm tối",
    subtitle: "Dark Mode gốc",
    category: "dark",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#0d0e14", "#151221"],
    bokehColor: "rgba(168, 85, 247, 0.14)",
    senderColor: "#7c3aed",
    senderGradient: ["#8b5cf6", "#6d28d9"],
    senderText: "#ffffff",
    receiverColor: "#26262c",
    receiverText: "#f4f4f6",
    accentColor: "#a855f7",
    darkChrome: true,
    chromeBg: [20, 20, 26],
    backdropStyle: "custom",
    backdropColor: "#1b1826"
  },
  astro: {
    label: "Vũ trụ sao",
    subtitle: "Bầu trời đêm lấp lánh",
    category: "dark",
    wallpaperMode: "procedural",
    motif: "stars",
    bgStops: ["#090d1f", "#121536", "#1c1745"],
    bokehColor: "rgba(99, 102, 241, 0.24)",
    senderColor: "#6366f1",
    senderGradient: ["#6366f1", "#a855f7"],
    senderText: "#ffffff",
    receiverColor: "#1e2246",
    receiverText: "#eef2ff",
    accentColor: "#818cf8",
    darkChrome: true,
    chromeBg: [13, 16, 36],
    backdropStyle: "custom",
    backdropColor: "#141733"
  },
  lofi: {
    label: "Lo-Fi Đêm mưa",
    subtitle: "Chill tím hoàng hôn",
    category: "dark",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#181226", "#271a38", "#321f3d"],
    bokehColor: "rgba(232, 108, 168, 0.20)",
    senderColor: "#b85de0",
    senderGradient: ["#9d65f5", "#e86ca8"],
    senderText: "#ffffff",
    receiverColor: "#2f2442",
    receiverText: "#f8f1ff",
    accentColor: "#e879b9",
    darkChrome: true,
    chromeBg: [26, 20, 40],
    backdropStyle: "custom",
    backdropColor: "#291c38"
  },
  "cyber-lavender": {
    label: "Tím khói",
    subtitle: "Cyber Lavender tối",
    category: "dark",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#121019", "#1d192b"],
    bokehColor: "rgba(177, 156, 217, 0.16)",
    senderColor: "#9a7fd4",
    senderGradient: ["#b19cd9", "#876ac9"],
    senderText: "#161124",
    receiverColor: "#2a2640",
    receiverText: "#f3f0ff",
    accentColor: "#b19cd9",
    darkChrome: true,
    chromeBg: [24, 21, 36],
    backdropStyle: "custom",
    backdropColor: "#1c1829"
  },
  "midnight-ocean": {
    label: "Biển đêm",
    subtitle: "Vapor Blue dịu mắt",
    category: "dark",
    wallpaperMode: "procedural",
    motif: "stars",
    bgStops: ["#0b131e", "#122133"],
    bokehColor: "rgba(56, 189, 248, 0.18)",
    senderColor: "#0ea5e9",
    senderGradient: ["#0284c7", "#38bdf8"],
    senderText: "#ffffff",
    receiverColor: "#1c2c3f",
    receiverText: "#f0f9ff",
    accentColor: "#38bdf8",
    darkChrome: true,
    chromeBg: [15, 24, 38],
    backdropStyle: "custom",
    backdropColor: "#132234"
  },

  // Nature & Chill
  cottagecore: {
    label: "Đồng quê",
    subtitle: "Cottagecore xanh dịu",
    category: "nature",
    wallpaperMode: "procedural",
    motif: "leaves",
    bgStops: ["#f7f5eb", "#eceee0", "#e2e7d6"],
    bokehColor: "rgba(85, 122, 70, 0.14)",
    senderColor: "#557a46",
    senderGradient: ["#678f56", "#4a6d3d"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#232b1e",
    accentColor: "#557a46",
    darkChrome: false,
    chromeBg: [247, 245, 236],
    backdropStyle: "custom",
    backdropColor: "#bcc6ad"
  },
  matcha: {
    label: "Matcha",
    subtitle: "Trà xanh Hàn Quốc",
    category: "nature",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#f7fbf8", "#e8f5ec", "#dcf0e3"],
    bokehColor: "rgba(47, 143, 91, 0.13)",
    senderColor: "#2f8f5b",
    senderGradient: null,
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#13261b",
    accentColor: "#247a4c",
    darkChrome: false,
    chromeBg: [246, 252, 248],
    backdropStyle: "custom",
    backdropColor: "#a7ccb5"
  },
  sunset: {
    label: "Hoàng hôn",
    subtitle: "Cam đào nắng chiều",
    category: "nature",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#fff8f3", "#ffebd9", "#ffe0cc"],
    bokehColor: "rgba(255, 112, 67, 0.15)",
    senderColor: "#ff5e3a",
    senderGradient: ["#ff5e3a", "#ff8c42"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#24140d",
    accentColor: "#f24e29",
    darkChrome: false,
    chromeBg: [255, 248, 243],
    backdropStyle: "warm-peach",
    backdropColor: "#e8a898"
  },
  ocean: {
    label: "Biển xanh",
    subtitle: "Xanh trời trong trẻo",
    category: "nature",
    wallpaperMode: "procedural",
    motif: "bokeh",
    bgStops: ["#f4faff", "#e1f3ff", "#d0ecff"],
    bokehColor: "rgba(14, 165, 233, 0.15)",
    senderColor: "#0ea5e9",
    senderGradient: ["#0284c7", "#0ea5e9"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#0c2233",
    accentColor: "#0284c7",
    darkChrome: false,
    chromeBg: [244, 250, 255],
    backdropStyle: "custom",
    backdropColor: "#9dcbe8"
  },
  autumn: {
    label: "Mùa thu",
    subtitle: "Lá phong hổ phách",
    category: "nature",
    wallpaperMode: "procedural",
    motif: "leaves",
    bgStops: ["#fef8f0", "#f8e9d6", "#f2dbc0"],
    bokehColor: "rgba(200, 90, 50, 0.15)",
    senderColor: "#c85a32",
    senderGradient: ["#d96b38", "#b84a27"],
    senderText: "#ffffff",
    receiverColor: "#fffdf9",
    receiverText: "#2b1910",
    accentColor: "#c85a32",
    darkChrome: false,
    chromeBg: [254, 248, 240],
    backdropStyle: "custom",
    backdropColor: "#dfb895"
  },

  // Classic & Trendy Style
  classic: {
    label: "Xanh gốc",
    subtitle: "Messenger cổ điển",
    category: "style",
    wallpaperMode: "procedural",
    motif: "clean",
    bgStops: ["#ffffff", "#f7f9fc"],
    bokehColor: null,
    senderColor: "#0084ff",
    senderGradient: null,
    senderText: "#ffffff",
    receiverColor: "#f0f2f5",
    receiverText: "#050505",
    accentColor: "#0084ff",
    darkChrome: false,
    chromeBg: [255, 255, 255],
    backdropStyle: "custom",
    backdropColor: "#a6c4e3"
  },
  tiedye: {
    label: "Sắc màu",
    subtitle: "Tie-Dye cầu vồng",
    category: "style",
    wallpaperMode: "procedural",
    motif: "tiedye",
    bgStops: ["#fff1f7", "#edf6ff", "#f0fff4"],
    bokehColor: "rgba(59, 130, 246, 0.18)",
    senderColor: "#7c3aed",
    senderGradient: ["#3b82f6", "#ec4899"],
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#1c1926",
    accentColor: "#6366f1",
    darkChrome: false,
    chromeBg: [252, 249, 255],
    backdropStyle: "custom",
    backdropColor: "#c6b8e8"
  },
  monochrome: {
    label: "Tối giản",
    subtitle: "Đen trắng tạp chí",
    category: "style",
    wallpaperMode: "procedural",
    motif: "clean",
    bgStops: ["#fafafa", "#f2f2f4"],
    bokehColor: null,
    senderColor: "#18181b",
    senderGradient: null,
    senderText: "#ffffff",
    receiverColor: "#ffffff",
    receiverText: "#18181b",
    accentColor: "#27272a",
    darkChrome: false,
    chromeBg: [250, 250, 251],
    backdropStyle: "custom",
    backdropColor: "#bdbdc4"
  }
};

const TEMPLATES = {
  "fade-card": {
    label: "Thẻ tan mờ",
    iconClass: "tpl-fade",
    description: "Ảnh rõ phía trên tan mờ mượt sang nền màu, khung chat nổi canh giữa.",
    defaults: {
      chatTopPercent: 42,
      cardWidth: 1004,
      cardRadius: 34,
      wallpaperOpacity: 100,
      cardShadow: 100,
      photoFadeHeight: 58,
      photoFadeSoftness: 220,
      backdropTintOpacity: 85,
      showHeader: true,
      showComposer: true
    }
  },
  "full-glass": {
    label: "Kính mờ Full",
    iconClass: "tpl-glass",
    description: "Ảnh tràn toàn bộ khung 9:16, khung chat bán trong suốt đặt phía dưới.",
    defaults: {
      chatTopPercent: 44,
      cardWidth: 988,
      cardRadius: 36,
      wallpaperOpacity: 78,
      cardShadow: 85,
      photoFadeHeight: 95,
      photoFadeSoftness: 180,
      backdropTintOpacity: 30,
      showHeader: true,
      showComposer: true
    }
  },
  polaroid: {
    label: "Polaroid",
    iconClass: "tpl-polaroid",
    description: "Ảnh đặt trong khung Polaroid nghiêng kèm chú thích kỷ niệm, chat ở dưới.",
    defaults: {
      chatTopPercent: 47,
      cardWidth: 988,
      cardRadius: 32,
      wallpaperOpacity: 96,
      cardShadow: 95,
      photoFadeHeight: 58,
      photoFadeSoftness: 220,
      backdropTintOpacity: 72,
      showHeader: true,
      showComposer: true
    }
  },
  "split-sheet": {
    label: "Tờ đáy iOS",
    iconClass: "tpl-sheet",
    description: "Khung chat tràn viền đáy kiểu sheet iOS bo góc trên, tối đa bề ngang đọc chữ.",
    defaults: {
      chatTopPercent: 42,
      cardWidth: 1080,
      cardRadius: 42,
      wallpaperOpacity: 100,
      cardShadow: 90,
      photoFadeHeight: 56,
      photoFadeSoftness: 180,
      backdropTintOpacity: 60,
      showHeader: true,
      showComposer: true
    }
  },
  "minimal-bubbles": {
    label: "Thả nổi",
    iconClass: "tpl-bubbles",
    description: "Bỏ khung hộp & thanh công cụ, chỉ thả nổi bong bóng chat trực tiếp trên ảnh.",
    defaults: {
      chatTopPercent: 46,
      cardWidth: 1004,
      cardRadius: 0,
      wallpaperOpacity: 0,
      cardShadow: 0,
      photoFadeHeight: 62,
      photoFadeSoftness: 320,
      backdropTintOpacity: 75,
      showHeader: false,
      showComposer: false
    }
  }
};

const DEFAULT_SETTINGS = {
  theme: "love",
  template: "fade-card",
  polaroidCaption: "Kỷ niệm của tụi mình ♡",
  scale: 1,
  receiverName: "Anh yêu ❤️",
  receiverStatus: "Đang hoạt động",
  composerPlaceholder: "Nhắn tin",
  chatTime: "Hôm qua 22:15",
  chatTopPercent: 42,
  chatScale: 1,
  backdropStyle: "love-pink",
  backdropColor: "#e4a4bf",
  backdropBlur: 68,
  backdropTintOpacity: 85,
  backdropGlow: 34,
  photoX: 0,
  photoY: 0,
  photoZoom: 1,
  photoBrightness: 100,
  photoContrast: 100,
  photoSaturation: 100,
  photoFadeHeight: 58,
  photoFadeSoftness: 220,
  edgeFadeWidth: 100,
  cardWidth: 1004,
  cardRadius: 34,
  cardShadow: 100,
  wallpaperOpacity: 100,
  chromeOpacity: 88,
  cardBorderOpacity: 56,
  sidePad: 20,
  headerScale: 1,
  fontSize: 38,
  fontWeight: 400,
  lineHeightRatio: 1.28,
  messageGap: 15,
  bubblePadScale: 1,
  bubbleRadius: 31,
  bubbleMaxWidthPercent: 78,
  avatarSize: 56,
  stickerSize: 200,
  senderColor: "#f9025a",
  senderText: "#ffffff",
  receiverColor: "#fff5f5",
  receiverText: "#080809",
  accentColor: "#e71460",
  darkChrome: false,
  strokeReduction: 0.1,
  showHeader: true,
  showActiveDot: true,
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

const EMOTION_TAXONOMY = {
  love: {
    label: "Yêu thương",
    description: "Thể hiện tình cảm, ngọt ngào, nhớ nhung, thổ lộ yêu thương",
    emojis: ["❤️", "❤", "💕", "💖", "💗", "💓", "💘", "💝", "🥰", "😍", "♥️", "♡", "🫶"],
    phrases: [
      "yêu anh", "yêu em", "thương anh", "thương em", "nhớ anh", "nhớ em",
      "yêu nhứt", "yêu nhất", "cục vàng", "cưng quá", "cưng xỉu", "mê anh",
      "mê em", "bé yêu", "anh yêu", "em yêu", "trái tim", "ngọt ngào"
    ],
    words: ["yêu", "thương", "nhớ", "nhứt", "cưng", "mê", "tim", "vợ", "chồng", "ngoan"]
  },
  kiss_flirt: {
    label: "Hôn / Thả thính",
    description: "Hôn gió, thả thính, trêu ngọt, nháy mắt quyến rũ",
    emojis: ["😘", "😗", "😙", "😚", "💋", "😏", "😉"],
    phrases: ["hôn gió", "thơm má", "chụt", "thả thính", "lại đây hôn", "hun cái", "dính lấy"],
    words: ["hôn", "hun", "thơm", "môi", "thính", "nháy"]
  },
  hug_comfort: {
    label: "Ôm ấp / An ủi",
    description: "Ôm nhau, chui chăn, vỗ về, làm hòa ấm áp",
    emojis: ["🤗", "🫂", "🫶", "☺️", "😊"],
    phrases: [
      "ôm cái", "ôm nhau", "ôm anh", "ôm em", "chui chăn", "đừng buồn",
      "thương nha", "làm hòa", "coi như chưa thấy", "qua đây", "ngủ chung"
    ],
    words: ["ôm", "chăn", "gối", "ấm", "vỗ", "an ủi", "hòa", "dỗ"]
  },
  plead_apology: {
    label: "Nũng nịu / Xin lỗi",
    description: "Nũng nịu, xin lỗi, mắt long lanh, cầu hòa, nghe lời nóc nhà",
    emojis: ["🥺", "🥹", "🙏", "👉", "👈", "😳"],
    phrases: [
      "xin lỗi", "đừng giận", "tha cho", "thôi nha", "năn nỉ", "báo cáo",
      "nóc nhà", "chắc kèo", "đứng đợi sẵn", "coi như em chưa thấy",
      "thôi coi như", "dạ em", "dạ anh", "làm nũng", "cho em nha", "đi mà"
    ],
    words: ["dạ", "ạ", "xin", "tha", "năn nỉ", "nũng", "van", "thôi", "nha", "nhé"]
  },
  angry_jealous: {
    label: "Dỗi / Hỏi tội",
    description: "Dỗi, ghen nhẹ, hỏi tội, phồng má, quạu, dọa phạt sofa",
    emojis: ["😤", "😡", "😠", "🤬", "💢"],
    phrases: [
      "tới công chuyện", "giải thích ngay", "đừng đánh trống lảng", "là con nào",
      "con nào", "khóa cổng", "ghế sofa", "ngủ với muỗi", "ngủ ngoài",
      "đừng có mơ", "nói chuyện rõ", "hỏi tội", "giận rồi", "dỗi rồi", "ghét anh"
    ],
    words: ["giận", "dỗi", "quạu", "bực", "ghét", "phạt", "sofa", "cút", "im", "cấm"]
  },
  sus_glare: {
    label: "Nghi ngờ / Lườm",
    description: "Nghi ngờ, lườm nhẹ, tra hỏi, đọc lén, hóng chuyện",
    emojis: ["👀", "🤨", "🙄", "🧐", "😒"],
    phrases: [
      "đọc lén", "đánh trống lảng", "giải thích", "thật không", "tin được không",
      "khai thật", "lén lút", "có gì giấu", "hóng hớt", "nhìn gì", "khoan đã"
    ],
    words: ["lén", "nghi", "lườm", "khai", "giấu", "khoan", "hóng", "tò mò"]
  },
  shock_confused: {
    label: "Sốc / Ủa gì vậy",
    description: "Bất ngờ, hoảng nhẹ, đổ mồ hôi, lộ bí mật, ủa vậy hả",
    emojis: ["😨", "😱", "😰", "🤯", "😵", "😮", "😲", "😓"],
    phrases: [
      "ủa khoan", "ủa vậy hả", "ủa gì vậy", "trời ơi", "lộ hết", "hết hồn",
      "bất ngờ", "chết rồi", "toang rồi", "sao vậy", "cái gì đây", "đổ mồ hôi"
    ],
    words: ["ủa", "lộ", "sốc", "hoảng", "toang", "trời", "hả", "khoan", "run"]
  },
  cry_drama: {
    label: "Khóc / Tủi thân",
    description: "Khóc hu hu, tủi thân, buồn xỉu, làm quá hài hước",
    emojis: ["😭", "😢", "😿", "💔", "😞", "😔"],
    phrases: [
      "khóc luôn", "tủi thân", "lộ hết bất ngờ", "buồn xỉu", "tan nát",
      "đau lòng", "thương thân", "hu hu", "trời ơi", "mất công"
    ],
    words: ["khóc", "buồn", "tủi", "đau", "tan", "khổ", "huhu"]
  },
  laugh_tease: {
    label: "Cười / Trêu vui",
    description: "Cười xỉu, trêu ghẹo, cà khịa đáng yêu, vui vẻ",
    emojis: ["😂", "🤣", "😆", "😄", "😁", "🤭", "😜", "😝"],
    phrases: ["cười xỉu", "mắc cười", "lêu lêu", "trêu anh", "trêu em", "đùa thôi", "ghẹo"],
    words: ["haha", "hihi", "hehe", "kkk", "cười", "hài", "xỉu", "trêu", "đùa"]
  },
  gift_celebrate: {
    label: "Quà / Kỷ niệm",
    description: "Tặng hoa, bánh kem, nhẫn, quà bất ngờ, dịp kỷ niệm",
    emojis: ["🌹", "💐", "🎂", "💍", "🎁", "✨", "🎉", "🌸"],
    phrases: [
      "bánh kem", "đặt bánh", "nhẫn kỷ niệm", "kỷ niệm", "tặng hoa",
      "bất ngờ", "sinh nhật", "tặng quà", "tiệm bánh"
    ],
    words: ["bánh", "nhẫn", "hoa", "quà", "kỷ niệm", "tặng", "lấp lánh"]
  },
  food_drink: {
    label: "Trà sữa / Đồ ăn",
    description: "Trà sữa, matcha, ăn bánh, đi nhậu, rủ đi ăn uống",
    emojis: ["🧋", "🍵", "☕", "🍪", "🍰", "🍩", "🍺"],
    phrases: ["trà sữa", "full topping", "đi nhậu", "đi ăn", "uống trà", "tiệm bánh", "cà phê"],
    words: ["trà", "sữa", "topping", "matcha", "bánh", "nhậu", "ăn", "uống", "đói"]
  },
  sleepy_greeting: {
    label: "Ngủ / Chào hỏi",
    description: "Hỏi ngủ chưa, đi ngủ, thức khuya, mệt, chào hoặc tạm biệt",
    emojis: ["😴", "🥱", "🌙", "💤", "👋"],
    phrases: ["ngủ chưa", "ngủ ngon", "đi ngủ", "hết pin", "mấy giờ về", "về tới", "bai bai", "chào nha"],
    words: ["ngủ", "khuya", "mệt", "chào", "bai", "tối", "đêm", "về"]
  }
};

const IMAGE_STICKER_PACKS = {
  blob: [
    { id: "blob_heart_hug", label: "Ôm tim", emotions: ["love", "hug_comfort"], keywords: ["ôm tim", "yêu", "thương", "cưng"], useWhen: "Khi bày tỏ yêu thương ấm áp hoặc muốn ôm người yêu" },
    { id: "blob_love", label: "Yêu lắm", emotions: ["love", "plead_apology"], keywords: ["yêu lắm", "yêu nhứt", "yêu nhất", "ngọt"], useWhen: "Khi khen yêu nhất, làm hòa ngọt ngào sau hiểu lầm" },
    { id: "blob_heart_eyes", label: "Mắt tim", emotions: ["love", "gift_celebrate"], keywords: ["mê", "đẹp", "nhẫn", "quà", "bất ngờ"], useWhen: "Khi mê mẩn, thích thú trước quà tặng hoặc lời khen" },
    { id: "blob_kissy", label: "Hôn gió", emotions: ["kiss_flirt", "love"], keywords: ["hôn", "hun", "thơm", "chụt"], useWhen: "Khi thả thính, gửi nụ hôn hoặc chúc ngọt ngào" },
    { id: "blob_blush_plead", label: "Nũng nịu", emotions: ["plead_apology", "love"], keywords: ["nũng", "xin lỗi", "coi như", "thôi nha", "ủa vậy hả"], useWhen: "Khi vừa hết giận, ngại ngùng nũng nịu hoặc xin tha lỗi" },
    { id: "blob_plead_stare", label: "Long lanh", emotions: ["plead_apology", "hug_comfort"], keywords: ["năn nỉ", "đi mà", "dạ", "báo cáo", "chắc kèo"], useWhen: "Khi nhìn long lanh xin phép, năn nỉ hoặc nhận lỗi ngoan" },
    { id: "blob_uwu", label: "UwU", emotions: ["love", "plead_apology"], keywords: ["ngoan", "dễ thương", "uwu", "hiền"], useWhen: "Khi làm mặt ngoan hiền, đáng yêu hết mức" },
    { id: "blob_snuggle", label: "Chui chăn", emotions: ["hug_comfort", "sleepy_greeting"], keywords: ["chăn", "ngủ", "lạnh", "mệt", "ôm"], useWhen: "Khi rủ đi ngủ, chúc ngủ ngon hoặc làm nũng chui chăn" },
    { id: "blob_flower", label: "Tặng hoa", emotions: ["gift_celebrate", "plead_apology", "love"], keywords: ["hoa", "quà", "kỷ niệm", "xin lỗi", "tặng"], useWhen: "Khi tặng hoa làm lành, chúc mừng hoặc tạo bất ngờ" },
    { id: "blob_huggies", label: "Ôm nhau", emotions: ["hug_comfort", "love"], keywords: ["ôm nhau", "ôm", "nhớ", "thương"], useWhen: "Khi muốn ôm thật chặt, làm hòa sau cãi vã" },
    { id: "blob_pout", label: "Phồng má", emotions: ["angry_jealous", "plead_apology"], keywords: ["dỗi", "phồng má", "giận", "hứ", "ghét"], useWhen: "Khi dỗi nhẹ dễ thương, giận yêu muốn được dỗ" },
    { id: "blob_glare", label: "Lườm gắt", emotions: ["angry_jealous", "sus_glare"], keywords: ["tới công chuyện", "giải thích", "con nào", "khóa cổng", "sofa"], useWhen: "Khi đang hỏi tội gắt, ghen nhẹ hoặc dọa phạt" },
    { id: "blob_sip_glare", label: "Uống lườm", emotions: ["sus_glare", "food_drink", "angry_jealous"], keywords: ["trà sữa", "uống", "đánh trống lảng", "lườm"], useWhen: "Khi vừa uống nước vừa lườm kiểu chờ nghe giải thích" },
    { id: "blob_kinda_sus", label: "Nghi ngờ", emotions: ["sus_glare", "shock_confused"], keywords: ["nghi", "đọc lén", "thật không", "khai", "khoan"], useWhen: "Khi nghi ngờ đối phương đang giấu điều gì đó" },
    { id: "blob_cry", label: "Khóc hu hu", emotions: ["cry_drama", "plead_apology"], keywords: ["khóc", "lộ hết", "trời ơi", "hu hu"], useWhen: "Khi khóc hài hước, mất bất ngờ hoặc than thở" },
    { id: "blob_sad_sob", label: "Tủi thân", emotions: ["cry_drama", "angry_jealous"], keywords: ["tủi thân", "buồn", "ngủ sofa", "không thương"], useWhen: "Khi tủi thân, giả vờ buồn để được dỗ dành" },
    { id: "blob_heart_broken", label: "Tan nát", emotions: ["cry_drama", "angry_jealous"], keywords: ["tan nát", "đau lòng", "con nào", "quên"], useWhen: "Khi tỏ vẻ đau lòng kịch tính theo kiểu hài hước" },
    { id: "blob_melt_heart", label: "Tan chảy", emotions: ["love", "kiss_flirt"], keywords: ["tan chảy", "ngọt", "nhớ", "yêu"], useWhen: "Khi nghe câu nói quá ngọt làm tan chảy trái tim" },
    { id: "blob_nervous", label: "Đổ mồ hôi", emotions: ["shock_confused", "plead_apology"], keywords: ["đọc lén", "khoan", "toang", "đổ mồ hôi", "hết hồn", "nhậu"], useWhen: "Khi bị bắt quả tang, hoảng nhẹ đổ mồ hôi giải thích" },
    { id: "blob_wait_what", label: "Ủa gì vậy", emotions: ["shock_confused", "sus_glare"], keywords: ["ủa", "gì vậy", "sao vậy", "hả", "khoan"], useWhen: "Khi ngơ ngác không hiểu chuyện gì vừa xảy ra" },
    { id: "blob_laugh", label: "Cười xỉu", emotions: ["laugh_tease"], keywords: ["haha", "cười", "hài", "xỉu", "đùa"], useWhen: "Khi phá lên cười hoặc thấy câu trả lời quá hài" },
    { id: "blob_blep_wink", label: "Nháy mắt", emotions: ["laugh_tease", "kiss_flirt"], keywords: ["trêu", "ghẹo", "lêu lêu", "chắc kèo", "nháy mắt"], useWhen: "Khi trêu đùa lém lỉnh, thả thính tinh nghịch" },
    { id: "blob_peek", label: "Lén nhìn", emotions: ["sus_glare", "plead_apology"], keywords: ["đọc lén", "lén", "rình", "ngó", "ngủ chưa"], useWhen: "Khi lén ngó xem đối phương đang làm gì hoặc đã ngủ chưa" },
    { id: "blob_popcorn", label: "Hóng hớt", emotions: ["sus_glare", "laugh_tease"], keywords: ["hóng", "giải thích", "kể đi", "xem"], useWhen: "Khi ngồi ăn bắp rang chờ đối phương trình bày" }
  ],
  cuppy: [
    { id: "cuppy_love", label: "Yêu quá", emotions: ["love"], keywords: ["yêu", "thương", "tim"], useWhen: "Ly cà phê thả tim khi nói lời yêu ngọt ngào" },
    { id: "cuppy_smile", label: "Cười tươi", emotions: ["laugh_tease", "love", "sleepy_greeting"], keywords: ["vui", "cười", "ngoan", "ok"], useWhen: "Khi đồng ý vui vẻ, mỉm cười thân thiện" },
    { id: "cuppy_lol", label: "Haha", emotions: ["laugh_tease"], keywords: ["haha", "hihi", "cười"], useWhen: "Khi cười nhẹ trước câu nói dễ thương" },
    { id: "cuppy_rofl", label: "Cười lăn", emotions: ["laugh_tease"], keywords: ["cười xỉu", "kkk", "hài", "bó tay"], useWhen: "Khi cười lăn lộn vì tình huống quá tấu hài" },
    { id: "cuppy_sad", label: "Buồn xỉu", emotions: ["cry_drama"], keywords: ["buồn", "tủi", "chán"], useWhen: "Khi xịu mặt buồn bã, thiếu hơi người yêu" },
    { id: "cuppy_cry", label: "Khóc lụt", emotions: ["cry_drama", "shock_confused"], keywords: ["khóc", "lộ hết", "trời ơi", "bất ngờ"], useWhen: "Khi khóc trào nước mắt hài hước kiểu vỡ kế hoạch" },
    { id: "cuppy_upset", label: "Hờn dỗi", emotions: ["angry_jealous", "cry_drama"], keywords: ["dỗi", "hờn", "giận"], useWhen: "Khi hờn dỗi nhẹ nhàng muốn được quan tâm" },
    { id: "cuppy_angry", label: "Quạu rồi", emotions: ["angry_jealous"], keywords: ["quạu", "tới công chuyện", "khóa cổng", "sofa", "giận"], useWhen: "Khi bốc hỏa gắt, nghiêm túc dằn mặt" },
    { id: "cuppy_hmm", label: "Khó hiểu", emotions: ["sus_glare", "shock_confused"], keywords: ["ủa", "khoan", "nghi", "lạ"], useWhen: "Khi suy tư nghi hoặc chưa tin lời giải thích" },
    { id: "cuppy_curious", label: "Tò mò", emotions: ["sus_glare", "shock_confused"], keywords: ["cái này", "con nào", "tò mò", "gì vậy"], useWhen: "Khi tò mò dò hỏi chi tiết câu chuyện" },
    { id: "cuppy_love_mug", label: "Đôi ly", emotions: ["love", "hug_comfort", "gift_celebrate"], keywords: ["đôi", "cặp", "kỷ niệm", "yêu anh", "yêu em"], useWhen: "Hai ly đôi tình cảm cho cặp đôi làm hòa hoặc kỷ niệm" },
    { id: "cuppy_cookie", label: "Ăn bánh", emotions: ["food_drink", "gift_celebrate"], keywords: ["bánh", "tiệm bánh", "bánh kem", "ăn"], useWhen: "Khi nhắc tới bánh kem, tiệm bánh hoặc đồ ăn vặt" },
    { id: "cuppy_greentea", label: "Matcha", emotions: ["food_drink"], keywords: ["trà", "matcha", "uống", "cà phê"], useWhen: "Khi nhắc tới đồ uống, trà xanh, đi hẹn hò quán nước" },
    { id: "cuppy_phone", label: "Nhắn tin", emotions: ["sus_glare", "sleepy_greeting", "shock_confused"], keywords: ["điện thoại", "đọc lén", "nhắn tin", "gọi", "ngủ chưa"], useWhen: "Khi nhắc tới điện thoại, đọc lén tin nhắn hoặc thức khuya nhắn tin" },
    { id: "cuppy_hi", label: "Chào nè", emotions: ["sleepy_greeting", "laugh_tease"], keywords: ["chào", "alo", "có mặt", "về tới"], useWhen: "Khi mở đầu câu chuyện, báo đã về tới nơi" },
    { id: "cuppy_bye", label: "Bai bai", emotions: ["sleepy_greeting"], keywords: ["bai", "đi ngủ", "tạm biệt", "về"], useWhen: "Khi chào tạm biệt hoặc chúc ngủ ngon" },
    { id: "cuppy_tired", label: "Hết pin", emotions: ["sleepy_greeting", "cry_drama"], keywords: ["mệt", "ngủ", "khuya", "hết pin", "sofa"], useWhen: "Khi than mệt, buồn ngủ hoặc hết năng lượng" },
    { id: "cuppy_shine", label: "Lấp lánh", emotions: ["gift_celebrate", "love"], keywords: ["nhẫn", "kỷ niệm", "bất ngờ", "đẹp", "lấp lánh"], useWhen: "Khi khoe quà, nhẫn kỷ niệm hoặc điều bất ngờ lung linh" }
  ],
  f3d: [
    { id: "f3d_cat_heart", label: "Mèo tim", emotions: ["love"], keywords: ["mèo", "yêu", "mê", "cưng"], useWhen: "Mèo 3D mắt tim cực ngọt khi khen yêu nhất" },
    { id: "f3d_cat_joy", label: "Mèo cười", emotions: ["laugh_tease"], keywords: ["mèo", "cười", "haha", "vui"], useWhen: "Mèo 3D cười ra nước mắt khi câu chuyện hài hước" },
    { id: "f3d_cat_cry", label: "Mèo khóc", emotions: ["cry_drama", "plead_apology"], keywords: ["mèo", "khóc", "tủi", "lộ hết"], useWhen: "Mèo 3D rơi lệ tủi thân đáng thương" },
    { id: "f3d_cat_kiss", label: "Mèo hôn", emotions: ["kiss_flirt", "love"], keywords: ["mèo", "hôn", "thơm", "yêu"], useWhen: "Mèo 3D chu môi hôn gió thả thính" },
    { id: "f3d_cat_pout", label: "Mèo quạu", emotions: ["angry_jealous"], keywords: ["mèo", "dỗi", "giận", "quạu", "tới công chuyện"], useWhen: "Mèo 3D dỗi gắt khi đang ghen hoặc hỏi tội" },
    { id: "f3d_cat_weary", label: "Mèo sốc", emotions: ["shock_confused", "cry_drama"], keywords: ["mèo", "sốc", "hết hồn", "trời ơi", "đọc lén"], useWhen: "Mèo 3D ôm mặt sốc nặng kiểu toang rồi" },
    { id: "f3d_pleading", label: "Cún con", emotions: ["plead_apology", "hug_comfort"], keywords: ["xin lỗi", "nũng", "báo cáo", "nóc nhà", "tha"], useWhen: "Ánh mắt long lanh cầu xin tha lỗi hoặc nũng nịu" },
    { id: "f3d_hearts", label: "Ôm tim", emotions: ["love", "hug_comfort"], keywords: ["yêu", "thương", "ấm áp"], useWhen: "Mặt cười 3D đầy tim khi ngập tràn hạnh phúc" },
    { id: "f3d_kiss", label: "Hôn gió", emotions: ["kiss_flirt", "love"], keywords: ["hôn", "hun", "ngọt", "chúc ngủ ngon"], useWhen: "Thả hôn gió 3D cực tình cảm" },
    { id: "f3d_cry", label: "Khóc to", emotions: ["cry_drama"], keywords: ["khóc", "trời ơi", "lộ hết", "oà"], useWhen: "Khóc òa 3D hài hước khi bị bóc mẽ hoặc mất bất ngờ" },
    { id: "f3d_steam", label: "Xì khói", emotions: ["angry_jealous"], keywords: ["tới công chuyện", "quạu", "giận", "khóa cổng"], useWhen: "Xì khói mũi 3D khi cực kỳ tức giận hoặc dọa phạt" },
    { id: "f3d_melt", label: "Tan chảy", emotions: ["shock_confused", "love", "plead_apology"], keywords: ["tan chảy", "ngại", "xấu hổ", "ủa vậy hả"], useWhen: "Khi ngượng chín mặt, quê nhẹ hoặc tan chảy vì câu nói ngọt" },
    { id: "f3d_heart_hands", label: "Bắn tim", emotions: ["love", "hug_comfort"], keywords: ["bắn tim", "cảm ơn", "yêu anh", "yêu em"], useWhen: "Hai tay ghép trái tim cảm ơn hoặc thể hiện tình yêu" },
    { id: "f3d_sparkle_heart", label: "Tim sáng", emotions: ["love", "gift_celebrate"], keywords: ["kỷ niệm", "lấp lánh", "yêu", "đặc biệt"], useWhen: "Trái tim lấp lánh cho khoảnh khắc lãng mạn" },
    { id: "f3d_boba", label: "Trà sữa", emotions: ["food_drink", "plead_apology"], keywords: ["trà sữa", "topping", "chuộc lỗi", "mua cho"], useWhen: "Khi nhắc tới trà sữa full topping để hối lộ làm hòa" },
    { id: "f3d_rose", label: "Hoa hồng", emotions: ["gift_celebrate", "love", "kiss_flirt"], keywords: ["hoa", "kỷ niệm", "tặng", "lãng mạn"], useWhen: "Tặng hoa hồng 3D cho dịp kỷ niệm hoặc dỗ người yêu" }
  ]
};

const ALL_IMAGE_STICKERS = new Map(
  Object.entries(IMAGE_STICKER_PACKS)
    .flatMap(([pack, items]) =>
      items.map((item) => [
        item.id,
        { ...item, pack, url: `./assets/stickers/${item.id}.webp?v=2` }
      ])
    )
);

const INLINE_EMOJI_CATALOG = [
  { emoji: "❤️", label: "Tim đỏ", emotions: ["love"], keywords: ["yêu", "thương", "nhớ", "nhứt"], useWhen: "Chèn tim đỏ ngọt ngào cuối câu yêu thương" },
  { emoji: "🥰", label: "Yêu quá", emotions: ["love", "hug_comfort"], keywords: ["yêu anh", "yêu em", "cưng", "ngọt", "thương"], useWhen: "Biểu cảm ngập tràn hạnh phúc, yêu thương" },
  { emoji: "🥺", label: "Long lanh", emotions: ["plead_apology", "love"], keywords: ["xin lỗi", "nũng", "ủa vậy hả", "thôi nha", "báo cáo", "nóc nhà"], useWhen: "Mắt long lanh nũng nịu, xin tha lỗi hoặc làm hòa" },
  { emoji: "🥹", label: "Cảm động", emotions: ["plead_apology", "hug_comfort", "gift_celebrate"], keywords: ["cảm động", "thương", "kỷ niệm", "bất ngờ", "coi như"], useWhen: "Rưng rưng cảm động trước sự quan tâm của người yêu" },
  { emoji: "😘", label: "Hôn gió", emotions: ["kiss_flirt", "love"], keywords: ["hôn", "hun", "thơm", "ngủ ngon", "yêu"], useWhen: "Gửi nụ hôn gió thả thính hoặc kết thúc ngọt ngào" },
  { emoji: "😍", label: "Mắt tim", emotions: ["love", "gift_celebrate"], keywords: ["mê", "nhẫn", "quà", "đẹp", "bánh kem"], useWhen: "Mê mẩn, thích thú trước quà tặng hoặc lời khen" },
  { emoji: "🫶", label: "Bắn tim", emotions: ["love", "hug_comfort"], keywords: ["yêu anh", "yêu em", "cảm ơn", "chắc kèo", "hòa"], useWhen: "Thả tim hai tay ấm áp, làm hòa đáng yêu" },
  { emoji: "💕", label: "Tim đôi", emotions: ["love"], keywords: ["yêu", "đôi", "kỷ niệm", "cặp"], useWhen: "Hai trái tim lãng mạn cho cặp đôi" },
  { emoji: "💖", label: "Tim sáng", emotions: ["love", "gift_celebrate"], keywords: ["lấp lánh", "kỷ niệm", "nhẫn", "yêu"], useWhen: "Trái tim lấp lánh dịp đặc biệt" },
  { emoji: "🤗", label: "Ôm cái", emotions: ["hug_comfort", "love"], keywords: ["ôm", "an ủi", "đừng buồn", "về"], useWhen: "Ôm vỗ về, làm lành ấm áp" },
  { emoji: "😳", label: "Ngại quá", emotions: ["plead_apology", "shock_confused"], keywords: ["ngại", "ủa vậy hả", "lỡ", "coi như"], useWhen: "Đỏ mặt ngại ngùng khi lỡ hiểu lầm hoặc được khen" },
  { emoji: "🤭", label: "Che miệng", emotions: ["laugh_tease", "kiss_flirt"], keywords: ["lộ", "bí mật", "trêu", "hihi"], useWhen: "Cười khúc khích tinh nghịch hoặc lỡ nói hớ" },
  { emoji: "💋", label: "Nụ hôn", emotions: ["kiss_flirt"], keywords: ["hôn", "thơm", "chụt"], useWhen: "Dấu hôn thả thính ngọt lịm" },
  { emoji: "🌹", label: "Hoa hồng", emotions: ["gift_celebrate", "love"], keywords: ["hoa", "kỷ niệm", "tặng", "lãng mạn"], useWhen: "Tặng hoa dỗ dành hoặc dịp kỷ niệm" },
  { emoji: "💘", label: "Trúng tim", emotions: ["love", "kiss_flirt"], keywords: ["mê", "thính", "yêu"], useWhen: "Trúng tiếng sét ái tình" },
  { emoji: "💓", label: "Đập tim", emotions: ["love", "shock_confused"], keywords: ["hồi hộp", "run", "nhớ"], useWhen: "Tim đập thình thịch vì hồi hộp hoặc rung động" },
  { emoji: "😂", label: "Cười xỉu", emotions: ["laugh_tease"], keywords: ["haha", "cười", "hài", "xỉu"], useWhen: "Cười ra nước mắt trước câu nói tấu hài" },
  { emoji: "🤣", label: "Cười lăn", emotions: ["laugh_tease"], keywords: ["kkk", "cười lăn", "bó tay", "hài"], useWhen: "Cười lăn lộn cực mạnh" },
  { emoji: "😭", label: "Khóc hu hu", emotions: ["cry_drama"], keywords: ["khóc", "trời ơi", "lộ hết", "bất ngờ", "hu hu"], useWhen: "Khóc oà hài hước khi bị lộ bí mật hoặc mất bất ngờ" },
  { emoji: "😢", label: "Tủi thân", emotions: ["cry_drama", "plead_apology"], keywords: ["buồn", "tủi", "sofa", "không thương"], useWhen: "Rơi lệ tủi thân nhẹ để được dỗ" },
  { emoji: "💔", label: "Tan nát", emotions: ["cry_drama", "angry_jealous"], keywords: ["tan nát", "con nào", "quên"], useWhen: "Trái tim tan vỡ kịch tính kiểu hài" },
  { emoji: "😤", label: "Phồng má", emotions: ["angry_jealous"], keywords: ["tới công chuyện", "dỗi", "giận", "khóa cổng", "sofa", "con nào"], useWhen: "Phồng má xì khói khi hỏi tội hoặc ghen nhẹ" },
  { emoji: "😡", label: "Quạu rồi", emotions: ["angry_jealous"], keywords: ["giải thích ngay", "quạu", "cấm", "tới công chuyện"], useWhen: "Mặt đỏ quạu gắt dằn mặt" },
  { emoji: "🙄", label: "Liếc mắt", emotions: ["sus_glare", "angry_jealous"], keywords: ["đánh trống lảng", "lườm", "tin được không", "giả bộ"], useWhen: "Liếc mắt không tin lời biện minh" },
  { emoji: "🤨", label: "Nghi ngờ", emotions: ["sus_glare"], keywords: ["nghi", "con nào", "khai", "thật không", "khoan"], useWhen: "Nhướn mày tra hỏi nghi ngờ" },
  { emoji: "👀", label: "Lén nhìn", emotions: ["sus_glare", "shock_confused"], keywords: ["đọc lén", "lén", "điện thoại", "hóng", "ngủ chưa"], useWhen: "Liếc ngang bắt quả tang hoặc hóng giải thích" },
  { emoji: "😏", label: "Cười đểu", emotions: ["laugh_tease", "kiss_flirt"], keywords: ["chắc kèo", "ghẹo", "trêu", "biết ngay"], useWhen: "Cười nhếch mép tự tin hoặc cà khịa nhẹ" },
  { emoji: "😨", label: "Hoảng nhẹ", emotions: ["shock_confused"], keywords: ["đọc lén", "ủa khoan", "hoảng", "điện thoại"], useWhen: "Tái mặt hoảng hốt khi bị bắt quả tang" },
  { emoji: "😱", label: "Hết hồn", emotions: ["shock_confused", "cry_drama"], keywords: ["trời ơi", "lộ hết", "hết hồn", "toang"], useWhen: "Ôm mặt sốc nặng kiểu toang rồi" },
  { emoji: "😰", label: "Đổ mồ hôi", emotions: ["shock_confused", "plead_apology"], keywords: ["đổ mồ hôi", "nhậu", "về trễ", "sofa", "khoan"], useWhen: "Toát mồ hôi hột lo bị phạt" },
  { emoji: "🫠", label: "Tan chảy", emotions: ["shock_confused", "love", "plead_apology"], keywords: ["tan chảy", "quê", "ủa vậy hả", "ngại"], useWhen: "Chảy nước vì quê nhẹ hoặc câu nói quá ngọt" },
  { emoji: "🙏", label: "Xin lỗi", emotions: ["plead_apology"], keywords: ["xin lỗi", "tha", "dạ", "báo cáo", "nóc nhà"], useWhen: "Chắp tay xin tha tội cực ngoan" },
  { emoji: "🎂", label: "Bánh kem", emotions: ["gift_celebrate", "food_drink"], keywords: ["bánh kem", "tiệm bánh", "đặt bánh", "sinh nhật"], useWhen: "Nhắc tới bánh kem, tiệm bánh hoặc sinh nhật" },
  { emoji: "💍", label: "Nhẫn", emotions: ["gift_celebrate", "love"], keywords: ["nhẫn", "kỷ niệm", "cầu hôn"], useWhen: "Nhắc tới nhẫn kỷ niệm hoặc quà tặng đôi" },
  { emoji: "🧋", label: "Trà sữa", emotions: ["food_drink", "plead_apology"], keywords: ["trà sữa", "topping", "mua cho", "chuộc lỗi"], useWhen: "Nhắc tới trà sữa full topping để hối lộ làm hòa" },
  { emoji: "✨", label: "Lấp lánh", emotions: ["gift_celebrate", "love"], keywords: ["bất ngờ", "kỷ niệm", "lấp lánh", "xinh"], useWhen: "Thêm nét lung linh, bất ngờ ngọt ngào" },
  { emoji: "😴", label: "Buồn ngủ", emotions: ["sleepy_greeting"], keywords: ["ngủ chưa", "đi ngủ", "khuya", "mệt"], useWhen: "Hỏi ngủ chưa hoặc chúc ngủ ngon" },
  { emoji: "🌙", label: "Ngủ ngon", emotions: ["sleepy_greeting", "love"], keywords: ["ngủ ngon", "tối", "đêm", "khuya"], useWhen: "Chúc ngủ ngon dịu dàng buổi tối" },
  { emoji: "🐱", label: "Mèo con", emotions: ["love", "plead_apology"], keywords: ["mèo", "bé mèo", "cưng"], useWhen: "Nhắc tới Bé Mèo hoặc làm nũng như mèo" },
  { emoji: "🐾", label: "Chân mèo", emotions: ["love"], keywords: ["mèo", "bé mèo", "dễ thương"], useWhen: "Dấu chân mèo dễ thương" }
];

const INLINE_EMOJIS = INLINE_EMOJI_CATALOG.map((item) => item.emoji);

const stickerImageCache = new Map();

const graphemeSegmenter = new Intl.Segmenter("vi", { granularity: "grapheme" });

const $ = (id) => document.getElementById(id);

const els = {
  script: $("script"),
  scriptCount: $("script-count"),
  stickerTabs: $("sticker-tabs"),
  stickerGrid: $("sticker-grid"),
  stickerSpeakerSelect: $("sticker-speaker-select"),
  stickerSuggestions: $("sticker-suggestions"),
  stickerSuggestTitle: $("sticker-suggest-title"),
  stickerSuggestMode: $("sticker-suggest-mode"),
  stickerSuggestMoods: $("sticker-suggest-moods"),
  stickerSuggestQuote: $("sticker-suggest-quote"),
  stickerSuggestList: $("sticker-suggest-list"),
  aiStickerSuggestionsJson: $("ai-sticker-suggestions"),
  aiAxStatus: $("ai-ax-status"),
  openTemplateModal: $("open-template-modal"),
  openThemeModal: $("open-theme-modal"),
  currentTemplateThumb: $("current-template-thumb"),
  currentTemplateName: $("current-template-name"),
  currentThemeSwatch: $("current-theme-swatch"),
  currentThemeName: $("current-theme-name"),
  themeModal: $("theme-modal"),
  closeThemeModal: $("close-theme-modal"),
  themeCategories: $("theme-categories"),
  themeModalGrid: $("theme-modal-grid"),
  templateModal: $("template-modal"),
  closeTemplateModal: $("close-template-modal"),
  templateModalGrid: $("template-modal-grid"),
  openCropModal: $("open-crop-modal"),
  cropModal: $("crop-modal"),
  closeCropModal: $("close-crop-modal"),
  cropRatios: $("crop-ratios"),
  cropCanvas: $("crop-canvas"),
  cropDimensions: $("crop-dimensions"),
  resetCrop: $("reset-crop"),
  cancelCrop: $("cancel-crop"),
  applyCrop: $("apply-crop"),
  polaroidCaptionRow: $("polaroid-caption-row"),
  photoUpload: $("photo-upload"),
  photoDropzone: $("photo-dropzone"),
  photoThumb: $("photo-thumb"),
  photoPlaceholder: $("photo-placeholder"),
  photoStatus: $("photo-status"),
  photoClear: $("photo-clear"),
  photoRecenter: $("photo-recenter"),
  photoMeta: $("photo-meta"),
  avatarUpload: $("avatar-upload"),
  avatarPreview: $("avatar-preview"),
  avatarDescription: $("avatar-description"),
  avatarDefault: $("avatar-default"),
  wallpaperUpload: $("wallpaper-upload"),
  wallpaperPreview: $("wallpaper-preview"),
  wallpaperDescription: $("wallpaper-description"),
  wallpaperDefault: $("wallpaper-default"),
  generateBtn: $("generate"),
  downloadBtn: $("download-png"),
  resultStage: $("result-stage"),
  phoneFrame: $("phone-frame"),
  liveCanvas: $("live-canvas"),
  resultImage: $("result-image"),
  chatOutline: $("chat-outline"),
  dragBadge: $("drag-badge"),
  photoZoomOut: $("photo-zoom-out"),
  photoZoomIn: $("photo-zoom-in"),
  photoZoomLabel: $("photo-zoom-label"),
  chatZoomOut: $("chat-zoom-out"),
  chatZoomIn: $("chat-zoom-in"),
  chatZoomLabel: $("chat-zoom-label"),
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
  loveWallpaper: null,
  customWallpaper: null,
  avatar: null,
  originalPhoto: null,
  photo: null
};
let customAvatarDataUrl = null;
let customWallpaperDataUrl = null;
let activeThemeCategory = "all";
let activeStickerTab = "blob";
let activeSuggestionMode = "small";
let lastFocusedTextTarget = null;
let currentPhotoName = "";
let currentPhotoObjectUrl = null;
let currentCroppedBlobUrl = null;
let currentBlobUrl = null;
let renderTimer = null;
let exportTimer = null;
let lastCardRect = { x: 38, y: 806, w: 1004, h: 980 };
let dragState = null;

// Interactive original-photo cropper state (in original photo pixel coordinates)
let cropRect = null;
let cropRatioMode = "free";
let cropDrag = null;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function hexToRgb(hex) {
  const clean = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!clean) return { r: 228, g: 164, b: 191 };
  return {
    r: parseInt(clean[1], 16),
    g: parseInt(clean[2], 16),
    b: parseInt(clean[3], 16)
  };
}

function parseScript(raw, { strict = false } = {}) {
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
      if (strict) {
        throw new Error(`Dòng ${i + 1}: Tin nhắn phải bắt đầu bằng Nữ: hoặc Nam:.`);
      }
      // In live-typing mode, allow unprefixed first line temporarily as Nữ so text appears immediately while typing
      messages.push({
        speaker: "Nữ",
        text: line,
        sourceLine: i + 1
      });
    }
  }

  const cleaned = [];
  for (const msg of messages) {
    msg.text = msg.text.replace(/\s+$/g, "");
    if (!msg.text.trim()) {
      if (strict) {
        throw new Error(`Dòng ${msg.sourceLine}: ${msg.speaker} chưa có nội dung.`);
      }
      // Skip incomplete speaker line (e.g. user just typed "Nam: ") while typing live
      continue;
    }
    cleaned.push(msg);
  }

  if (!cleaned.length) {
    if (strict) {
      throw new Error("Dán ít nhất một tin nhắn bắt đầu bằng Nữ: hoặc Nam:.");
    }
    return [];
  }
  return cleaned;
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

function drawFourPointStar(ctx, cx, cy, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawThemeWallpaper(ctx, cardX, cardY, w, h, cfg) {
  const opacity = clamp(cfg.wallpaperOpacity / 100, 0, 1);
  if (opacity <= 0) return;

  ctx.save();
  ctx.globalAlpha = opacity;

  if (assets.customWallpaper) {
    drawCoverImage(ctx, assets.customWallpaper, cardX, cardY, w, h, 0.5, 0.5, 1);
    ctx.restore();
    return;
  }

  const theme = THEMES[cfg.theme] ?? THEMES.love;
  if (theme.wallpaperMode === "image" && assets.loveWallpaper) {
    drawCoverImage(ctx, assets.loveWallpaper, cardX, cardY, w, h, 0.5, 0.5, 1);
    ctx.restore();
    return;
  }

  // Base gradient
  const grad = ctx.createLinearGradient(cardX, cardY, cardX + w * 0.25, cardY + h);
  const stops = theme.bgStops ?? ["#ffffff", "#f5f7fb"];
  stops.forEach((col, idx) => {
    grad.addColorStop(stops.length === 1 ? 0 : idx / (stops.length - 1), col);
  });
  ctx.fillStyle = grad;
  ctx.fillRect(cardX, cardY, w, h);

  // Motif-specific organic vector background patterns
  if (theme.motif === "tiedye") {
    const blobs = [
      [0.16, 0.22, 0.42, "rgba(255, 145, 195, 0.26)"],
      [0.82, 0.26, 0.44, "rgba(120, 195, 255, 0.25)"],
      [0.24, 0.78, 0.45, "rgba(160, 235, 200, 0.24)"],
      [0.80, 0.76, 0.42, "rgba(195, 155, 255, 0.26)"]
    ];
    for (const [bx, by, br, col] of blobs) {
      const cx = cardX + w * bx;
      const cy = cardY + h * by;
      const r = w * br;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, col);
      rg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme.bokehColor) {
    const orbs = [
      [0.18, 0.22, 0.26],
      [0.82, 0.30, 0.30],
      [0.32, 0.68, 0.34],
      [0.78, 0.78, 0.24],
      [0.54, 0.46, 0.22]
    ];
    for (const [ox, oy, orad] of orbs) {
      const cx = cardX + w * ox;
      const cy = cardY + h * oy;
      const r = w * orad;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, theme.bokehColor);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (theme.motif === "stars") {
    const stars = [
      [0.12, 0.19, 14, 0.45],
      [0.86, 0.24, 18, 0.55],
      [0.22, 0.48, 10, 0.35],
      [0.76, 0.56, 15, 0.48],
      [0.15, 0.79, 16, 0.42],
      [0.88, 0.82, 11, 0.38],
      [0.48, 0.31, 9, 0.32],
      [0.62, 0.72, 12, 0.36]
    ];
    for (const [sx, sy, sr, sa] of stars) {
      ctx.fillStyle = `rgba(225, 232, 255, ${sa})`;
      drawFourPointStar(ctx, cardX + w * sx, cardY + h * sy, sr, sr * 0.28);
    }
    const dots = [
      [0.08, 0.32], [0.34, 0.22], [0.68, 0.18], [0.92, 0.42],
      [0.42, 0.62], [0.11, 0.66], [0.71, 0.86], [0.29, 0.84]
    ];
    ctx.fillStyle = "rgba(215, 226, 255, 0.35)";
    for (const [dx, dy] of dots) {
      ctx.beginPath();
      ctx.arc(cardX + w * dx, cardY + h * dy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme.motif === "petals" || theme.motif === "leaves") {
    const items = [
      [0.14, 0.24, 24, -0.5],
      [0.84, 0.22, 28, 0.7],
      [0.24, 0.58, 22, 0.4],
      [0.80, 0.66, 26, -0.6],
      [0.16, 0.82, 20, 0.9],
      [0.68, 0.38, 18, -0.3]
    ];
    ctx.fillStyle =
      theme.motif === "petals"
        ? "rgba(255, 145, 185, 0.26)"
        : cfg.theme === "autumn"
          ? "rgba(215, 115, 65, 0.18)"
          : "rgba(95, 138, 80, 0.16)";
    for (const [px, py, size, rot] of items) {
      ctx.save();
      ctx.translate(cardX + w * px, cardY + h * py);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (theme.motif === "boba") {
    const pearls = [
      [0.14, 0.76, 18], [0.22, 0.82, 14], [0.84, 0.78, 19],
      [0.76, 0.84, 15], [0.88, 0.32, 14], [0.12, 0.28, 16]
    ];
    ctx.fillStyle = "rgba(155, 92, 54, 0.12)";
    for (const [bx, by, br] of pearls) {
      ctx.beginPath();
      ctx.arc(cardX + w * bx, cardY + h * by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function buildPhotoFilter(cfg, blurPx = 0, extraSaturate = 1) {
  const parts = [];
  if (blurPx > 0) parts.push(`blur(${blurPx}px)`);
  const brightness = clamp(cfg.photoBrightness ?? 100, 40, 160);
  const contrast = clamp(cfg.photoContrast ?? 100, 50, 160);
  const sat = clamp((cfg.photoSaturation ?? 100) * extraSaturate, 0, 220);
  if (brightness !== 100) parts.push(`brightness(${brightness}%)`);
  if (contrast !== 100) parts.push(`contrast(${contrast}%)`);
  if (Math.round(sat) !== 100) parts.push(`saturate(${Math.round(sat)}%)`);
  return parts.length ? parts.join(" ") : "none";
}

function drawBackdropAndPhoto(ctx, photo, cfg) {
  const isFullGlass = cfg.template === "full-glass";
  const isPolaroid = cfg.template === "polaroid";

  // 1. Base atmospheric layer
  if (photo) {
    ctx.save();
    const blurPx = clamp(isFullGlass ? 0 : cfg.backdropBlur, 0, 120);
    const filterStr = buildPhotoFilter(cfg, blurPx, isFullGlass ? 1 : 1.12);
    if (filterStr !== "none") ctx.filter = filterStr;
    const pad = Math.round(blurPx * 1.3 + 20);
    if (isFullGlass) {
      const baseScale = Math.max(CANVAS_WIDTH / photo.naturalWidth, CANVAS_HEIGHT / photo.naturalHeight) * cfg.photoZoom;
      const drawW = photo.naturalWidth * baseScale;
      const drawH = photo.naturalHeight * baseScale;
      const drawX = (CANVAS_WIDTH - drawW) / 2 + cfg.photoX;
      const drawY = (CANVAS_HEIGHT - drawH) * 0.25 + cfg.photoY;
      ctx.drawImage(photo, drawX, drawY, drawW, drawH);
    } else {
      drawCoverImage(ctx, photo, -pad, -pad, CANVAS_WIDTH + pad * 2, CANVAS_HEIGHT + pad * 2, 0.5, 0.5, 1.06);
    }
    ctx.restore();
  } else {
    const rgb = hexToRgb(cfg.backdropColor || "#e4a4bf");
    const sampleGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    sampleGrad.addColorStop(0, `rgb(${Math.min(255, rgb.r + 22)}, ${Math.min(255, rgb.g + 22)}, ${Math.min(255, rgb.b + 22)})`);
    sampleGrad.addColorStop(1, `rgb(${Math.max(0, rgb.r - 16)}, ${Math.max(0, rgb.g - 16)}, ${Math.max(0, rgb.b - 16)})`);
    ctx.fillStyle = sampleGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  // 2. Atmospheric tint veil
  const tintFactor = clamp(cfg.backdropTintOpacity / 100, 0, 1);
  if (tintFactor > 0) {
    const veilStart = isPolaroid ? 0 : clamp((cfg.photoFadeHeight - 28) / 100, 0.05, 0.65);
    const veil = ctx.createLinearGradient(0, CANVAS_HEIGHT * veilStart, 0, CANVAS_HEIGHT);
    if (cfg.backdropStyle === "photo-blur" && photo) {
      const c = samplePhotoEdgeColor(photo);
      const mixR = Math.round(c.r * 0.55 + 232 * 0.45);
      const mixG = Math.round(c.g * 0.55 + 178 * 0.45);
      const mixB = Math.round(c.b * 0.55 + 198 * 0.45);
      veil.addColorStop(0, `rgba(${mixR}, ${mixG}, ${mixB}, ${isPolaroid ? (0.42 * tintFactor).toFixed(3) : "0.0"})`);
      veil.addColorStop(0.42, `rgba(${mixR}, ${mixG}, ${mixB}, ${(0.75 * tintFactor).toFixed(3)})`);
      veil.addColorStop(1, `rgba(${Math.max(0, mixR - 18)}, ${Math.max(0, mixG - 22)}, ${Math.max(0, mixB - 16)}, ${(0.98 * tintFactor).toFixed(3)})`);
    } else if (cfg.backdropStyle === "warm-peach") {
      veil.addColorStop(0, `rgba(248, 212, 214, ${isPolaroid ? (0.45 * tintFactor).toFixed(3) : "0.0"})`);
      veil.addColorStop(0.36, `rgba(241, 194, 198, ${(0.74 * tintFactor).toFixed(3)})`);
      veil.addColorStop(1, `rgba(215, 146, 166, ${(0.98 * tintFactor).toFixed(3)})`);
    } else if (cfg.backdropStyle === "custom") {
      const rgb = hexToRgb(cfg.backdropColor);
      veil.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isPolaroid ? (0.48 * tintFactor).toFixed(3) : "0.0"})`);
      veil.addColorStop(0.35, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.78 * tintFactor).toFixed(3)})`);
      veil.addColorStop(1, `rgba(${Math.max(0, rgb.r - 18)}, ${Math.max(0, rgb.g - 18)}, ${Math.max(0, rgb.b - 18)}, ${(0.98 * tintFactor).toFixed(3)})`);
    } else {
      veil.addColorStop(0, `rgba(250, 218, 230, ${isPolaroid ? (0.48 * tintFactor).toFixed(3) : "0.0"})`);
      veil.addColorStop(0.3, `rgba(244, 196, 215, ${(0.78 * tintFactor).toFixed(3)})`);
      veil.addColorStop(0.66, `rgba(235, 176, 200, ${(0.96 * tintFactor).toFixed(3)})`);
      veil.addColorStop(1, `rgba(222, 154, 184, ${(1.0 * tintFactor).toFixed(3)})`);
    }
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  // Soft radial glow
  const glowAlpha = clamp(cfg.backdropGlow / 100, 0, 1);
  if (glowAlpha > 0 && !cfg.darkChrome) {
    const glow = ctx.createRadialGradient(
      CANVAS_WIDTH * 0.5,
      CANVAS_HEIGHT * 0.64,
      60,
      CANVAS_WIDTH * 0.5,
      CANVAS_HEIGHT * 0.64,
      740
    );
    glow.addColorStop(0, `rgba(255, 235, 244, ${glowAlpha.toFixed(3)})`);
    glow.addColorStop(1, "rgba(255, 235, 244, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  // 3. Template-specific top photo
  if (isFullGlass) {
    if (!photo) {
      ctx.save();
      ctx.fillStyle = cfg.darkChrome ? "rgba(255,255,255,0.45)" : "rgba(85, 52, 68, 0.42)";
      setFont(ctx, 28, 500);
      ctx.textAlign = "center";
      ctx.fillText("Ảnh full màn hình 9:16 sẽ hiển thị ở đây", CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.24);
      ctx.restore();
    }
    return;
  }

  if (isPolaroid) {
    const frameW = 790;
    const padSide = 30;
    const padTop = 30;
    const padBottom = 104;
    const innerW = frameW - padSide * 2;
    const innerH = 560;
    const frameH = padTop + innerH + padBottom;
    const cx = CANVAS_WIDTH / 2;
    const cy = 92 + frameH / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((-2.2 * Math.PI) / 180);

    ctx.save();
    ctx.shadowColor = "rgba(35, 16, 28, 0.24)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 18;
    drawRoundedRectPath(ctx, -frameW / 2, -frameH / 2, frameW, frameH, 12);
    ctx.fillStyle = "#fffdfd";
    ctx.fill();
    ctx.restore();

    const ix = -innerW / 2;
    const iy = -frameH / 2 + padTop;
    ctx.save();
    drawRoundedRectPath(ctx, ix, iy, innerW, innerH, 6);
    ctx.clip();
    if (photo) {
      const photoFilter = buildPhotoFilter(cfg, 0, 1);
      if (photoFilter !== "none") ctx.filter = photoFilter;
      const baseScale = Math.max(innerW / photo.naturalWidth, innerH / photo.naturalHeight) * cfg.photoZoom;
      const dw = photo.naturalWidth * baseScale;
      const dh = photo.naturalHeight * baseScale;
      const dx = ix + (innerW - dw) / 2 + cfg.photoX * 0.7;
      const dy = iy + (innerH - dh) * 0.22 + cfg.photoY * 0.7;
      ctx.drawImage(photo, dx, dy, dw, dh);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "#eadbe3";
      ctx.fillRect(ix, iy, innerW, innerH);
      ctx.fillStyle = "#8f7584";
      setFont(ctx, 26, 500);
      ctx.textAlign = "center";
      ctx.fillText("Ảnh Polaroid của bạn", 0, iy + innerH / 2 + 8);
    }
    ctx.restore();

    if (cfg.polaroidCaption && cfg.polaroidCaption.trim()) {
      ctx.fillStyle = "#5a4652";
      ctx.font = `italic 500 32px Georgia, "Times New Roman", serif`;
      ctx.textAlign = "center";
      ctx.fillText(cfg.polaroidCaption.trim(), 0, frameH / 2 - 36);
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
    ctx.fillRect(-74, -frameH / 2 - 18, 148, 36);

    ctx.restore();
    return;
  }

  // Standard sharp top photo with adjustable clear region & adjustable blur divider
  if (photo) {
    const drawW = CANVAS_WIDTH * cfg.photoZoom;
    const drawH = drawW * (photo.naturalHeight / photo.naturalWidth);
    const drawX = (CANVAS_WIDTH - drawW) / 2 + cfg.photoX;
    const tallBias = drawH > CANVAS_HEIGHT * 0.64 ? -Math.round((drawH - CANVAS_HEIGHT * 0.64) * 0.14) : 0;
    const drawY = tallBias + cfg.photoY;

    const maxFadeY = Math.round(CANVAS_HEIGHT * (cfg.photoFadeHeight / 100));
    const photoBottom = Math.round(drawY + drawH);
    const visibleBottom = clamp(Math.min(photoBottom, maxFadeY), 120, CANVAS_HEIGHT);
    const featherBand = clamp(Math.round(cfg.photoFadeSoftness), 0, Math.max(0, visibleBottom - Math.max(0, Math.round(drawY)) - 10));
    const sharpEnd = Math.max(0, visibleBottom - featherBand);

    const photoLayer = document.createElement("canvas");
    photoLayer.width = CANVAS_WIDTH;
    photoLayer.height = CANVAS_HEIGHT;
    const pctx = photoLayer.getContext("2d");

    const photoFilter = buildPhotoFilter(cfg, 0, 1);
    if (photoFilter !== "none") pctx.filter = photoFilter;
    pctx.drawImage(photo, drawX, drawY, drawW, drawH);
    pctx.filter = "none";

    pctx.globalCompositeOperation = "destination-in";
    const topY = Math.max(0, Math.round(drawY));
    const botY = Math.max(topY + 20, visibleBottom);
    const span = Math.max(1, botY - topY);
    const vMask = pctx.createLinearGradient(0, topY, 0, botY);
    const edgeFade = clamp(Math.round(cfg.edgeFadeWidth), 0, 240);

    let bodyStart = 0;
    if (drawY > 2 && edgeFade > 0) {
      bodyStart = Math.min(0.24, edgeFade / span);
      vMask.addColorStop(0, "rgba(0,0,0,0)");
      vMask.addColorStop(bodyStart * 0.45, "rgba(0,0,0,0.68)");
      vMask.addColorStop(bodyStart, "rgba(0,0,0,1)");
    } else {
      vMask.addColorStop(0, "rgba(0,0,0,1)");
    }

    if (featherBand <= 2) {
      vMask.addColorStop(0.999, "rgba(0,0,0,1)");
      vMask.addColorStop(1, "rgba(0,0,0,0)");
    } else {
      const rawBotStart = (sharpEnd - topY) / span;
      const botStart = clamp(rawBotStart, bodyStart + 0.02, 0.96);
      const tail = 1 - botStart;
      vMask.addColorStop(botStart, "rgba(0,0,0,1)");
      vMask.addColorStop(botStart + tail * 0.28, "rgba(0,0,0,0.92)");
      vMask.addColorStop(botStart + tail * 0.58, "rgba(0,0,0,0.56)");
      vMask.addColorStop(botStart + tail * 0.82, "rgba(0,0,0,0.18)");
      vMask.addColorStop(1, "rgba(0,0,0,0)");
    }
    pctx.fillStyle = vMask;
    pctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const leftEdge = Math.round(drawX);
    const rightEdge = Math.round(drawX + drawW);
    if (edgeFade > 0 && (leftEdge > 2 || rightEdge < CANVAS_WIDTH - 2)) {
      const hMask = pctx.createLinearGradient(0, 0, CANVAS_WIDTH, 0);
      const l0 = clamp(leftEdge / CANVAS_WIDTH, 0, 0.45);
      const l1 = clamp((leftEdge + edgeFade) / CANVAS_WIDTH, l0 + 0.01, 0.48);
      const r1 = clamp(rightEdge / CANVAS_WIDTH, 0.55, 1);
      const r0 = clamp((rightEdge - edgeFade) / CANVAS_WIDTH, 0.52, r1 - 0.01);

      if (leftEdge > 2) {
        hMask.addColorStop(0, "rgba(0,0,0,0)");
        hMask.addColorStop(l0, "rgba(0,0,0,0)");
        hMask.addColorStop(l1, "rgba(0,0,0,1)");
      } else {
        hMask.addColorStop(0, "rgba(0,0,0,1)");
      }

      if (rightEdge < CANVAS_WIDTH - 2) {
        hMask.addColorStop(r0, "rgba(0,0,0,1)");
        hMask.addColorStop(r1, "rgba(0,0,0,0)");
        hMask.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        hMask.addColorStop(1, "rgba(0,0,0,1)");
      }

      pctx.fillStyle = hMask;
      pctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    ctx.drawImage(photoLayer, 0, 0);
    photoLayer.width = 1;
    photoLayer.height = 1;
  } else {
    ctx.save();
    ctx.fillStyle = cfg.darkChrome ? "rgba(255, 255, 255, 0.45)" : "rgba(85, 52, 68, 0.42)";
    setFont(ctx, 28, 500);
    ctx.textAlign = "center";
    ctx.fillText("Ảnh cặp đôi của bạn sẽ hiển thị ở đây", CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.22);
    ctx.restore();
  }
}

function parseImageStickerId(text) {
  const m = /^\[sticker:([a-z0-9_-]+)\]$/i.exec(text.trim());
  if (!m) return null;
  const id = m[1].toLowerCase();
  return ALL_IMAGE_STICKERS.has(id) ? id : null;
}

function loadStickerImage(id) {
  if (stickerImageCache.has(id)) return stickerImageCache.get(id);
  const meta = ALL_IMAGE_STICKERS.get(id);
  if (!meta) return Promise.resolve(null);
  const p = loadImage(meta.url)
    .then((img) => {
      stickerImageCache.set(id, img);
      return img;
    })
    .catch(() => null);
  stickerImageCache.set(id, p);
  return p;
}

async function ensureStickersLoaded(messages) {
  const ids = new Set();
  for (const msg of messages) {
    const sid = parseImageStickerId(msg.text);
    if (sid) ids.add(sid);
  }
  if (!ids.size) return;
  await Promise.all([...ids].map((id) => loadStickerImage(id)));
}

function isEmojiOnlyMessage(text) {
  const trimmed = text.trim();
  if (!trimmed || trimmed.includes("\n")) return false;
  const segments = [...graphemeSegmenter.segment(trimmed)]
    .map((s) => s.segment)
    .filter((s) => s.trim().length > 0);
  if (segments.length < 1 || segments.length > 3) return false;
  return segments.every((seg) => /\p{Extended_Pictographic}/u.test(seg));
}

function measureChatLayout(messages, cfg, density = 1) {
  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");

  const isSheet = cfg.template === "split-sheet";
  const isBubblesOnly = cfg.template === "minimal-bubbles";
  const userScale = clamp(cfg.chatScale, 0.6, 1.2);
  const totalScale = density * userScale;
  const cardWidth = isSheet
    ? CANVAS_WIDTH
    : Math.min(CANVAS_WIDTH - 20, Math.round(cfg.cardWidth * userScale));
  const fontSize = Math.round(cfg.fontSize * totalScale * 10) / 10;
  const uiScale = totalScale * clamp(cfg.fontSize / 38, 0.82, 1.22);
  const headerUiScale = uiScale * clamp(cfg.headerScale, 0.7, 1.4);
  const lineHeight = Math.round(fontSize * clamp(cfg.lineHeightRatio, 1.1, 1.6));
  const padScale = clamp(cfg.bubblePadScale, 0.7, 1.4);
  const padX = Math.round(25 * uiScale * padScale);
  const padY = Math.round(14 * uiScale * padScale);
  const bubbleRadius = Math.round(cfg.bubbleRadius * uiScale);
  const tightRadius = Math.round(9 * uiScale);
  const sidePad = Math.round((isSheet ? Math.max(cfg.sidePad, 26) : cfg.sidePad) * uiScale);
  const avatarSize = Math.round(cfg.avatarSize * uiScale);
  const avatarGap = Math.round(14 * uiScale);
  const sameGap = Math.round(Math.max(4, cfg.messageGap * 0.4) * uiScale);
  const diffGap = Math.round(cfg.messageGap * uiScale);

  const showHeader = cfg.showHeader && !isBubblesOnly;
  const showComposer = cfg.showComposer && !isBubblesOnly;
  const headerH = showHeader ? Math.round(118 * headerUiScale) : 0;
  const composerH = showComposer ? Math.round(90 * uiScale) : 0;
  const topPad = Math.round(16 * uiScale);
  const bottomPad = Math.round((isSheet ? 28 : 16) * uiScale);
  const timeH = cfg.chatTime.trim() ? Math.round(44 * uiScale) : 0;

  setFont(mctx, fontSize, cfg.fontWeight);
  const measure = (txt) => mctx.measureText(txt).width;

  const maxRatio = clamp(cfg.bubbleMaxWidthPercent / 100, 0.55, 0.9);
  const maxSenderW = Math.round((cardWidth - sidePad * 2) * maxRatio);
  const maxReceiverW = Math.round((cardWidth - sidePad * 2 - avatarSize - avatarGap) * Math.min(0.92, maxRatio + 0.04));

  let y = headerH + topPad;
  const timeY = timeH ? y + Math.round(24 * uiScale) : null;
  if (timeH) y += timeH;

  const items = [];
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const isSender = msg.speaker === "Nữ";
    const prevSame = i > 0 && messages[i - 1].speaker === msg.speaker;
    const nextSame = i < messages.length - 1 && messages[i + 1].speaker === msg.speaker;

    if (i > 0) {
      y += prevSame ? sameGap : diffGap;
    }

    const maxBubbleW = isSender ? maxSenderW : maxReceiverW;
    const imageStickerId = parseImageStickerId(msg.text);
    const emojiSticker = !imageStickerId && isEmojiOnlyMessage(msg.text);
    let lines;
    let bubbleW;
    let bubbleH;
    let stickerFontSize = null;

    if (imageStickerId) {
      lines = [];
      const sz = Math.round(clamp(cfg.stickerSize ?? 200, 110, 320) * uiScale);
      bubbleW = Math.min(maxBubbleW, sz);
      bubbleH = bubbleW;
    } else if (emojiSticker) {
      lines = [msg.text.trim()];
      stickerFontSize = Math.round(fontSize * 1.92);
      setFont(mctx, stickerFontSize, 400);
      const measured = Math.ceil(mctx.measureText(lines[0]).width);
      setFont(mctx, fontSize, cfg.fontWeight);
      bubbleW = Math.min(maxBubbleW, measured + Math.round(12 * uiScale));
      bubbleH = Math.round(stickerFontSize * 1.12);
    } else {
      lines = wrapText(msg.text, maxBubbleW - padX * 2, measure);
      const widestLine = Math.max(...lines.map((l) => measure(l)), fontSize * 0.8);
      const hasWrapped = msg.text.split("\n").some((p) => measure(p) > maxBubbleW - padX * 2);
      bubbleW = hasWrapped
        ? maxBubbleW
        : Math.min(maxBubbleW, Math.max(bubbleRadius * 2, Math.ceil(widestLine) + padX * 2));
      bubbleH = lines.length * lineHeight + padY * 2;
    }
    const rowH = Math.max(bubbleH, !isSender && !nextSame ? avatarSize : 0);

    const bubbleX = isSender
      ? cardWidth - sidePad - bubbleW
      : sidePad + avatarSize + avatarGap;
    const bubbleY = y + rowH - bubbleH;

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
      imageStickerId,
      emojiSticker,
      stickerFontSize,
      lines,
      bubble: { x: bubbleX, y: bubbleY, w: bubbleW, h: bubbleH, radii },
      avatar
    });

    y += rowH;
  }

  const lastIsSender = messages.length > 0 && messages[messages.length - 1].speaker === "Nữ";
  const seenH = cfg.showSeen && lastIsSender ? Math.round(32 * uiScale) : 0;
  const seenY = seenH ? y + Math.round(6 * uiScale) : null;
  y += seenH + bottomPad + composerH;

  return {
    density,
    uiScale,
    headerUiScale,
    cardWidth,
    cardHeight: y,
    headerH,
    composerH,
    showHeader,
    showComposer,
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

function getChromePalette(cfg) {
  const theme = THEMES[cfg.theme] ?? THEMES.love;
  const alpha = clamp(cfg.chromeOpacity / 100, 0.3, 1);
  if (cfg.darkChrome) {
    const [r, g, b] = theme.darkChrome ? theme.chromeBg : [20, 20, 26];
    return {
      bg: `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`,
      solidBg: `rgb(${r}, ${g}, ${b})`,
      divider: "rgba(255, 255, 255, 0.12)",
      nameColor: "#f5f5f7",
      statusColor: "#a1a1aa",
      pillBg: "rgba(255, 255, 255, 0.12)",
      placeholderColor: "#a1a1aa",
      timeColor: "rgba(205, 205, 218, 0.85)"
    };
  }
  const [r, g, b] = theme.chromeBg ?? [255, 245, 249];
  return {
    bg: `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`,
    solidBg: `rgb(${r}, ${g}, ${b})`,
    divider: "rgba(180, 165, 175, 0.35)",
    nameColor: "#1c1e21",
    statusColor: "#65676b",
    pillBg: "rgba(140, 130, 145, 0.16)",
    placeholderColor: "#6f6a72",
    timeColor: "rgba(104, 88, 97, 0.86)"
  };
}

function drawMessengerHeader(ctx, cardX, cardY, layout, cfg, avatarImg) {
  const d = layout.headerUiScale;
  const w = layout.cardWidth;
  const h = layout.headerH;
  const chrome = getChromePalette(cfg);

  ctx.fillStyle = chrome.bg;
  ctx.fillRect(cardX, cardY, w, h);

  ctx.fillStyle = chrome.divider;
  ctx.fillRect(cardX, cardY + h - 1, w, 1);

  const cy = cardY + h / 2;
  const accent = cfg.accentColor || "#e71460";

  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5 * d;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const chevX = cardX + 34 * d;
  ctx.beginPath();
  ctx.moveTo(chevX + 14 * d, cy - 16 * d);
  ctx.lineTo(chevX, cy);
  ctx.lineTo(chevX + 14 * d, cy + 16 * d);
  ctx.stroke();
  ctx.restore();

  const avSize = 74 * d;
  const avCx = cardX + 108 * d;
  drawCircularImage(ctx, avatarImg, avCx, cy, avSize);

  if (cfg.showActiveDot && cfg.receiverStatus.trim()) {
    const dotR = 9.5 * d;
    const dotX = avCx + avSize * 0.35;
    const dotY = cy + avSize * 0.35;
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR + 3.6 * d, 0, Math.PI * 2);
    ctx.fillStyle = chrome.solidBg;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = "#31a24c";
    ctx.fill();
  }

  const textX = avCx + avSize / 2 + 18 * d;
  const hasStatus = Boolean(cfg.receiverStatus.trim());
  const nameSize = Math.round(layout.fontSize * 1.04 * clamp(cfg.headerScale, 0.7, 1.4));
  const statusSize = Math.round(layout.fontSize * 0.68 * clamp(cfg.headerScale, 0.7, 1.4));
  ctx.save();
  ctx.fillStyle = chrome.nameColor;
  setFont(ctx, nameSize, 600);
  ctx.fillText(cfg.receiverName || "Anh yêu ❤️", textX, hasStatus ? cy - 4 * d : cy + nameSize * 0.34);

  if (hasStatus) {
    ctx.fillStyle = chrome.statusColor;
    setFont(ctx, statusSize, 400);
    ctx.fillText(cfg.receiverStatus, textX, cy + 29 * d);
  }
  ctx.restore();

  ctx.save();
  ctx.fillStyle = accent;

  const phoneCx = cardX + w - 128 * d;
  ctx.save();
  ctx.translate(phoneCx, cy);
  ctx.scale(d * 1.36, d * 1.36);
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

  const camCx = cardX + w - 52 * d;
  ctx.save();
  ctx.translate(camCx, cy);
  ctx.scale(d * 1.36, d * 1.36);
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

function drawMessengerComposer(ctx, cardX, cardY, layout, cfg) {
  const d = layout.uiScale;
  const w = layout.cardWidth;
  const h = layout.composerH;
  const y = cardY + layout.cardHeight - h;
  const cy = y + h / 2;
  const accent = cfg.accentColor || "#e71460";
  const chrome = getChromePalette(cfg);

  ctx.fillStyle = chrome.bg;
  ctx.fillRect(cardX, y, w, h);

  ctx.fillStyle = chrome.divider;
  ctx.fillRect(cardX, y, w, 1);

  ctx.save();
  const plusX = cardX + 42 * d;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(plusX, cy, 17 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = chrome.solidBg;
  ctx.lineWidth = 3.6 * d;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(plusX - 7.5 * d, cy);
  ctx.lineTo(plusX + 7.5 * d, cy);
  ctx.moveTo(plusX, cy - 7.5 * d);
  ctx.lineTo(plusX, cy + 7.5 * d);
  ctx.stroke();

  const camX = cardX + 98 * d;
  ctx.fillStyle = accent;
  drawRoundedRectPath(ctx, camX - 16 * d, cy - 10.5 * d, 32 * d, 23 * d, 5.8 * d);
  ctx.fill();
  drawRoundedRectPath(ctx, camX - 8.5 * d, cy - 15 * d, 17 * d, 6.8 * d, 3.2 * d);
  ctx.fill();
  ctx.fillStyle = chrome.solidBg;
  ctx.beginPath();
  ctx.arc(camX, cy + 1 * d, 6.4 * d, 0, Math.PI * 2);
  ctx.fill();

  const galX = cardX + 154 * d;
  ctx.fillStyle = accent;
  drawRoundedRectPath(ctx, galX - 15 * d, cy - 12.5 * d, 30 * d, 25 * d, 5.8 * d);
  ctx.fill();
  ctx.fillStyle = chrome.solidBg;
  ctx.beginPath();
  ctx.arc(galX - 5.5 * d, cy - 4.4 * d, 3.3 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(galX - 10.5 * d, cy + 8.5 * d);
  ctx.lineTo(galX - 1 * d, cy - 1 * d);
  ctx.lineTo(galX + 3.4 * d, cy + 3.4 * d);
  ctx.lineTo(galX + 7.2 * d, cy);
  ctx.lineTo(galX + 11.5 * d, cy + 8.5 * d);
  ctx.closePath();
  ctx.fill();

  const pillX = cardX + 194 * d;
  const pillW = Math.max(120, w - 282 * d);
  const pillH = 56 * d;
  drawRoundedRectPath(ctx, pillX, cy - pillH / 2, pillW, pillH, pillH / 2);
  ctx.fillStyle = chrome.pillBg;
  ctx.fill();

  const placeholderSize = Math.round(layout.fontSize * 0.8);
  ctx.fillStyle = chrome.placeholderColor;
  setFont(ctx, placeholderSize, 400);
  ctx.fillText(cfg.composerPlaceholder || "Nhắn tin", pillX + 24 * d, cy + placeholderSize * 0.34);

  const smileX = pillX + pillW - 30 * d;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(smileX, cy, 14.5 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = chrome.solidBg;
  ctx.beginPath();
  ctx.arc(smileX - 4.8 * d, cy - 3 * d, 2.1 * d, 0, Math.PI * 2);
  ctx.arc(smileX + 4.8 * d, cy - 3 * d, 2.1 * d, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = chrome.solidBg;
  ctx.lineWidth = 2.3 * d;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(smileX, cy + 0.7 * d, 6 * d, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  const heartX = cardX + w - 44 * d;
  ctx.fillStyle = cfg.senderColor || "#f9025a";
  ctx.save();
  ctx.translate(heartX, cy + 1 * d);
  ctx.scale(d * 1.35, d * 1.35);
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

function getSenderBubbleFill(ctx, bx, by, bw, bh, cfg) {
  const theme = THEMES[cfg.theme];
  // Use authentic theme gradient when senderColor hasn't been manually overridden away from theme default
  if (
    theme?.senderGradient &&
    cfg.senderColor.toLowerCase() === theme.senderColor.toLowerCase()
  ) {
    const grad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    grad.addColorStop(0, theme.senderGradient[0]);
    grad.addColorStop(1, theme.senderGradient[1]);
    return grad;
  }
  return cfg.senderColor;
}

function drawCardScene(targetCanvas, messages, cfg, renderScale = 1, fastMode = false) {
  targetCanvas.width = CANVAS_WIDTH * renderScale;
  targetCanvas.height = CANVAS_HEIGHT * renderScale;
  const ctx = targetCanvas.getContext("2d");
  ctx.scale(renderScale, renderScale);

  const isSheet = cfg.template === "split-sheet";
  const isBubblesOnly = cfg.template === "minimal-bubbles";

  drawBackdropAndPhoto(ctx, assets.photo, cfg);

  const edgeMargin = isSheet ? 0 : 32;
  const maxAllowedHeight = CANVAS_HEIGHT - (isSheet ? 240 : edgeMargin * 2);
  let density = 1;
  let layout = measureChatLayout(messages, cfg, density);
  while (layout.cardHeight > maxAllowedHeight && density > 0.6) {
    density = Math.round((density - 0.04) * 100) / 100;
    layout = measureChatLayout(messages, cfg, density);
  }

  let cardY;
  let cardHeight = layout.cardHeight;
  if (isSheet) {
    const desiredTopY = Math.round(CANVAS_HEIGHT * (cfg.chatTopPercent / 100));
    const maxTopY = Math.max(200, CANVAS_HEIGHT - layout.cardHeight);
    cardY = clamp(desiredTopY, 180, maxTopY);
    cardHeight = CANVAS_HEIGHT - cardY;
  } else {
    const desiredTopY = Math.round(CANVAS_HEIGHT * (cfg.chatTopPercent / 100));
    const maxTopY = Math.max(edgeMargin, CANVAS_HEIGHT - edgeMargin - layout.cardHeight);
    cardY = clamp(desiredTopY, edgeMargin, maxTopY);
  }

  const cardX = Math.round((CANVAS_WIDTH - layout.cardWidth) / 2);
  const baseRadius = Math.round(clamp(cfg.cardRadius, 0, 64) * clamp(cfg.chatScale, 0.6, 1.2));
  const cardRadii = isSheet ? [baseRadius, baseRadius, 0, 0] : [baseRadius, baseRadius, baseRadius, baseRadius];

  const shadowStrength = clamp(cfg.cardShadow / 100, 0, 1);
  if (!isBubblesOnly && shadowStrength > 0 && cfg.wallpaperOpacity > 0) {
    ctx.save();
    ctx.shadowColor = cfg.darkChrome
      ? `rgba(0, 0, 0, ${(0.42 * shadowStrength).toFixed(3)})`
      : `rgba(64, 18, 38, ${(0.18 * shadowStrength).toFixed(3)})`;
    ctx.shadowBlur = Math.round(52 * shadowStrength);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.round((isSheet ? -10 : 20) * shadowStrength);
    drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, cardHeight, cardRadii);
    ctx.fillStyle = cfg.darkChrome
      ? `rgba(18, 18, 24, ${clamp(cfg.wallpaperOpacity / 100, 0.1, 1).toFixed(2)})`
      : `rgba(252, 240, 246, ${clamp(cfg.wallpaperOpacity / 100, 0.1, 1).toFixed(2)})`;
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  if (!isBubblesOnly) {
    drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, cardHeight, cardRadii);
    ctx.clip();
    drawThemeWallpaper(ctx, cardX, cardY, layout.cardWidth, cardHeight, cfg);
  }

  if (layout.showHeader) {
    drawMessengerHeader(ctx, cardX, cardY, layout, cfg, assets.avatar);
  }

  const chrome = getChromePalette(cfg);
  if (layout.timeY !== null) {
    ctx.save();
    ctx.fillStyle = isBubblesOnly ? "rgba(255, 255, 255, 0.92)" : chrome.timeColor;
    if (isBubblesOnly) {
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = 10;
    }
    setFont(ctx, Math.round(layout.fontSize * 0.65), 500);
    ctx.textAlign = "center";
    ctx.fillText(cfg.chatTime.trim(), cardX + layout.cardWidth / 2, cardY + layout.timeY);
    ctx.restore();
  }

  for (const item of layout.items) {
    const bx = cardX + item.bubble.x;
    const by = cardY + item.bubble.y;
    if (!item.emojiSticker && !item.imageStickerId) {
      ctx.save();
      if (isBubblesOnly) {
        ctx.shadowColor = "rgba(30, 12, 24, 0.22)";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
      }
      drawRoundedRectPath(ctx, bx, by, item.bubble.w, item.bubble.h, item.bubble.radii);
      ctx.fillStyle = item.isSender
        ? getSenderBubbleFill(ctx, bx, by, item.bubble.w, item.bubble.h, cfg)
        : cfg.receiverColor;
      ctx.fill();
      ctx.restore();

      if (!item.isSender && !cfg.darkChrome) {
        ctx.strokeStyle = "rgba(200, 175, 190, 0.26)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (item.imageStickerId) {
      const cached = stickerImageCache.get(item.imageStickerId);
      if (cached && cached instanceof HTMLImageElement && cached.complete) {
        ctx.save();
        if (isBubblesOnly) {
          ctx.shadowColor = "rgba(20, 10, 18, 0.24)";
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 5;
        }
        ctx.drawImage(cached, bx, by, item.bubble.w, item.bubble.h);
        ctx.restore();
      } else {
        // Trigger background load & refresh once loaded
        loadStickerImage(item.imageStickerId).then((img) => {
          if (img) scheduleExportAfterDrag();
        });
      }
    }

    if (item.avatar) {
      ctx.save();
      if (isBubblesOnly) {
        ctx.shadowColor = "rgba(0,0,0,0.22)";
        ctx.shadowBlur = 12;
      }
      drawCircularImage(
        ctx,
        assets.avatar,
        cardX + item.avatar.x + item.avatar.size / 2,
        cardY + item.avatar.y + item.avatar.size / 2,
        item.avatar.size
      );
      ctx.restore();
    }
  }

  // Draw standalone large Messenger emoji stickers directly on main canvas for full crisp color emoji rendering
  for (const item of layout.items) {
    if (!item.emojiSticker) continue;
    ctx.save();
    setFont(ctx, item.stickerFontSize, 400);
    ctx.textBaseline = "middle";
    ctx.fillText(
      item.lines[0],
      cardX + item.bubble.x + Math.round(4 * layout.uiScale),
      cardY + item.bubble.y + item.bubble.h * 0.54
    );
    ctx.restore();
  }

  if (fastMode || cfg.strokeReduction <= 0) {
    ctx.save();
    setFont(ctx, layout.fontSize, cfg.fontWeight);
    const metrics = ctx.measureText("Ágjệ");
    const ascent = metrics.fontBoundingBoxAscent ?? layout.fontSize * 0.8;
    const descent = metrics.fontBoundingBoxDescent ?? layout.fontSize * 0.24;
    const baselineShift = (layout.lineHeight - ascent - descent) / 2 + ascent;
    for (const item of layout.items) {
      if (item.emojiSticker || item.imageStickerId) continue;
      ctx.fillStyle = item.isSender ? cfg.senderText : cfg.receiverText;
      item.lines.forEach((line, lineIdx) => {
        const tx = cardX + item.bubble.x + layout.padX;
        const ty = cardY + item.bubble.y + layout.padY + lineIdx * layout.lineHeight + baselineShift - 0.5;
        ctx.fillText(line, tx, ty);
      });
    }
    ctx.restore();
  } else {
    const textCanvas = document.createElement("canvas");
    textCanvas.width = Math.round(layout.cardWidth * renderScale * 2);
    textCanvas.height = Math.round(layout.cardHeight * renderScale * 2);
    const tctx = textCanvas.getContext("2d", { willReadFrequently: true });
    tctx.scale(renderScale * 2, renderScale * 2);
    setFont(tctx, layout.fontSize, cfg.fontWeight);

    const metrics = tctx.measureText("Ágjệ");
    const ascent = metrics.fontBoundingBoxAscent ?? layout.fontSize * 0.8;
    const descent = metrics.fontBoundingBoxDescent ?? layout.fontSize * 0.24;
    const baselineShift = (layout.lineHeight - ascent - descent) / 2 + ascent;

    for (const item of layout.items) {
      if (item.emojiSticker || item.imageStickerId) continue;
      tctx.fillStyle = item.isSender ? cfg.senderText : cfg.receiverText;
      item.lines.forEach((line, lineIdx) => {
        const tx = item.bubble.x + layout.padX;
        const ty = item.bubble.y + layout.padY + lineIdx * layout.lineHeight + baselineShift - 0.5;
        tctx.fillText(line, tx, ty);
      });
    }

    applyStrokeReduction(tctx, textCanvas.width, textCanvas.height, cfg.strokeReduction, renderScale * 2);
    ctx.drawImage(textCanvas, cardX, cardY, layout.cardWidth, layout.cardHeight);
    textCanvas.width = 1;
    textCanvas.height = 1;
  }

  if (layout.seenY !== null) {
    const miniSize = Math.round(26 * layout.uiScale);
    const miniCx = cardX + layout.cardWidth - layout.sidePad - miniSize / 2;
    const miniCy = cardY + layout.seenY + miniSize / 2;
    drawCircularImage(ctx, assets.avatar, miniCx, miniCy, miniSize);
  }

  if (layout.showComposer) {
    const composerLayout = isSheet ? { ...layout, cardHeight } : layout;
    drawMessengerComposer(ctx, cardX, cardY, composerLayout, cfg);
  }

  ctx.restore();

  const borderAlpha = clamp(cfg.cardBorderOpacity / 100, 0, 1);
  if (!isBubblesOnly && borderAlpha > 0) {
    ctx.save();
    drawRoundedRectPath(ctx, cardX, cardY, layout.cardWidth, cardHeight, cardRadii);
    ctx.strokeStyle = cfg.darkChrome
      ? `rgba(255, 255, 255, ${(0.22 * borderAlpha).toFixed(2)})`
      : `rgba(255, 255, 255, ${borderAlpha.toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  return {
    layout,
    cardX,
    cardY,
    cardHeight
  };
}

function renderThemeModalCards() {
  els.themeModalGrid.replaceChildren();
  const frag = document.createDocumentFragment();

  for (const [id, theme] of Object.entries(THEMES)) {
    if (activeThemeCategory !== "all" && theme.category !== activeThemeCategory) continue;

    const card = document.createElement("button");
    card.type = "button";
    card.className = `theme-mini-card ${settings.theme === id ? "active" : ""}`;
    card.dataset.theme = id;
    card.setAttribute("aria-pressed", String(settings.theme === id));

    const preview = document.createElement("div");
    preview.className = "theme-mini-preview";
    const bgCss = `linear-gradient(155deg, ${theme.bgStops.join(", ")})`;
    preview.style.background = bgCss;

    const senderBg = theme.senderGradient
      ? `linear-gradient(135deg, ${theme.senderGradient[0]}, ${theme.senderGradient[1]})`
      : theme.senderColor;

    const b1 = document.createElement("span");
    b1.className = "mini-bubble right";
    b1.style.background = senderBg;

    const b2 = document.createElement("span");
    b2.className = "mini-bubble left";
    b2.style.background = theme.receiverColor;
    if (!theme.darkChrome) b2.style.border = "1px solid rgba(0,0,0,0.06)";

    const b3 = document.createElement("span");
    b3.className = "mini-bubble right-sm";
    b3.style.background = senderBg;

    preview.append(b1, b2, b3);

    if (settings.theme === id) {
      const check = document.createElement("span");
      check.className = "mini-check";
      check.textContent = "✓";
      preview.append(check);
    }

    const meta = document.createElement("div");
    meta.className = "theme-mini-meta";
    const title = document.createElement("strong");
    title.textContent = theme.label;
    const badge = document.createElement("span");
    badge.textContent = theme.darkChrome ? "Tối" : "Sáng";
    meta.append(title, badge);

    const sub = document.createElement("div");
    sub.className = "theme-mini-sub";
    sub.textContent = theme.subtitle;

    card.append(preview, meta, sub);
    card.addEventListener("click", () => {
      applyTheme(id);
      els.themeModal.close();
    });
    frag.append(card);
  }

  els.themeModalGrid.append(frag);
}

function renderTemplateModalCards() {
  els.templateModalGrid.replaceChildren();
  const frag = document.createDocumentFragment();

  for (const [id, tpl] of Object.entries(TEMPLATES)) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `template-mini-card ${settings.template === id ? "active" : ""}`;
    card.dataset.template = id;
    card.setAttribute("aria-pressed", String(settings.template === id));

    const icon = document.createElement("span");
    icon.className = `tpl-icon ${tpl.iconClass}`;

    const title = document.createElement("strong");
    title.textContent = tpl.label;

    const desc = document.createElement("p");
    desc.textContent = tpl.description;

    card.append(icon, title, desc);

    if (settings.template === id) {
      const check = document.createElement("span");
      check.className = "mini-check";
      check.textContent = "✓";
      card.append(check);
    }

    card.addEventListener("click", () => {
      applyTemplate(id);
      els.templateModal.close();
    });
    frag.append(card);
  }

  els.templateModalGrid.append(frag);
}

function updateChatOutlineOverlay() {
  const { x, y, w, h } = lastCardRect;
  els.chatOutline.style.left = `${(x / CANVAS_WIDTH) * 100}%`;
  els.chatOutline.style.top = `${(y / CANVAS_HEIGHT) * 100}%`;
  els.chatOutline.style.width = `${(w / CANVAS_WIDTH) * 100}%`;
  els.chatOutline.style.height = `${(h / CANVAS_HEIGHT) * 100}%`;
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

function syncCompactStyleTriggers() {
  const tpl = TEMPLATES[settings.template] ?? TEMPLATES["fade-card"];
  const theme = THEMES[settings.theme] ?? THEMES.love;

  els.currentTemplateThumb.className = `tpl-icon ${tpl.iconClass}`;
  els.currentTemplateName.textContent = tpl.label;

  const senderTone = theme.senderGradient ? theme.senderGradient[0] : theme.senderColor;
  const bgTone = theme.bgStops[theme.bgStops.length - 1] ?? "#ffd6e6";
  els.currentThemeSwatch.style.background = `linear-gradient(145deg, ${senderTone} 46%, ${bgTone} 48%)`;
  els.currentThemeName.textContent = theme.label;

  els.polaroidCaptionRow.hidden = settings.template !== "polaroid";
}

function syncValueReadouts() {
  for (const badge of document.querySelectorAll("[data-value-for]")) {
    const key = badge.dataset.valueFor;
    const val = settings[key];
    badge.textContent = key === "photoZoom" || key === "chatScale" ? Number(val).toFixed(2) : String(Math.round(val));
  }
  for (const range of document.querySelectorAll("[data-range-for]")) {
    const key = range.dataset.rangeFor;
    if (key in settings) range.value = String(settings[key]);
  }
  els.photoZoomLabel.textContent = `${Math.round(settings.photoZoom * 100)}%`;
  els.chatZoomLabel.textContent = `${Math.round(settings.chatScale * 100)}%`;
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
  syncCompactStyleTriggers();
  syncValueReadouts();
  els.avatarPreview.src = customAvatarDataUrl ?? DEFAULT_AVATAR_URL;
  els.avatarDescription.textContent = customAvatarDataUrl
    ? "Ảnh avatar riêng · chỉ lưu trên máy bạn"
    : "Mèo tai thỏ · ảnh mặc định giống web gốc";
  els.wallpaperPreview.src = customWallpaperDataUrl ?? DEFAULT_WALLPAPER_URL;
  els.wallpaperDescription.textContent = customWallpaperDataUrl
    ? "Nền khung chat tùy chỉnh · chỉ lưu trên máy bạn"
    : `Đang dùng nền theo chủ đề "${THEMES[settings.theme]?.label ?? "Tình yêu"}"`;
}

function applyTheme(themeId) {
  const theme = THEMES[themeId];
  if (!theme) return;
  settings.theme = themeId;
  settings.senderColor = theme.senderColor;
  settings.senderText = theme.senderText;
  settings.receiverColor = theme.receiverColor;
  settings.receiverText = theme.receiverText;
  settings.accentColor = theme.accentColor;
  settings.darkChrome = theme.darkChrome;
  settings.backdropStyle = theme.backdropStyle;
  settings.backdropColor = theme.backdropColor;
  customWallpaperDataUrl = null;
  assets.customWallpaper = null;
  syncSettingsToDOM();
  generate();
}

function applyTemplate(templateId) {
  const tpl = TEMPLATES[templateId];
  if (!tpl) return;
  settings.template = templateId;
  Object.assign(settings, tpl.defaults);
  syncSettingsToDOM();
  generate();
}

function updateScriptCount() {
  const msgs = parseScript(els.script.value, { strict: false });
  els.scriptCount.textContent = msgs.length ? `${msgs.length} tin` : "0 tin";
  updateStickerSuggestions(msgs);
}

function saveDraft() {
  try {
    const payload = {
      script: els.script.value,
      settings: readSettingsFromDOM()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    els.saveState.textContent = "Đã lưu trên máy";
  } catch {
    els.saveState.textContent = "Chạy cục bộ";
  }
}

function restoreDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data?.script) els.script.value = data.script;
      if (data?.settings) settings = { ...DEFAULT_SETTINGS, ...data.settings };
      return;
    }
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy?.script) els.script.value = legacy.script;
        if (legacy?.settings?.receiverName) settings.receiverName = legacy.settings.receiverName;
        break;
      }
    }
  } catch {
    // Ignore corrupt local draft
  }
}

function renderLivePreviewFast() {
  if (!assets.loveWallpaper || !assets.avatar) return;
  try {
    const messages = parseScript(els.script.value, { strict: false });
    if (!messages.length) return;
    const { layout, cardX, cardY, cardHeight } = drawCardScene(els.liveCanvas, messages, settings, 1, true);
    lastCardRect = { x: cardX, y: cardY, w: layout.cardWidth, h: cardHeight };
    updateChatOutlineOverlay();
  } catch {
    // Keep last valid frame
  }
}

async function generate({ strict = false, silent = false } = {}) {
  if (!assets.loveWallpaper || !assets.avatar) return;
  showNotice(null);
  els.resultStage.dataset.state = "generating";
  if (!silent) els.generateBtn.disabled = true;

  try {
    settings = readSettingsFromDOM();
    syncCompactStyleTriggers();
    syncValueReadouts();
    const messages = parseScript(els.script.value, { strict });
    if (!messages.length) {
      els.resultStage.dataset.state = "idle";
      return;
    }
    await Promise.all([document.fonts.ready, ensureStickersLoaded(messages)]);

    const { layout, cardX, cardY, cardHeight } = drawCardScene(els.liveCanvas, messages, settings, 1, false);
    lastCardRect = { x: cardX, y: cardY, w: layout.cardWidth, h: cardHeight };
    updateChatOutlineOverlay();

    let exportCanvas = els.liveCanvas;
    if (settings.scale > 1) {
      exportCanvas = document.createElement("canvas");
      drawCardScene(exportCanvas, messages, settings, settings.scale, false);
    }

    const blob = await new Promise((resolve, reject) =>
      exportCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Không xuất được PNG."))), "image/png")
    );
    if (exportCanvas !== els.liveCanvas) {
      exportCanvas.width = 1;
      exportCanvas.height = 1;
    }

    if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
    currentBlobUrl = URL.createObjectURL(blob);

    const w = CANVAS_WIDTH * settings.scale;
    const h = CANVAS_HEIGHT * settings.scale;
    const stamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, "");
    const baseName = currentPhotoName
      ? currentPhotoName.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 28)
      : `${settings.template}_${settings.theme}`;
    const filename = `MeoConStudio_${baseName}_${stamp}.png`;

    els.resultImage.src = currentBlobUrl;
    els.downloadBtn.href = currentBlobUrl;
    els.downloadBtn.download = filename;
    els.downloadBtn.classList.remove("disabled");
    els.downloadBtn.setAttribute("aria-disabled", "false");

    const nuCount = messages.filter((m) => m.speaker === "Nữ").length;
    const namCount = messages.filter((m) => m.speaker === "Nam").length;
    const actualPct = Math.round((cardY / CANVAS_HEIGHT) * 100);
    const tplLabel = TEMPLATES[settings.template]?.label ?? settings.template;
    const themeLabel = THEMES[settings.theme]?.label ?? settings.theme;
    els.outputDimensions.textContent = `${w} × ${h}`;
    els.outputMeta.textContent = `PNG · ${w} × ${h} · ${tplLabel} · ${themeLabel} · Chữ ${Math.round(layout.fontSize)}px`;
    els.previewSummary.textContent = `${nuCount} tin Nữ (phải) · ${namCount} tin Nam (trái) · Khung chat ${actualPct}% · Thu phóng ${Math.round(settings.chatScale * 100)}%.`;

    els.resultStage.dataset.state = "ready";
    els.resultStage.dataset.dimensions = `${w}x${h}`;
    els.resultStage.dataset.filename = filename;
    els.resultStage.dataset.theme = settings.theme;
    els.resultStage.dataset.template = settings.template;
    els.resultStage.dataset.messageCount = String(messages.length);
    els.resultStage.dataset.fontSize = String(Math.round(layout.fontSize));
    els.resultStage.dataset.chatTopPct = String(actualPct);
    els.resultStage.dataset.chatScale = String(settings.chatScale);
    els.resultStage.dataset.photoLoaded = String(Boolean(assets.photo));
    els.resultStage.dataset.photoCropped = String(Boolean(currentCroppedBlobUrl));
    els.resultStage.dataset.photoBrightness = String(settings.photoBrightness);
    els.resultStage.dataset.photoZoom = String(settings.photoZoom);
    els.resultStage.dataset.fadeHeight = String(settings.photoFadeHeight);
    els.resultStage.dataset.fadeSoftness = String(settings.photoFadeSoftness);
    updateAxStatusSummary();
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
  settings = readSettingsFromDOM();
  syncValueReadouts();
  renderLivePreviewFast();
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    generate({ strict: false, silent: true });
  }, 150);
}

function scheduleExportAfterDrag() {
  clearTimeout(exportTimer);
  exportTimer = setTimeout(() => {
    generate({ strict: false, silent: true });
  }, 120);
}

function getLogicalPoint(clientX, clientY) {
  const rect = els.phoneFrame.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((clientY - rect.top) / rect.height) * CANVAS_HEIGHT
  };
}

function isPointInsideChat(pt) {
  return (
    pt.x >= lastCardRect.x &&
    pt.x <= lastCardRect.x + lastCardRect.w &&
    pt.y >= lastCardRect.y &&
    pt.y <= lastCardRect.y + lastCardRect.h
  );
}

function bindPreviewDrag() {
  const frame = els.phoneFrame;

  frame.addEventListener("pointermove", (e) => {
    const pt = getLogicalPoint(e.clientX, e.clientY);

    if (!dragState) {
      const overChat = isPointInsideChat(pt);
      frame.classList.toggle("hover-chat", overChat);
      return;
    }

    const dx = pt.x - dragState.startPt.x;
    const dy = pt.y - dragState.startPt.y;

    if (dragState.mode === "chat") {
      const newTopY = dragState.startCardY + dy;
      const pct = clamp(Math.round((newTopY / CANVAS_HEIGHT) * 100), 2, 78);
      settings.chatTopPercent = pct;
      $("setting-chatTopPercent").value = String(pct);
      syncValueReadouts();
      els.dragBadge.textContent = `Khung chat: ${pct}% · Tự canh giữa`;
      renderLivePreviewFast();
    } else if (dragState.mode === "photo") {
      const nextX = clamp(Math.round(dragState.startPhotoX + dx), -800, 800);
      const nextY = clamp(Math.round(dragState.startPhotoY + dy), -900, 900);
      settings.photoX = nextX;
      settings.photoY = nextY;
      $("setting-photoX").value = String(nextX);
      $("setting-photoY").value = String(nextY);
      els.dragBadge.textContent = `Ảnh người: X ${nextX}px · Y ${nextY}px`;
      renderLivePreviewFast();
    }
  });

  frame.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const pt = getLogicalPoint(e.clientX, e.clientY);
    const overChat = isPointInsideChat(pt);

    dragState = {
      pointerId: e.pointerId,
      mode: overChat ? "chat" : "photo",
      startPt: pt,
      startCardY: lastCardRect.y,
      startPhotoX: settings.photoX,
      startPhotoY: settings.photoY
    };

    frame.setPointerCapture(e.pointerId);
    frame.classList.add(overChat ? "dragging-chat" : "dragging-photo");
    els.dragBadge.textContent = overChat
      ? `Khung chat: ${settings.chatTopPercent}% · Tự canh giữa`
      : `Ảnh người: X ${settings.photoX}px · Y ${settings.photoY}px`;
  });

  const endDrag = () => {
    if (!dragState) return;
    dragState = null;
    frame.classList.remove("dragging-chat", "dragging-photo");
    scheduleExportAfterDrag();
  };

  frame.addEventListener("pointerup", endDrag);
  frame.addEventListener("pointercancel", endDrag);
  frame.addEventListener("pointerleave", () => {
    if (!dragState) frame.classList.remove("hover-chat");
  });

  frame.addEventListener(
    "wheel",
    (e) => {
      const pt = getLogicalPoint(e.clientX, e.clientY);
      const overChat = isPointInsideChat(pt);
      if (!overChat && !assets.photo) return;
      e.preventDefault();
      if (overChat) {
        const step = e.deltaY < 0 ? 0.02 : -0.02;
        const nextScale = clamp(Math.round((settings.chatScale + step) * 100) / 100, 0.6, 1.2);
        if (nextScale === settings.chatScale) return;
        settings.chatScale = nextScale;
        $("setting-chatScale").value = String(nextScale);
      } else {
        const step = e.deltaY < 0 ? 0.04 : -0.04;
        const nextZoom = clamp(Math.round((settings.photoZoom + step) * 100) / 100, 0.5, 3);
        if (nextZoom === settings.photoZoom) return;
        settings.photoZoom = nextZoom;
        $("setting-photoZoom").value = String(nextZoom);
      }
      syncValueReadouts();
      renderLivePreviewFast();
      scheduleExportAfterDrag();
    },
    { passive: false }
  );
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
      if (currentPhotoObjectUrl) URL.revokeObjectURL(currentPhotoObjectUrl);
      if (currentCroppedBlobUrl) {
        URL.revokeObjectURL(currentCroppedBlobUrl);
        currentCroppedBlobUrl = null;
      }
      currentPhotoObjectUrl = url;
      assets.originalPhoto = img;
      assets.photo = img;
      cropRect = { x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight };
      cropRatioMode = "free";
      currentPhotoName = file.name;
      settings.photoX = 0;
      settings.photoY = 0;
      settings.photoZoom = 1;
      syncSettingsToDOM();
      els.photoThumb.src = url;
      els.photoThumb.hidden = false;
      els.photoPlaceholder.hidden = true;
      els.photoClear.hidden = false;
      els.openCropModal.hidden = false;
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

/* ======================== INTERACTIVE ORIGINAL PHOTO CROPPER ======================== */

function getCropAspectRatio(mode) {
  switch (mode) {
    case "4:3":
      return 4 / 3;
    case "1:1":
      return 1;
    case "4:5":
      return 4 / 5;
    case "9:16":
      return 9 / 16;
    default:
      return null;
  }
}

function fitCropRectToRatio(mode) {
  const orig = assets.originalPhoto;
  if (!orig) return;
  const W = orig.naturalWidth;
  const H = orig.naturalHeight;
  const ratio = getCropAspectRatio(mode);
  if (!ratio) {
    if (!cropRect) cropRect = { x: 0, y: 0, w: W, h: H };
    return;
  }
  const cx = cropRect ? cropRect.x + cropRect.w / 2 : W / 2;
  const cy = cropRect ? cropRect.y + cropRect.h / 2 : H / 2;
  let w = cropRect ? cropRect.w : W * 0.85;
  let h = w / ratio;
  if (h > H) {
    h = H;
    w = h * ratio;
  }
  if (w > W) {
    w = W;
    h = w / ratio;
  }
  const x = clamp(Math.round(cx - w / 2), 0, Math.max(0, Math.round(W - w)));
  const y = clamp(Math.round(cy - h / 2), 0, Math.max(0, Math.round(H - h)));
  cropRect = { x, y, w: Math.round(w), h: Math.round(h) };
}

function drawCropCanvas() {
  const orig = assets.originalPhoto;
  if (!orig || !cropRect) return;

  const canvas = els.cropCanvas;
  const W = orig.naturalWidth;
  const H = orig.naturalHeight;
  // Cap backing resolution cleanly so large 12MP photos drag at 60fps
  const maxDim = 1200;
  const s = Math.min(1, maxDim / Math.max(W, H));
  canvas.width = Math.round(W * s);
  canvas.height = Math.round(H * s);

  const ctx = canvas.getContext("2d");
  ctx.drawImage(orig, 0, 0, canvas.width, canvas.height);

  const rx = cropRect.x * s;
  const ry = cropRect.y * s;
  const rw = cropRect.w * s;
  const rh = cropRect.h * s;

  // Dark scrim outside crop box (4 non-overlapping strips)
  ctx.fillStyle = "rgba(16, 10, 15, 0.58)";
  ctx.fillRect(0, 0, canvas.width, ry);
  ctx.fillRect(0, ry + rh, canvas.width, canvas.height - (ry + rh));
  ctx.fillRect(0, ry, rx, rh);
  ctx.fillRect(rx + rw, ry, canvas.width - (rx + rw), rh);

  // Rule-of-thirds grid lines inside crop region
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
  ctx.lineWidth = Math.max(1, canvas.width / 700);
  ctx.beginPath();
  ctx.moveTo(rx + rw / 3, ry);
  ctx.lineTo(rx + rw / 3, ry + rh);
  ctx.moveTo(rx + (rw * 2) / 3, ry);
  ctx.lineTo(rx + (rw * 2) / 3, ry + rh);
  ctx.moveTo(rx, ry + rh / 3);
  ctx.lineTo(rx + rw, ry + rh / 3);
  ctx.moveTo(rx, ry + (rh * 2) / 3);
  ctx.lineTo(rx + rw, ry + (rh * 2) / 3);
  ctx.stroke();

  // Crisp outer crop frame border
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = Math.max(2, canvas.width / 360);
  ctx.strokeRect(rx, ry, rw, rh);

  // Corner & edge resize handles (clamped cleanly inside canvas bounds so edge handles never clip)
  const handleR = Math.max(8, canvas.width / 82);
  const padH = handleR + 3;
  const cxLeft = Math.max(padH, rx);
  const cxRight = Math.min(canvas.width - padH, rx + rw);
  const cyTop = Math.max(padH, ry);
  const cyBottom = Math.min(canvas.height - padH, ry + rh);
  const corners = [
    [cxLeft, cyTop],
    [cxRight, cyTop],
    [cxLeft, cyBottom],
    [cxRight, cyBottom],
    [rx + rw / 2, cyTop],
    [rx + rw / 2, cyBottom],
    [cxLeft, ry + rh / 2],
    [cxRight, ry + rh / 2]
  ];
  for (const [hx, hy] of corners) {
    ctx.beginPath();
    ctx.arc(hx, hy, handleR, 0, Math.PI * 2);
    ctx.fillStyle = "#e71761";
    ctx.fill();
    ctx.lineWidth = Math.max(2, handleR * 0.28);
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }
  ctx.restore();

  els.cropDimensions.textContent = `Vùng cắt: ${Math.round(cropRect.w)} × ${Math.round(cropRect.h)} px (ảnh gốc ${W} × ${H})`;
}

function getCropPoint(clientX, clientY) {
  const orig = assets.originalPhoto;
  const rect = els.cropCanvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * orig.naturalWidth,
    y: ((clientY - rect.top) / rect.height) * orig.naturalHeight
  };
}

function hitTestCropHandle(pt) {
  const orig = assets.originalPhoto;
  if (!orig || !cropRect) return null;
  const rect = els.cropCanvas.getBoundingClientRect();
  const tol = (22 / Math.max(1, rect.width)) * orig.naturalWidth;

  const { x, y, w, h } = cropRect;
  const r = x + w;
  const b = y + h;
  const mx = x + w / 2;
  const my = y + h / 2;

  const near = (ax, ay) => Math.hypot(pt.x - ax, pt.y - ay) <= tol;
  if (near(x, y)) return "nw";
  if (near(r, y)) return "ne";
  if (near(x, b)) return "sw";
  if (near(r, b)) return "se";
  if (near(mx, y)) return "n";
  if (near(mx, b)) return "s";
  if (near(x, my)) return "w";
  if (near(r, my)) return "e";
  if (pt.x >= x && pt.x <= r && pt.y >= y && pt.y <= b) return "move";
  return null;
}

function updateCropCursor(handle) {
  const map = {
    nw: "nwse-resize",
    se: "nwse-resize",
    ne: "nesw-resize",
    sw: "nesw-resize",
    n: "ns-resize",
    s: "ns-resize",
    e: "ew-resize",
    w: "ew-resize",
    move: "move"
  };
  els.cropCanvas.style.cursor = map[handle] ?? "crosshair";
}

function bindCropEvents() {
  const canvas = els.cropCanvas;

  canvas.addEventListener("pointermove", (e) => {
    const orig = assets.originalPhoto;
    if (!orig || !cropRect) return;
    const pt = getCropPoint(e.clientX, e.clientY);

    if (!cropDrag) {
      updateCropCursor(hitTestCropHandle(pt));
      return;
    }

    const W = orig.naturalWidth;
    const H = orig.naturalHeight;
    const minSize = Math.max(40, Math.round(Math.min(W, H) * 0.08));
    const dx = pt.x - cropDrag.startPt.x;
    const dy = pt.y - cropDrag.startPt.y;
    const s = cropDrag.startRect;
    const ratio = getCropAspectRatio(cropRatioMode);

    if (cropDrag.mode === "move") {
      cropRect = {
        x: clamp(Math.round(s.x + dx), 0, W - s.w),
        y: clamp(Math.round(s.y + dy), 0, H - s.h),
        w: s.w,
        h: s.h
      };
      drawCropCanvas();
      return;
    }

    let nx = s.x;
    let ny = s.y;
    let nr = s.x + s.w;
    let nb = s.y + s.h;

    if (cropDrag.mode.includes("w")) nx = clamp(s.x + dx, 0, nr - minSize);
    if (cropDrag.mode.includes("e")) nr = clamp(s.x + s.w + dx, nx + minSize, W);
    if (cropDrag.mode.includes("n")) ny = clamp(s.y + dy, 0, nb - minSize);
    if (cropDrag.mode.includes("s")) nb = clamp(s.y + s.h + dy, ny + minSize, H);

    let nw = nr - nx;
    let nh = nb - ny;

    if (ratio) {
      if (cropDrag.mode === "n" || cropDrag.mode === "s") {
        nw = nh * ratio;
        const cx = s.x + s.w / 2;
        nx = clamp(cx - nw / 2, 0, W - nw);
        if (nw > W) {
          nw = W;
          nh = nw / ratio;
          nx = 0;
          if (cropDrag.mode === "n") ny = nb - nh;
          else nb = ny + nh;
        }
      } else {
        nh = nw / ratio;
        if (cropDrag.mode.includes("n")) {
          ny = nb - nh;
          if (ny < 0) {
            ny = 0;
            nh = nb;
            nw = nh * ratio;
            if (cropDrag.mode.includes("w")) nx = nr - nw;
          }
        } else {
          if (ny + nh > H) {
            nh = H - ny;
            nw = nh * ratio;
            if (cropDrag.mode.includes("w")) nx = nr - nw;
          }
        }
      }
    }

    cropRect = {
      x: clamp(Math.round(nx), 0, W - minSize),
      y: clamp(Math.round(ny), 0, H - minSize),
      w: clamp(Math.round(nw), minSize, W - Math.round(nx)),
      h: clamp(Math.round(nh), minSize, H - Math.round(ny))
    };
    drawCropCanvas();
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (!assets.originalPhoto || !cropRect) return;
    const pt = getCropPoint(e.clientX, e.clientY);
    const mode = hitTestCropHandle(pt);
    if (!mode) return;
    cropDrag = {
      pointerId: e.pointerId,
      mode,
      startPt: pt,
      startRect: { ...cropRect }
    };
    canvas.setPointerCapture(e.pointerId);
  });

  const endCropDrag = () => {
    cropDrag = null;
  };
  canvas.addEventListener("pointerup", endCropDrag);
  canvas.addEventListener("pointercancel", endCropDrag);

  for (const tab of els.cropRatios.querySelectorAll("[data-ratio]")) {
    tab.addEventListener("click", () => {
      cropRatioMode = tab.dataset.ratio;
      for (const t of els.cropRatios.querySelectorAll("[data-ratio]")) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      }
      fitCropRectToRatio(cropRatioMode);
      drawCropCanvas();
    });
  }

  els.openCropModal.addEventListener("click", () => {
    if (!assets.originalPhoto) return;
    if (!cropRect) {
      cropRect = {
        x: 0,
        y: 0,
        w: assets.originalPhoto.naturalWidth,
        h: assets.originalPhoto.naturalHeight
      };
    }
    els.cropModal.showModal();
    drawCropCanvas();
  });

  const closeCrop = () => els.cropModal.close();
  els.closeCropModal.addEventListener("click", closeCrop);
  els.cancelCrop.addEventListener("click", closeCrop);
  els.cropModal.addEventListener("click", (e) => {
    if (e.target === els.cropModal) closeCrop();
  });

  els.resetCrop.addEventListener("click", async () => {
    const orig = assets.originalPhoto;
    if (!orig) return;
    cropRect = { x: 0, y: 0, w: orig.naturalWidth, h: orig.naturalHeight };
    cropRatioMode = "free";
    for (const t of els.cropRatios.querySelectorAll("[data-ratio]")) {
      const active = t.dataset.ratio === "free";
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    }
    assets.photo = orig;
    if (currentCroppedBlobUrl) {
      URL.revokeObjectURL(currentCroppedBlobUrl);
      currentCroppedBlobUrl = null;
    }
    els.photoThumb.src = currentPhotoObjectUrl;
    els.photoMeta.textContent = `${currentPhotoName} (${orig.naturalWidth} × ${orig.naturalHeight})`;
    settings.photoX = 0;
    settings.photoY = 0;
    settings.photoZoom = 1;
    syncSettingsToDOM();
    drawCropCanvas();
    await generate();
  });

  els.applyCrop.addEventListener("click", async () => {
    const orig = assets.originalPhoto;
    if (!orig || !cropRect) return;
    const cw = Math.max(1, Math.round(cropRect.w));
    const ch = Math.max(1, Math.round(cropRect.h));
    const off = document.createElement("canvas");
    off.width = cw;
    off.height = ch;
    off.getContext("2d").drawImage(
      orig,
      Math.round(cropRect.x),
      Math.round(cropRect.y),
      cw,
      ch,
      0,
      0,
      cw,
      ch
    );
    const blob = await new Promise((resolve, reject) =>
      off.toBlob((b) => (b ? resolve(b) : reject(new Error("Không cắt được ảnh."))), "image/png")
    );
    off.width = 1;
    off.height = 1;

    if (currentCroppedBlobUrl) URL.revokeObjectURL(currentCroppedBlobUrl);
    currentCroppedBlobUrl = URL.createObjectURL(blob);
    assets.photo = await loadImage(currentCroppedBlobUrl);
    els.photoThumb.src = currentCroppedBlobUrl;
    els.photoMeta.textContent = `${currentPhotoName} · đã cắt (${cw} × ${ch})`;
    settings.photoX = 0;
    settings.photoY = 0;
    settings.photoZoom = 1;
    syncSettingsToDOM();
    els.cropModal.close();
    await generate();
  });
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

async function handleWallpaperFile(file) {
  if (!file) return;
  try {
    if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type)) {
      throw new Error("Chỉ hỗ trợ ảnh nền PNG, JPG, WebP hoặc AVIF.");
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      customWallpaperDataUrl = url;
      assets.customWallpaper = img;
      syncSettingsToDOM();
      await generate();
    } catch (err) {
      URL.revokeObjectURL(url);
      throw err;
    }
  } catch (err) {
    showNotice(err instanceof Error ? err.message : "Không đổi được hình nền chat.");
  }
}

function bindEvents() {
  // Popup Modals for Themes & Templates
  els.openThemeModal.addEventListener("click", () => {
    renderThemeModalCards();
    els.themeModal.showModal();
  });
  els.closeThemeModal.addEventListener("click", () => els.themeModal.close());
  els.themeModal.addEventListener("click", (e) => {
    if (e.target === els.themeModal) els.themeModal.close();
  });

  for (const tab of els.themeCategories.querySelectorAll("[data-cat]")) {
    tab.addEventListener("click", () => {
      activeThemeCategory = tab.dataset.cat;
      for (const t of els.themeCategories.querySelectorAll("[data-cat]")) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      }
      renderThemeModalCards();
    });
  }

  els.openTemplateModal.addEventListener("click", () => {
    renderTemplateModalCards();
    els.templateModal.showModal();
  });
  els.closeTemplateModal.addEventListener("click", () => els.templateModal.close());
  els.templateModal.addEventListener("click", (e) => {
    if (e.target === els.templateModal) els.templateModal.close();
  });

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
    assets.originalPhoto = null;
    cropRect = null;
    currentPhotoName = "";
    if (currentPhotoObjectUrl) {
      URL.revokeObjectURL(currentPhotoObjectUrl);
      currentPhotoObjectUrl = null;
    }
    if (currentCroppedBlobUrl) {
      URL.revokeObjectURL(currentCroppedBlobUrl);
      currentCroppedBlobUrl = null;
    }
    els.photoThumb.hidden = true;
    els.photoThumb.removeAttribute("src");
    els.photoPlaceholder.hidden = false;
    els.photoClear.hidden = true;
    els.openCropModal.hidden = true;
    els.photoStatus.textContent = "Chưa chọn ảnh";
    els.photoStatus.dataset.hasPhoto = "false";
    els.photoMeta.textContent = "Đang dùng nền mẫu dịu";
    generate();
  });

  els.photoRecenter.addEventListener("click", () => {
    settings.photoX = 0;
    settings.photoY = 0;
    settings.photoZoom = 1;
    settings.photoBrightness = 100;
    settings.photoContrast = 100;
    settings.photoSaturation = 100;
    syncSettingsToDOM();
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

  els.wallpaperUpload.addEventListener("change", (e) => {
    const file = e.currentTarget.files?.[0];
    if (file) handleWallpaperFile(file);
    e.currentTarget.value = "";
  });

  els.wallpaperDefault.addEventListener("click", () => {
    customWallpaperDataUrl = null;
    assets.customWallpaper = null;
    syncSettingsToDOM();
    generate();
  });

  els.script.addEventListener("input", scheduleGenerate);
  els.script.addEventListener("compositionend", scheduleGenerate);
  els.script.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      generate({ strict: true });
    }
  });

  for (const range of document.querySelectorAll("[data-range-for]")) {
    const key = range.dataset.rangeFor;
    const targetInput = $(`setting-${key}`);
    range.addEventListener("input", () => {
      if (targetInput) targetInput.value = range.value;
      settings[key] = Number(range.value);
      syncValueReadouts();
      renderLivePreviewFast();
      scheduleExportAfterDrag();
    });
  }

  for (const el of document.querySelectorAll("[data-setting]")) {
    el.addEventListener("input", scheduleGenerate);
    el.addEventListener("change", scheduleGenerate);
  }

  els.photoZoomOut.addEventListener("click", () => {
    settings.photoZoom = clamp(Math.round((settings.photoZoom - 0.08) * 100) / 100, 0.5, 3);
    syncSettingsToDOM();
    scheduleGenerate();
  });
  els.photoZoomIn.addEventListener("click", () => {
    settings.photoZoom = clamp(Math.round((settings.photoZoom + 0.08) * 100) / 100, 0.5, 3);
    syncSettingsToDOM();
    scheduleGenerate();
  });
  els.chatZoomOut.addEventListener("click", () => {
    settings.chatScale = clamp(Math.round((settings.chatScale - 0.04) * 100) / 100, 0.6, 1.2);
    syncSettingsToDOM();
    scheduleGenerate();
  });
  els.chatZoomIn.addEventListener("click", () => {
    settings.chatScale = clamp(Math.round((settings.chatScale + 0.04) * 100) / 100, 0.6, 1.2);
    syncSettingsToDOM();
    scheduleGenerate();
  });

  els.generateBtn.addEventListener("click", () => generate({ strict: true }));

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
    customWallpaperDataUrl = null;
    assets.customWallpaper = null;
    assets.avatar = await loadImage(DEFAULT_AVATAR_URL);
    syncSettingsToDOM();
    showNotice(null);
    generate();
  });

  bindPreviewDrag();
  bindCropEvents();
  bindStickerBar();
  exposeAIProtocol();
}

/* ======================== AI EMOTION TAGGING & AUTO STICKER SUGGESTION ======================== */

function normalizeVietnameseForMatch(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsTerm(normalizedText, term) {
  if (!term) return false;
  const t = term.toLowerCase();
  if (t.includes(" ")) {
    return normalizedText.includes(t);
  }
  const re = new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(t)}($|[^\\p{L}\\p{N}])`, "u");
  return re.test(normalizedText);
}

function findLatestTextMessageForSpeaker(messages, speaker) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg.speaker !== speaker) continue;
    if (parseImageStickerId(msg.text)) continue;
    if (isEmojiOnlyMessage(msg.text)) continue;
    return { text: msg.text, turnIndex: i, exactSpeaker: true };
  }
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (parseImageStickerId(msg.text)) continue;
    return { text: msg.text, turnIndex: i, exactSpeaker: false };
  }
  return { text: "", turnIndex: -1, exactSpeaker: false };
}

function analyzeMessageEmotions(text) {
  const raw = String(text ?? "");
  const norm = normalizeVietnameseForMatch(raw);
  const moodScores = {};
  const moodEvidence = {};

  for (const [moodId, def] of Object.entries(EMOTION_TAXONOMY)) {
    let score = 0;
    const hits = [];

    for (const emoji of def.emojis) {
      if (raw.includes(emoji)) {
        score += 6;
        hits.push(emoji);
      }
    }
    for (const phrase of def.phrases) {
      if (containsTerm(norm, phrase)) {
        score += 5;
        hits.push(phrase);
      }
    }
    for (const word of def.words) {
      if (containsTerm(norm, word)) {
        score += 2.5;
        hits.push(word);
      }
    }

    if (score > 0) {
      moodScores[moodId] = score;
      moodEvidence[moodId] = [...new Set(hits)];
    }
  }

  const detectedMoods = Object.entries(moodScores)
    .sort((a, b) => b[1] - a[1])
    .map(([id, score]) => ({
      id,
      label: EMOTION_TAXONOMY[id].label,
      score: Math.round(score * 10) / 10,
      hits: moodEvidence[id]
    }));

  return { moodScores, moodEvidence, detectedMoods, norm, raw };
}

function computeStickerSuggestionsForSpeaker(speaker = "Nữ", limit = 5, parsedMessages = null) {
  const normalizedSpeaker = speaker === "Nam" ? "Nam" : "Nữ";
  const messages = parsedMessages ?? parseScript(els.script.value, { strict: false });
  const latest = findLatestTextMessageForSpeaker(messages, normalizedSpeaker);
  const analysis = analyzeMessageEmotions(latest.text);

  const scored = [];
  for (const item of ALL_IMAGE_STICKERS.values()) {
    let score = 0;
    const matchedMoods = [];
    const matchedTerms = [];

    item.emotions.forEach((moodId, idx) => {
      const mScore = analysis.moodScores[moodId] ?? 0;
      if (mScore > 0) {
        const weight = idx === 0 ? 1.0 : idx === 1 ? 0.65 : 0.45;
        score += mScore * weight;
        matchedMoods.push(moodId);
        matchedTerms.push(...(analysis.moodEvidence[moodId] ?? []).slice(0, 2));
      }
    });

    for (const kw of item.keywords ?? []) {
      if (containsTerm(analysis.norm, kw)) {
        score += kw.includes(" ") ? 6.5 : 4;
        matchedTerms.push(kw);
      }
    }

    if (score === 0 && analysis.detectedMoods.length === 0) {
      // Friendly default when line has neutral wording
      if (["blob_love", "blob_blush_plead", "cuppy_love_mug", "f3d_cat_heart", "blob_blep_wink"].includes(item.id)) {
        score = 1;
      }
    }

    if (score > 0) {
      const uniqueTerms = [...new Set(matchedTerms)].slice(0, 4);
      const moodLabels = matchedMoods.map((m) => EMOTION_TAXONOMY[m]?.label).filter(Boolean);
      const reason = uniqueTerms.length
        ? `Khớp "${uniqueTerms.join(", ")}" (${moodLabels.join(" · ") || item.label})`
        : item.useWhen;
      scored.push({
        id: item.id,
        pack: item.pack,
        label: item.label,
        emotions: item.emotions,
        useWhen: item.useWhen,
        score: Math.round(score * 10) / 10,
        matchedMoods,
        matchedTerms: uniqueTerms,
        reason
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  // Pick top `limit` with light pack diversity so top 5 feels rich (max 3 from one pack when strong alternatives exist)
  const picked = [];
  const packCounts = {};
  for (const cand of scored) {
    if (picked.length >= limit) break;
    const count = packCounts[cand.pack] ?? 0;
    if (count >= 3 && scored.some((alt) => !picked.includes(alt) && (packCounts[alt.pack] ?? 0) < 2 && alt.score >= cand.score * 0.65)) {
      continue;
    }
    picked.push(cand);
    packCounts[cand.pack] = count + 1;
  }
  for (const cand of scored) {
    if (picked.length >= limit) break;
    if (!picked.includes(cand)) picked.push(cand);
  }

  return {
    speaker: normalizedSpeaker,
    lastMessage: latest.text,
    lastMessageTurnIndex: latest.turnIndex,
    exactSpeakerMatch: latest.exactSpeaker,
    detectedMoods: analysis.detectedMoods.slice(0, 3),
    recommendations: picked
  };
}

function computeSmallStickerSuggestionsForSpeaker(speaker = "Nữ", limit = 6, parsedMessages = null) {
  const normalizedSpeaker = speaker === "Nam" ? "Nam" : "Nữ";
  const messages = parsedMessages ?? parseScript(els.script.value, { strict: false });
  const latest = findLatestTextMessageForSpeaker(messages, normalizedSpeaker);
  const analysis = analyzeMessageEmotions(latest.text);

  const scored = [];
  for (const item of INLINE_EMOJI_CATALOG) {
    let score = 0;
    const matchedMoods = [];
    const matchedTerms = [];

    item.emotions.forEach((moodId, idx) => {
      const mScore = analysis.moodScores[moodId] ?? 0;
      if (mScore > 0) {
        const weight = idx === 0 ? 1.0 : idx === 1 ? 0.65 : 0.45;
        score += mScore * weight;
        matchedMoods.push(moodId);
        matchedTerms.push(...(analysis.moodEvidence[moodId] ?? []).slice(0, 2));
      }
    });

    for (const kw of item.keywords ?? []) {
      if (containsTerm(analysis.norm, kw)) {
        score += kw.includes(" ") ? 6.5 : 4;
        matchedTerms.push(kw);
      }
    }

    if (score === 0 && analysis.detectedMoods.length === 0) {
      if (["🥰", "🥺", "❤️", "🫶", "🤭", "✨"].includes(item.emoji)) {
        score = 1;
      }
    }

    // Lightly de-prioritize an emoji that is already present in the speaker's latest line so suggestions offer fresh complementary small stickers first
    const alreadyInLine = Boolean(latest.text && latest.text.includes(item.emoji));
    if (alreadyInLine && score > 0) {
      score = Math.max(0.5, score * 0.55);
    }

    if (score > 0) {
      const uniqueTerms = [...new Set(matchedTerms)].slice(0, 4);
      const moodLabels = matchedMoods.map((m) => EMOTION_TAXONOMY[m]?.label).filter(Boolean);
      const reason = uniqueTerms.length
        ? `Khớp "${uniqueTerms.join(", ")}" (${moodLabels.join(" · ") || item.label})`
        : item.useWhen;
      scored.push({
        emoji: item.emoji,
        label: item.label,
        emotions: item.emotions,
        useWhen: item.useWhen,
        alreadyInLine,
        score: Math.round(score * 10) / 10,
        matchedMoods,
        matchedTerms: uniqueTerms,
        reason
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  return {
    mode: "small",
    speaker: normalizedSpeaker,
    lastMessage: latest.text,
    lastMessageTurnIndex: latest.turnIndex,
    exactSpeakerMatch: latest.exactSpeaker,
    detectedMoods: analysis.detectedMoods.slice(0, 3),
    recommendations: scored.slice(0, limit)
  };
}

function appendSmallEmojiToSpeakerLatestLine(emoji, speakerOverride) {
  const speaker = speakerOverride || els.stickerSpeakerSelect?.value || "Nữ";
  const lines = els.script.value.split(/\r?\n/);
  const speakerPrefixRe = speaker === "Nam"
    ? /^\s*(?:nam|anh|trai|boy|bf|bạn\s*trai)\s*[:：\-]/i
    : /^\s*(?:nữ|nu|em|gái|gai|girl|gf|bạn\s*gái)\s*[:：\-]/i;

  let targetIdx = -1;
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].trim();
    if (!line || !speakerPrefixRe.test(line)) continue;
    const content = line.replace(/^[^:：\-]+[:：\-]\s*/, "").trim();
    if (!content || parseImageStickerId(content)) continue;
    targetIdx = i;
    break;
  }

  if (targetIdx >= 0) {
    lines[targetIdx] = `${lines[targetIdx].replace(/\s+$/g, "")} ${emoji}`;
    els.script.value = lines.join("\n");
    updateScriptCount();
    scheduleGenerate();
  } else {
    insertEmojiAtCursor(emoji);
  }
}

let latestSuggestionsSnapshot = null;

function updateAxStatusSummary() {
  if (!els.aiAxStatus) return;
  const ds = els.resultStage?.dataset ?? {};
  const stateLabel = ds.state === "ready" ? "Sẵn sàng" : ds.state === "generating" ? "Đang vẽ" : "Chờ";
  const photoLabel = assets.photo ? (currentCroppedBlobUrl ? "Đã tải (đã cắt)" : "Đã tải") : "Nền mẫu";
  const themeLabel = THEMES[settings.theme]?.label ?? settings.theme;
  const tplLabel = TEMPLATES[settings.template]?.label ?? settings.template;
  const nuSmall = latestSuggestionsSnapshot?.bySpeaker?.["Nữ"]?.smallRecommendations?.slice(0, 4).map((r) => r.emoji).join(" ") ?? "";
  const namSmall = latestSuggestionsSnapshot?.bySpeaker?.["Nam"]?.smallRecommendations?.slice(0, 4).map((r) => r.emoji).join(" ") ?? "";
  const msgCount = ds.messageCount || els.scriptCount?.textContent || "0";

  els.aiAxStatus.textContent =
    `Trạng thái Mèo Con Studio: ${stateLabel} | Ảnh: ${photoLabel} | ${msgCount} tin | Chủ đề: ${themeLabel} (${settings.theme}) | Template: ${tplLabel} (${settings.template}) | Khung chat: ${ds.chatTopPct ?? settings.chatTopPercent}% (${settings.chatScale}×) | Cỡ chữ: ${ds.fontSize ?? settings.fontSize}px | Sáng ảnh: ${settings.photoBrightness}% | Chế độ gợi ý: ${activeSuggestionMode === "small" ? "Nhỏ (trong câu)" : "To (tin riêng)"} | Gợi ý nhỏ Nữ: ${nuSmall} | Gợi ý nhỏ Nam: ${namSmall}`;
}

function updateStickerSuggestions(parsedMessages = null) {
  if (!els.stickerSuggestions || !els.stickerSuggestList) return;
  const msgs = parsedMessages ?? parseScript(els.script.value, { strict: false });
  const activeSpeaker = els.stickerSpeakerSelect?.value === "Nam" ? "Nam" : "Nữ";

  const smallNu = computeSmallStickerSuggestionsForSpeaker("Nữ", 6, msgs);
  const smallNam = computeSmallStickerSuggestionsForSpeaker("Nam", 6, msgs);
  const bigNu = computeStickerSuggestionsForSpeaker("Nữ", 5, msgs);
  const bigNam = computeStickerSuggestionsForSpeaker("Nam", 5, msgs);

  latestSuggestionsSnapshot = {
    protocol: "meo-con-studio-sticker-suggest/1.1",
    defaultSuggestionMode: "small",
    activeMode: activeSuggestionMode,
    activeSpeaker,
    rule: "By default only SMALL inline stickers are suggested based on each speaker's own most recent non-sticker text message. Big standalone stickers are opt-in.",
    bySpeaker: {
      "Nữ": {
        speaker: "Nữ",
        lastMessage: smallNu.lastMessage,
        lastMessageTurnIndex: smallNu.lastMessageTurnIndex,
        detectedMoods: smallNu.detectedMoods,
        smallRecommendations: smallNu.recommendations,
        bigRecommendations: bigNu.recommendations
      },
      "Nam": {
        speaker: "Nam",
        lastMessage: smallNam.lastMessage,
        lastMessageTurnIndex: smallNam.lastMessageTurnIndex,
        detectedMoods: smallNam.detectedMoods,
        smallRecommendations: smallNam.recommendations,
        bigRecommendations: bigNam.recommendations
      }
    }
  };

  // 1. Live JSON-LD payload for BOTH speakers (small default + big opt-in)
  if (els.aiStickerSuggestionsJson) {
    els.aiStickerSuggestionsJson.textContent = JSON.stringify(latestSuggestionsSnapshot);
  }

  const activeSmall = activeSpeaker === "Nam" ? smallNam : smallNu;
  const activeBig = activeSpeaker === "Nam" ? bigNam : bigNu;
  const isSmall = activeSuggestionMode !== "big";

  // 2. Live DOM telemetry on #sticker-suggestions
  const ds = els.stickerSuggestions.dataset;
  ds.aiMode = isSmall ? "small" : "big";
  ds.aiSpeaker = activeSpeaker;
  ds.aiSourceMessage = activeSmall.lastMessage;
  ds.aiDetectedMoods = activeSmall.detectedMoods.map((m) => m.id).join(",");
  ds.aiRecommendedSmall = activeSmall.recommendations.map((r) => r.emoji).join(",");
  ds.aiRecommendedIds = activeBig.recommendations.map((r) => r.id).join(",");

  // Sync mode toggle buttons
  if (els.stickerSuggestMode) {
    for (const b of els.stickerSuggestMode.querySelectorAll("[data-suggest-mode]")) {
      const on = b.dataset.suggestMode === (isSmall ? "small" : "big");
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    }
  }

  // 3. Render visual strip for human + Antigravity + CUA Driver
  els.stickerSuggestTitle.textContent = isSmall
    ? `✨ Gợi ý sticker nhỏ cho ${activeSpeaker}`
    : `✨ Gợi ý sticker to (tin riêng) cho ${activeSpeaker}`;

  els.stickerSuggestMoods.replaceChildren();
  const moodList = activeSmall.detectedMoods.length
    ? activeSmall.detectedMoods.slice(0, 2)
    : [{ id: "love", label: "Ngọt ngào" }];
  for (const m of moodList) {
    const chip = document.createElement("span");
    chip.className = "mood-chip";
    chip.dataset.aiMood = m.id;
    chip.textContent = m.label;
    els.stickerSuggestMoods.append(chip);
  }

  els.stickerSuggestQuote.textContent = activeSmall.lastMessage
    ? `“${activeSmall.lastMessage}”`
    : `Chưa có tin chữ của ${activeSpeaker}`;

  els.stickerSuggestList.classList.toggle("small-mode", isSmall);
  els.stickerSuggestList.replaceChildren();
  const frag = document.createDocumentFragment();

  if (isSmall) {
    activeSmall.recommendations.forEach((rec, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn suggested-small-sticker";
      btn.dataset.insertEmoji = rec.emoji;
      btn.dataset.aiAction = "insert-recommended-small-sticker";
      btn.dataset.aiRecommendedRank = String(idx + 1);
      btn.dataset.aiMatchScore = String(rec.score);
      btn.dataset.aiEmotions = rec.emotions.join(",");
      btn.dataset.aiMatchReason = rec.reason;
      btn.dataset.aiUseWhen = rec.useWhen;
      btn.setAttribute("aria-label", `Gợi ý nhỏ #${idx + 1} cho ${activeSpeaker}: ${rec.emoji} ${rec.label}`);
      btn.setAttribute("aria-description", `Chèn sticker nhỏ ${rec.emoji} vào cuối tin gần nhất của ${activeSpeaker}. ${rec.reason}`);
      btn.title = `#${idx + 1} · ${rec.emoji} ${rec.label} — Bấm để chèn cuối câu gần nhất của ${activeSpeaker} (${rec.reason})`;

      const badge = document.createElement("span");
      badge.className = "suggest-rank-badge";
      badge.textContent = `#${idx + 1}`;

      const emo = document.createElement("span");
      emo.className = "small-emo";
      emo.textContent = rec.emoji;

      const lbl = document.createElement("small");
      lbl.textContent = rec.label;

      btn.append(badge, emo, lbl);
      btn.addEventListener("click", () => appendSmallEmojiToSpeakerLatestLine(rec.emoji, activeSpeaker));
      frag.append(btn);
    });
  } else {
    activeBig.recommendations.forEach((rec, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn suggested-sticker";
      btn.dataset.insertImageSticker = rec.id;
      btn.dataset.aiAction = "insert-recommended-sticker";
      btn.dataset.aiRecommendedRank = String(idx + 1);
      btn.dataset.aiMatchScore = String(rec.score);
      btn.dataset.aiEmotions = rec.emotions.join(",");
      btn.dataset.aiMatchReason = rec.reason;
      btn.dataset.aiUseWhen = rec.useWhen;
      btn.setAttribute("aria-label", `Gợi ý to #${idx + 1} cho ${activeSpeaker}: ${rec.label} (${rec.id})`);
      btn.setAttribute("aria-description", `Gửi riêng 1 tin nhắn sticker to ${rec.label} cho ${activeSpeaker}. ${rec.reason}`);
      btn.title = `#${idx + 1} · ${rec.label} — ${rec.reason}`;

      const badge = document.createElement("span");
      badge.className = "suggest-rank-badge";
      badge.textContent = `#${idx + 1}`;

      const img = document.createElement("img");
      img.src = `./assets/stickers/${rec.id}.webp?v=2`;
      img.alt = rec.label;

      const lbl = document.createElement("small");
      lbl.textContent = rec.label;

      btn.append(badge, img, lbl);
      btn.addEventListener("click", () => appendImageStickerTurn(rec.id, activeSpeaker));
      frag.append(btn);
    });
  }

  els.stickerSuggestList.append(frag);
  updateAxStatusSummary();
}

/* ======================== WINDOWS EMOJI & STICKER BAR ======================== */

function insertEmojiAtCursor(emoji) {
  const target = lastFocusedTextTarget || els.script;
  const start = target.selectionStart ?? target.value.length;
  const end = target.selectionEnd ?? target.value.length;
  const before = target.value.slice(0, start);
  const after = target.value.slice(end);
  target.value = before + emoji + after;
  const nextPos = start + emoji.length;
  target.focus();
  try {
    target.setSelectionRange(nextPos, nextPos);
  } catch {
    // Some input types don't support setSelectionRange
  }
  scheduleGenerate();
}

async function appendImageStickerTurn(stickerId, speakerOverride) {
  if (!ALL_IMAGE_STICKERS.has(stickerId)) return;
  const speaker = speakerOverride || els.stickerSpeakerSelect.value || "Nữ";
  const current = els.script.value.replace(/\s+$/g, "");
  const token = `${speaker}: [sticker:${stickerId}]`;
  els.script.value = current ? `${current}\n${token}` : token;
  els.script.scrollTop = els.script.scrollHeight;
  updateScriptCount();
  await loadStickerImage(stickerId);
  await generate({ strict: false, silent: true });
}

function renderStickerBar() {
  const isEmoji = activeStickerTab === "emoji";
  els.stickerGrid.classList.toggle("image-mode", !isEmoji);
  els.stickerGrid.replaceChildren();

  const frag = document.createDocumentFragment();

  if (isEmoji) {
    for (const item of INLINE_EMOJI_CATALOG) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn";
      btn.dataset.insertEmoji = item.emoji;
      btn.dataset.aiAction = "insert-emoji";
      btn.dataset.aiEmotions = item.emotions.join(",");
      btn.dataset.aiKeywords = item.keywords.join(",");
      btn.dataset.aiUseWhen = item.useWhen;
      btn.setAttribute("aria-label", `Chèn sticker nhỏ ${item.emoji} ${item.label}`);
      btn.setAttribute("aria-description", item.useWhen);
      btn.title = `${item.emoji} ${item.label} — ${item.useWhen}`;
      btn.textContent = item.emoji;
      btn.addEventListener("click", () => insertEmojiAtCursor(item.emoji));
      frag.append(btn);
    }
  } else {
    const items = IMAGE_STICKER_PACKS[activeStickerTab] ?? IMAGE_STICKER_PACKS.blob;
    for (const item of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-btn image-sticker";
      btn.dataset.insertImageSticker = item.id;
      btn.dataset.aiAction = "insert-image-sticker-turn";
      btn.dataset.aiEmotions = (item.emotions ?? []).join(",");
      btn.dataset.aiKeywords = (item.keywords ?? []).join(",");
      btn.dataset.aiUseWhen = item.useWhen ?? "";
      btn.setAttribute("aria-label", `Gửi riêng sticker to: ${item.label} (${item.id})`);
      btn.setAttribute("aria-description", `${item.useWhen || item.label} · Cảm xúc: ${(item.emotions ?? []).join(", ")}`);
      btn.title = `${item.label} — ${item.useWhen || "Gửi riêng 1 tin nhắn sticker"}`;
      const img = document.createElement("img");
      img.src = `./assets/stickers/${item.id}.webp?v=2`;
      img.alt = item.label;
      img.loading = "lazy";
      const lbl = document.createElement("small");
      lbl.textContent = item.label;
      btn.append(img, lbl);
      btn.addEventListener("click", () => appendImageStickerTurn(item.id));
      frag.append(btn);
    }
  }

  els.stickerGrid.append(frag);
}

function bindStickerBar() {
  for (const field of [els.script, $("setting-receiverName"), $("setting-polaroidCaption")]) {
    if (!field) continue;
    field.addEventListener("focus", () => {
      lastFocusedTextTarget = field;
    });
  }

  els.stickerSpeakerSelect.addEventListener("change", () => {
    updateStickerSuggestions();
  });

  if (els.stickerSuggestMode) {
    for (const modeBtn of els.stickerSuggestMode.querySelectorAll("[data-suggest-mode]")) {
      modeBtn.addEventListener("click", () => {
        activeSuggestionMode = modeBtn.dataset.suggestMode === "big" ? "big" : "small";
        updateStickerSuggestions();
      });
    }
  }

  for (const tab of els.stickerTabs.querySelectorAll("[data-stk-tab]")) {
    tab.addEventListener("click", () => {
      activeStickerTab = tab.dataset.stkTab;
      for (const t of els.stickerTabs.querySelectorAll("[data-stk-tab]")) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      }
      renderStickerBar();
    });
  }

  renderStickerBar();
  updateStickerSuggestions();
}

/* ======================== AI AGENT PROTOCOL BRIDGE (ANTIGRAVITY + CUA DRIVER) ======================== */

function exposeAIProtocol() {
  window.MeoConStudioAI = {
    protocol: "meo-con-studio-ai/1.2",
    supportedDrivers: ["antigravity-browser-subagent", "cua-driver-axtree", "cua-driver-cdp"],
    getManifest() {
      const node = $("ai-agent-manifest");
      return node ? JSON.parse(node.textContent) : null;
    },
    getCuaDriverMap() {
      const manifest = this.getManifest();
      return {
        axStatusText: els.aiAxStatus?.textContent ?? "",
        guide: manifest?.cuaDriverGuide ?? null
      };
    },
    getState() {
      return {
        settings: { ...settings },
        script: els.script.value,
        hasPhoto: Boolean(assets.photo),
        isPhotoCropped: Boolean(currentCroppedBlobUrl),
        cardRect: { ...lastCardRect },
        telemetry: { ...els.resultStage.dataset },
        axStatus: els.aiAxStatus?.textContent ?? "",
        suggestionMode: activeSuggestionMode,
        stickerSuggestions: latestSuggestionsSnapshot ?? this.suggestStickersForAllSpeakers()
      };
    },
    async setTheme(themeId) {
      if (!(themeId in THEMES)) throw new Error(`Unknown theme: ${themeId}`);
      applyTheme(themeId);
      return this.getState();
    },
    async setTemplate(templateId) {
      if (!(templateId in TEMPLATES)) throw new Error(`Unknown template: ${templateId}`);
      applyTemplate(templateId);
      return this.getState();
    },
    async applySettings(patch = {}) {
      for (const [k, v] of Object.entries(patch)) {
        if (k === "theme" && v in THEMES) {
          applyTheme(v);
        } else if (k === "template" && v in TEMPLATES) {
          applyTemplate(v);
        } else if (k in DEFAULT_SETTINGS) {
          settings[k] = v;
        }
      }
      syncSettingsToDOM();
      await generate({ strict: false, silent: true });
      return this.getState();
    },
    async setScript(text) {
      els.script.value = String(text ?? "");
      updateScriptCount();
      await generate({ strict: false, silent: true });
      return this.getState();
    },
    setSuggestionMode(mode = "small") {
      activeSuggestionMode = mode === "big" ? "big" : "small";
      updateStickerSuggestions();
      return this.getState();
    },
    insertEmoji(emoji) {
      insertEmojiAtCursor(emoji);
    },
    async insertImageSticker(stickerId, speaker = "Nữ") {
      await appendImageStickerTurn(stickerId, speaker);
      return this.getState();
    },
    suggestStickersForSpeaker(speaker = "Nữ", options = {}) {
      const mode = typeof options === "number" ? "small" : (options.mode ?? "small");
      const limit = typeof options === "number" ? options : (options.limit ?? (mode === "big" ? 5 : 6));
      return mode === "big"
        ? computeStickerSuggestionsForSpeaker(speaker, limit)
        : computeSmallStickerSuggestionsForSpeaker(speaker, limit);
    },
    suggestStickersForAllSpeakers(options = {}) {
      return {
        "Nữ": this.suggestStickersForSpeaker("Nữ", options),
        "Nam": this.suggestStickersForSpeaker("Nam", options)
      };
    },
    async insertBestSmallStickerForSpeaker(speaker = "Nữ", rank = 0) {
      const result = computeSmallStickerSuggestionsForSpeaker(speaker, Math.max(6, rank + 1));
      const chosen = result.recommendations[rank] ?? result.recommendations[0];
      if (!chosen) return null;
      appendSmallEmojiToSpeakerLatestLine(chosen.emoji, result.speaker);
      await generate({ strict: false, silent: true });
      return { mode: "small", chosen, suggestionContext: result, state: this.getState() };
    },
    async insertBestBigStickerForSpeaker(speaker = "Nữ", rank = 0) {
      const result = computeStickerSuggestionsForSpeaker(speaker, Math.max(5, rank + 1));
      const chosen = result.recommendations[rank] ?? result.recommendations[0];
      if (!chosen) return null;
      await appendImageStickerTurn(chosen.id, result.speaker);
      return { mode: "big", chosen, suggestionContext: result, state: this.getState() };
    },
    async insertBestStickerForSpeaker(speaker = "Nữ", rank = 0, mode = "small") {
      return mode === "big"
        ? this.insertBestBigStickerForSpeaker(speaker, rank)
        : this.insertBestSmallStickerForSpeaker(speaker, rank);
    },
    listEmotionTaxonomy() {
      return EMOTION_TAXONOMY;
    },
    listStickers(filter = {}) {
      if (filter.mode === "small") {
        return INLINE_EMOJI_CATALOG.filter((item) => !filter.emotion || item.emotions.includes(filter.emotion));
      }
      const all = [...ALL_IMAGE_STICKERS.values()];
      return all.filter((item) => {
        if (filter.pack && item.pack !== filter.pack) return false;
        if (filter.emotion && !(item.emotions ?? []).includes(filter.emotion)) return false;
        return true;
      });
    }
  };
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
    assets.loveWallpaper = wallpaper;
    assets.avatar = avatar;
    await generate();
  } catch (err) {
    showNotice(err instanceof Error ? err.message : "Không tải được asset gốc.");
  }
}

init();
