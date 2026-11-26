/**
 * Design tokens.
 * Light-first "azure" look: crisp white cards floating on a pale blue canvas, soft blue-tinted
 * shadows, tighter corner radii and a warm amber accent for ratings and highlights.
 * A navy dark mode is provided; hero surfaces stay brand blue in both modes.
 */
import '@/global.css';

import { Platform } from 'react-native';

const palette = {
  blue50: '#EFF5FF',
  blue100: '#DBE8FF',
  blue200: '#BBD3FF',
  blue300: '#8DB4FF',
  blue400: '#5B8EFF',
  blue500: '#2F6BFF',
  blue600: '#1F55E0',
  blue700: '#1A44B8',
  blue800: '#16368F',
  navy900: '#0A1630',
  navy950: '#060E20',
  sun: '#FFB020',
  sunSoft: '#FFF3D6',
  white: '#FFFFFF',
  danger: '#E5484D',
  success: '#1FA463',
  warning: '#D98A00',
} as const;

export const Colors = {
  // Brand constants (theme independent)
  primary: palette.blue600,
  primaryDark: palette.blue800,
  primaryTint: palette.blue100,
  sun: palette.sun,
  palette,

  // Hero surfaces stay brand blue in both modes
  hero: palette.blue600,
  heroDeep: palette.blue800,
  heroGlow: palette.blue400,
  heroText: '#FFFFFF',
  heroMuted: 'rgba(255,255,255,0.78)',
  heroChip: 'rgba(255,255,255,0.18)',

  light: {
    text: '#0B1B3A',
    textSecondary: '#5B6B8C',
    background: '#F4F7FD',
    paper: '#F4F7FD',
    card: '#FFFFFF',
    cardAlt: '#EAF0FC',
    backgroundElement: '#EAF0FC',
    backgroundSelected: '#DBE6FA',
    line: '#E2E9F6',
    tint: '#DBE8FF',
    inkSoft: '#97A5C2',
    accent: '#1F55E0',
    accentSurface: '#E8F0FF',
    accentText: '#1A44B8',
    cta: '#1F55E0',
    ctaText: '#FFFFFF',
    controlOff: '#CBD5EA',
    controlThumb: '#FFFFFF',
    danger: '#E5484D',
    success: '#1FA463',
    warning: '#D98A00',
    overlay: 'rgba(10,22,48,0.5)',
  },
  dark: {
    text: '#EEF3FF',
    textSecondary: '#93A3C7',
    background: palette.navy950,
    paper: palette.navy950,
    card: '#0F1B38',
    cardAlt: '#15244A',
    backgroundElement: '#15244A',
    backgroundSelected: '#1B2D5C',
    line: '#1C2C54',
    tint: '#16295A',
    inkSoft: '#62749D',
    accent: '#7BA6FF',
    accentSurface: '#12234D',
    accentText: '#9DBEFF',
    cta: '#3D78FF',
    ctaText: '#FFFFFF',
    controlOff: '#2A3D6E',
    controlThumb: '#FFFFFF',
    danger: '#FF6B70',
    success: '#3DD68C',
    warning: '#FFC24D',
    overlay: 'rgba(0,0,0,0.62)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export type AppColors = typeof Colors.light | typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Squarer than a typical "pill" UI: soft rectangles for cards, buttons and inputs. */
export const Radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

/** Soft blue-tinted elevation used by cards in light mode. */
export const Shadow = {
  card: {
    shadowColor: '#1A3A8F',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  lifted: {
    shadowColor: '#1A3A8F',
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/** Bottom padding tab screens need so content clears the tab bar. */
export const TabBarSpace = 96;
