export const COLORS = {
  // Quiet Luxury Studio Storefront Palette
  canvas: '#F7F6F2',
  surface: '#FFFFFF',
  surfaceSoft: '#EFECE5',
  surfaceMuted: '#E7E3DA',
  surfaceDark: '#12151C',
  surfaceDarkElevated: '#1C212C',

  border: '#E6E2D8',
  borderStrong: '#D3CEC1',
  borderDark: '#2B3140',

  // Brand & Accents
  obsidian: '#111318',
  copper: '#C85A32',
  copperBright: '#DC6B42',
  copperSoft: '#FDF1EC',
  copperBorder: '#F5CFC0',

  emerald: '#059669',
  emeraldSoft: '#ECFDF5',
  emeraldBorder: '#A7F3D0',

  amber: '#D97706',
  amberSoft: '#FEF3C7',

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',

  ink: '#111318',
  inkSecondary: '#545B68',
  inkMuted: '#8D95A3',
  white: '#FFFFFF',
};

export const SHADOWS = {
  card: {
    shadowColor: '#111318',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 3,
  },
  elevated: {
    shadowColor: '#111318',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 22,
    elevation: 7,
  },
  hero: {
    shadowColor: '#12151C',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 26,
    elevation: 9,
  },
  floating: {
    shadowColor: '#111318',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 10,
  },
};

export const FREE_SHIPPING_THRESHOLD = 2000000;
export const STANDARD_SHIPPING_FEE = 35000;

export function formatCurrency(amount) {
  const safeValue = Math.max(0, Math.round(Number(amount) || 0));
  return safeValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫';
}
