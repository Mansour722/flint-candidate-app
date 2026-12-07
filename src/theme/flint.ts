/**
 * Flint design tokens (from the Flint Design System, Oct 2026).
 * Keep every colour, font and radius in the app coming from here.
 */
export const colors = {
  brand: '#44386d', // Flint purple: buttons, icons, links
  brand80: '#44386dcc', // subtitles under headings
  brandLight: '#f6f5f8', // lavender-grey panel
  brandFocus: '#b8adde',
  ink: '#0f0e17', // headings, labels
  subtle: '#61656a', // body copy
  stone500: '#6f747c', // meta text
  stone400: '#8c929b', // inactive icons
  stone100: '#d3d7de', // input borders
  stone50: '#edeff2', // hairlines
  white: '#ffffff',
  blush: '#fff5f3', // warm panel
  cream: '#fbf5f2', // warm panel
  peach100: '#fee0db', // avatar fill
  sand100: '#f1e0d8',
  rose: '#bd535d', // SOS / errors
  roseSoft: '#f7dcdc',
  success: '#04804e',
  successBg: '#e6f6ef',
  warning: '#b0541c',
  warningBg: '#fdf5f0',
} as const;

export const fonts = {
  serif: 'STIXTwoText_400Regular',
  sans: 'SNPro_400Regular',
  sansMedium: 'SNPro_500Medium',
  sansSemiBold: 'SNPro_600SemiBold',
} as const;

export const radius = {
  sm: 8,
  input: 12,
  md: 16,
  card: 20,
  panel: 24,
  pill: 999,
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;
