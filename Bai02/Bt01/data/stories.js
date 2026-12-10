export const CATEGORIES = [
  'Tất cả',
  'Tiên hiệp',
  'Kiếm hiệp',
  'Ngôn tình',
  'Truyện ma',
  'Huyền huyễn',
];

export const COVER_IMAGES = {
  tutien: require('../assets/cover_tutien.jpg'),
  kiemhiep: require('../assets/cover_kiemhiep.jpg'),
  hero: require('../assets/ai_hero_headphones.jpg'),
};

export const TOP_SOURCES = [
  { id: 'src1', rank: 1, name: 'wikicv.org', tag: 'Tiên hiệp', color: '#eab308', icon: 'W' },
  { id: 'src2', rank: 2, name: 'truyendich', tag: 'Kiếm hiệp', color: '#3b82f6', icon: '📖' },
  { id: 'src3', rank: 3, name: 'metruyen', tag: 'Huyền huyễn', color: '#f97316', icon: '📚' },
  { id: 'src4', rank: 4, name: 'wattpad', tag: 'Ngôn tình', color: '#ef4444', icon: 'W' },
];

export const CATEGORY_THEMES = {
  'Tiên hiệp': { accent: '#fbbf24', badgeBg: '#78350f' },
  'Kiếm hiệp': { accent: '#fb7185', badgeBg: '#881337' },
  'Ngôn tình': { accent: '#f472b6', badgeBg: '#831843' },
  'Truyện ma': { accent: '#a78bfa', badgeBg: '#4c1d95' },
  'Huyền huyễn': { accent: '#38bdf8', badgeBg: '#0c4a6e' },
};

export const formatTime = (totalSeconds = 0) => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const extractYouTubeId = (url = '') => {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|[?&]v=)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

export const getYouTubeThumbnail = (url = '') => {
  const videoId = extractYouTubeId(url);
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
};

export const resolveStoryCover = (story) => {
  if (story?.coverUri && story.coverUri.trim().startsWith('http')) {
    return { uri: story.coverUri.trim() };
  }
  return COVER_IMAGES[story?.coverKey] || COVER_IMAGES.tutien;
};

export const STORIES = [
  {
    id: 's1',
    title: 'Tiệt Hồ — Ta Chỉ Muốn Tu Tiên',
    author: 'Mạc Mặc',
    narrator: 'AI Voice · Minh Hoàng',
    category: 'Tiên hiệp',
    rating: '4.9',
    listens: '185K',
    coverKey: 'tutien',
    chapters: [
      {
        id: 'c1',
        title: 'Chương 1: Cướp dâu giữa đêm trăng',
        duration: 420,
        excerpt:
          'Ánh trăng bàng bạc rọi xuống đỉnh Thanh Vân, tiếng sáo trúc khẽ vang giữa tầng mây. Thiếu niên áo đen đứng trên vách đá, ánh mắt sắc lạnh nhìn về phía sơn môn...',
      },
      {
        id: 'c2',
        title: 'Chương 2: Cổ Kiếm Xuất Thế',
        duration: 485,
        excerpt:
          'Ngay khoảnh khắc ấn quyết hoàn thành, thanh cổ kiếm phủ đầy rêu xanh bỗng rung lên bần bật, phát ra tiếng ngân vang chấn động cả dãy núi...',
      },
    ],
  },
  {
    id: 's2',
    title: 'Vô Căn Chi Đạo',
    author: 'Lăng Thiên',
    narrator: 'AI Voice · Bảo An',
    category: 'Huyền huyễn',
    rating: '4.9',
    listens: '142K',
    coverKey: 'kiemhiep',
    chapters: [
      {
        id: 'c1',
        title: 'Chương 1: Gia Tộc Ruồng Bỏ',
        duration: 390,
        excerpt:
          'Bị gia tộc ruồng bỏ vì sinh ra không có căn cốt, thiếu niên yếu ớt bước vào cấm địa sương mù mang theo ngọn đèn lồng đỏ rực...',
      },
      {
        id: 'c2',
        title: 'Chương 2: Công Pháp Cấm Kỵ',
        duration: 440,
        excerpt:
          'Giữa tàn tích cổ thành, từng dòng chữ vàng kim chậm rãi hiện lên trong tâm trí, mở ra con đường nghịch thiên cải mệnh...',
      },
    ],
  },
  {
    id: 's3',
    title: 'Cô Kiếm Độc Hành',
    author: 'Cổ Phong',
    narrator: 'AI Voice · Đình Duy',
    category: 'Kiếm hiệp',
    rating: '4.8',
    listens: '98K',
    coverKey: 'kiemhiep',
    chapters: [
      {
        id: 'c1',
        title: 'Chương 1: Tửu Quán Đêm Mưa',
        duration: 360,
        excerpt:
          'Mưa thu rơi lả tả trên mái ngói rêu phong. Vị khách khoác áo tơi đen đặt thanh trường kiếm lên bàn gỗ, gọi một vò rượu nóng...',
      },
      {
        id: 'c2',
        title: 'Chương 2: Nhất Kiếm Đoạn Giang',
        duration: 430,
        excerpt:
          'Ánh kiếm lóe lên nhanh như chớp, xé đôi màn mưa trước cửa thành cổ...',
      },
    ],
  },
  {
    id: 's4',
    title: 'Ánh Trăng Phủ Cổ Trấn',
    author: 'Hà Vy',
    narrator: 'AI Voice · Thảo Nguyên',
    category: 'Ngôn tình',
    rating: '4.8',
    listens: '112K',
    coverKey: 'tutien',
    chapters: [
      {
        id: 'c1',
        title: 'Chương 1: Lầu Các Bên Hồ',
        duration: 345,
        excerpt:
          'Ánh đèn lồng vàng ấm hắt xuống mặt hồ tĩnh lặng, nơi hai người hẹn ước sẽ gặp lại sau mười năm cách biệt...',
      },
    ],
  },
  {
    id: 's5',
    title: 'Ngọn Đèn Dưới Hầm Cổ',
    author: 'Trần Nhật Minh',
    narrator: 'AI Voice · Trầm Kha',
    category: 'Truyện ma',
    rating: '4.7',
    listens: '91K',
    coverKey: 'kiemhiep',
    chapters: [
      {
        id: 'c1',
        title: 'Chương 1: Tiếng Bước Chân Lúc 0 Giờ',
        duration: 375,
        excerpt:
          'Ngọn đèn lồng đỏ trên vách đá khẽ đung đưa dù trời không một gợn gió. Từ sâu trong pháo đài cổ vang lên tiếng chuông đồng trầm đục...',
      },
    ],
  },
];
