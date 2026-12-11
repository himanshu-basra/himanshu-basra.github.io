import type { ThemeTokens } from '../types/theme';

export const starterTemplate: ThemeTokens = {
  id: 'obsidian-sky',
  name: 'Obsidian Sky',
  description: 'Minimal deep-zinc dark theme with subtle hairline borders and cool sky accents.',
  swatch: '#38bdf8',
  colors: {
    bgCanvas: '#09090b',
    bgNavbar: 'rgba(9, 9, 11, 0.8)',
    bgNavbarMobile: 'rgba(9, 9, 11, 0.95)',
    bgSurface: 'rgba(24, 24, 27, 0.4)',
    bgSurfaceElevated: 'rgba(24, 24, 27, 0.55)',
    bgSurfaceHover: 'rgba(24, 24, 27, 0.65)',
    bgSubtle: 'rgba(9, 9, 11, 0.7)',
    bgControl: 'rgba(24, 24, 27, 0.9)',
    bgControlHover: '#27272a',

    borderDivider: 'rgba(255, 255, 255, 0.06)',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.16)',
    borderStrong: 'rgba(255, 255, 255, 0.2)',

    textPrimary: '#f4f4f5',
    textSecondary: '#d4d4d8',
    textMuted: '#a1a1aa',
    textDim: '#71717a',

    canvasTextPrimary: '#f4f4f5',
    canvasTextSecondary: '#d4d4d8',
    canvasTextMuted: '#a1a1aa',
    canvasTextDim: '#71717a',
    canvasAccent: '#38bdf8',
    canvasAccentSoft: '#7dd3fc',
    canvasAccentSurface: 'rgba(14, 165, 233, 0.12)',
    canvasAccentBorder: 'rgba(56, 189, 248, 0.3)',
    canvasControlBg: 'rgba(24, 24, 27, 0.9)',
    canvasControlHover: '#27272a',
    canvasControlBorder: 'rgba(255, 255, 255, 0.1)',
    canvasCtaBg: '#f4f4f5',
    canvasCtaText: '#09090b',
    canvasCtaBgHover: '#ffffff',
    canvasPositive: '#34d399',

    accent: '#38bdf8',
    accentSoft: '#7dd3fc',
    accentSurface: 'rgba(14, 165, 233, 0.12)',
    accentBorder: 'rgba(56, 189, 248, 0.3)',

    accentSecondary: '#38bdf8',
    accentSecondarySoft: '#7dd3fc',
    accentSecondarySurface: 'rgba(14, 165, 233, 0.12)',
    accentSecondaryBorder: 'rgba(56, 189, 248, 0.25)',

    ctaBg: '#f4f4f5',
    ctaText: '#09090b',
    ctaBgHover: '#ffffff',

    positive: '#34d399',
    positiveSurface: 'rgba(16, 185, 129, 0.1)',
    positiveBorder: 'rgba(52, 211, 153, 0.2)',
    negative: '#fb7185',
    negativeSurface: 'rgba(244, 63, 94, 0.1)',
    negativeBorder: 'rgba(251, 113, 133, 0.2)',

    selectionBg: 'rgba(56, 189, 248, 0.25)',
    selectionText: '#bae6fd',
  },
  effects: {
    gridLineColor: 'rgba(255, 255, 255, 0.03)',
    spotlightColor: 'rgba(56, 189, 248, 0.11)',
    cardShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
    surfaceBackdropFilter: 'blur(4px)',
    eyebrowBg: 'transparent',
    eyebrowBorder: 'transparent',
    transition: 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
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
