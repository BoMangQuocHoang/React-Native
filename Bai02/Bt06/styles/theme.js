export const COLORS = {
  // Bảng màu Editorial Daylight Campus (Snow Alabaster + Deep Slate Navy + Multi-Subject Tokens)
  canvas: '#F5F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#EBEEF5',
  border: '#DDE3EE',

  navy: '#0F172A',
  navyMid: '#1E293B',

  ink: '#0F172A',
  inkSecondary: '#475569',
  inkMuted: '#64748B',

  // Bảng màu phân biệt từng môn học
  subjects: {
    indigo: { accent: '#4F46E5', softBg: '#EEF2FF', border: '#C7D2FE' },
    teal: { accent: '#0D9488', softBg: '#CCFBF1', border: '#99F6E4' },
    amber: { accent: '#D97706', softBg: '#FEF3C7', border: '#FDE68A' },
    rose: { accent: '#E11D48', softBg: '#FFE4E6', border: '#FECDD3' },
    emerald: { accent: '#059669', softBg: '#D1FAE5', border: '#A7F3D0' },
    violet: { accent: '#7C3AED', softBg: '#EDE9FE', border: '#DDD6FE' },
  },
};

export const SHADOWS = {
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 4,
  },
  hero: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 7,
  },
};
