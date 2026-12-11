import type { ThemeTokens } from '../types/theme';

export const tacticalSlate: ThemeTokens = {
  id: 'tactical-slate',
  name: 'Tactical Slate',
  description: 'Dark #090d16 slate canvas with #111827 cards, warm gold primary accents, and muted crimson highlights.',
  swatch: '#eab308',
  colors: {
    bgCanvas: '#090d16',
    bgNavbar: 'rgba(9, 13, 22, 0.85)',
    bgNavbarMobile: 'rgba(9, 13, 22, 0.96)',
    bgSurface: '#111827',
    bgSurfaceElevated: '#111827',
    bgSurfaceHover: '#162033',
    bgSubtle: '#0b101b',
    bgControl: '#172033',
    bgControlHover: '#1f2b42',

    borderDivider: 'rgba(148, 163, 184, 0.12)',
    borderSubtle: 'rgba(148, 163, 184, 0.16)',
    borderHover: 'rgba(234, 179, 8, 0.35)',
    borderStrong: 'rgba(148, 163, 184, 0.3)',

    textPrimary: '#f1f5f9',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    textDim: '#64748b',

    canvasTextPrimary: '#f1f5f9',
    canvasTextSecondary: '#cbd5e1',
    canvasTextMuted: '#94a3b8',
    canvasTextDim: '#64748b',
    canvasAccent: '#eab308',
    canvasAccentSoft: '#fde047',
    canvasAccentSurface: 'rgba(234, 179, 8, 0.12)',
    canvasAccentBorder: 'rgba(234, 179, 8, 0.32)',
    canvasControlBg: '#111827',
    canvasControlHover: '#1f2937',
    canvasControlBorder: 'rgba(148, 163, 184, 0.18)',
    canvasCtaBg: '#eab308',
    canvasCtaText: '#090d16',
    canvasCtaBgHover: '#facc15',
    canvasPositive: '#34d399',

    accent: '#eab308',
    accentSoft: '#fde047',
    accentSurface: 'rgba(234, 179, 8, 0.12)',
    accentBorder: 'rgba(234, 179, 8, 0.32)',

    accentSecondary: '#e11d48',
    accentSecondarySoft: '#fda4af',
    accentSecondarySurface: 'rgba(225, 29, 72, 0.12)',
    accentSecondaryBorder: 'rgba(225, 29, 72, 0.3)',

    ctaBg: '#eab308',
    ctaText: '#090d16',
    ctaBgHover: '#facc15',

    positive: '#34d399',
    positiveSurface: 'rgba(16, 185, 129, 0.1)',
    positiveBorder: 'rgba(52, 211, 153, 0.22)',
    negative: '#e11d48',
    negativeSurface: 'rgba(225, 29, 72, 0.12)',
    negativeBorder: 'rgba(225, 29, 72, 0.28)',

    selectionBg: 'rgba(234, 179, 8, 0.25)',
    selectionText: '#fef08a',
  },
  effects: {
    gridLineColor: 'rgba(148, 163, 184, 0.04)',
    spotlightColor: 'rgba(234, 179, 8, 0.09)',
    cardShadow: '0 12px 28px -10px rgba(2, 6, 23, 0.65)',
    surfaceBackdropFilter: 'none',
    eyebrowBg: 'rgba(234, 179, 8, 0.08)',
    eyebrowBorder: 'rgba(234, 179, 8, 0.26)',
    transition: 'all 180ms ease',
  },
  typography: {
    fontSans:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono:
      '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  radii: {
    card: '0.75rem',
    panel: '1rem',
    control: '0.375rem',
  },
};
