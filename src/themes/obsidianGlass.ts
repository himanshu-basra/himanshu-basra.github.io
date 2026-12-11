import type { ThemeTokens } from '../types/theme';

export const obsidianGlass: ThemeTokens = {
  id: 'obsidian-glass',
  name: 'Obsidian Glass',
  description: 'Pitch-black studio canvas with frosted #141414 glass cards and crisp 1px borders.',
  swatch: '#141414',
  colors: {
    bgCanvas: '#000000',
    bgNavbar: 'rgba(0, 0, 0, 0.72)',
    bgNavbarMobile: 'rgba(10, 10, 10, 0.94)',
    bgSurface: 'rgba(20, 20, 20, 0.72)',
    bgSurfaceElevated: '#141414',
    bgSurfaceHover: 'rgba(28, 28, 28, 0.84)',
    bgSubtle: 'rgba(12, 12, 12, 0.85)',
    bgControl: '#141414',
    bgControlHover: '#1f1f1f',

    borderDivider: 'rgba(255, 255, 255, 0.08)',
    borderSubtle: 'rgba(255, 255, 255, 0.1)',
    borderHover: 'rgba(255, 255, 255, 0.18)',
    borderStrong: 'rgba(255, 255, 255, 0.24)',

    textPrimary: '#f8fafc',
    textSecondary: '#e2e8f0',
    textMuted: '#a1a1aa',
    textDim: '#737373',

    canvasTextPrimary: '#ffffff',
    canvasTextSecondary: '#e5e5e5',
    canvasTextMuted: '#a3a3a3',
    canvasTextDim: '#737373',
    canvasAccent: '#38bdf8',
    canvasAccentSoft: '#7dd3fc',
    canvasAccentSurface: 'rgba(56, 189, 248, 0.12)',
    canvasAccentBorder: 'rgba(56, 189, 248, 0.32)',
    canvasControlBg: 'rgba(20, 20, 20, 0.82)',
    canvasControlHover: '#1f1f1f',
    canvasControlBorder: 'rgba(255, 255, 255, 0.1)',
    canvasCtaBg: '#ffffff',
    canvasCtaText: '#000000',
    canvasCtaBgHover: '#e5e5e5',
    canvasPositive: '#34d399',

    accent: '#38bdf8',
    accentSoft: '#7dd3fc',
    accentSurface: 'rgba(56, 189, 248, 0.12)',
    accentBorder: 'rgba(56, 189, 248, 0.3)',

    accentSecondary: '#38bdf8',
    accentSecondarySoft: '#7dd3fc',
    accentSecondarySurface: 'rgba(56, 189, 248, 0.12)',
    accentSecondaryBorder: 'rgba(56, 189, 248, 0.25)',

    ctaBg: '#ffffff',
    ctaText: '#000000',
    ctaBgHover: '#e5e5e5',

    positive: '#34d399',
    positiveSurface: 'rgba(16, 185, 129, 0.12)',
    positiveBorder: 'rgba(52, 211, 153, 0.24)',
    negative: '#fb7185',
    negativeSurface: 'rgba(244, 63, 94, 0.12)',
    negativeBorder: 'rgba(251, 113, 133, 0.24)',

    selectionBg: 'rgba(56, 189, 248, 0.28)',
    selectionText: '#e0f2fe',
  },
  effects: {
    gridLineColor: 'rgba(255, 255, 255, 0.035)',
    spotlightColor: 'rgba(56, 189, 248, 0.13)',
    cardShadow: '0 16px 36px -12px rgba(0, 0, 0, 0.75)',
    surfaceBackdropFilter: 'blur(14px)',
    eyebrowBg: 'transparent',
    eyebrowBorder: 'transparent',
    transition: 'all 200ms ease',
  },
  typography: {
    fontSans:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono:
      '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  radii: {
    card: '1rem',
    panel: '1.5rem',
    control: '0.5rem',
  },
};
