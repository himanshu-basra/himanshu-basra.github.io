import type { ThemeTokens } from '../types/theme';

export const navyEditorial: ThemeTokens = {
  id: 'navy-editorial',
  name: 'Navy Editorial',
  description: 'Deep #192841 navy canvas paired with crisp #ffffff cards, #0f172a ink, and sharp 8px geometry.',
  swatch: '#2563eb',
  colors: {
    bgCanvas: '#192841',
    bgNavbar: 'rgba(25, 40, 65, 0.88)',
    bgNavbarMobile: 'rgba(25, 40, 65, 0.97)',
    bgSurface: '#ffffff',
    bgSurfaceElevated: '#ffffff',
    bgSurfaceHover: '#f8fafc',
    bgSubtle: '#f8fafc',
    bgControl: '#f1f5f9',
    bgControlHover: '#e2e8f0',

    borderDivider: '#e2e8f0',
    borderSubtle: '#e2e8f0',
    borderHover: '#cbd5e1',
    borderStrong: '#94a3b8',

    textPrimary: '#0f172a',
    textSecondary: '#1e293b',
    textMuted: '#475569',
    textDim: '#64748b',

    canvasTextPrimary: '#f8fafc',
    canvasTextSecondary: '#e2e8f0',
    canvasTextMuted: '#cbd5e1',
    canvasTextDim: '#94a3b8',
    canvasAccent: '#93c5fd',
    canvasAccentSoft: '#bfdbfe',
    canvasAccentSurface: 'rgba(37, 99, 235, 0.25)',
    canvasAccentBorder: 'rgba(147, 197, 253, 0.45)',
    canvasControlBg: 'rgba(255, 255, 255, 0.08)',
    canvasControlHover: 'rgba(255, 255, 255, 0.16)',
    canvasControlBorder: 'rgba(255, 255, 255, 0.18)',
    canvasCtaBg: '#ffffff',
    canvasCtaText: '#0f172a',
    canvasCtaBgHover: '#f1f5f9',
    canvasPositive: '#34d399',

    accent: '#2563eb',
    accentSoft: '#1d4ed8',
    accentSurface: 'rgba(37, 99, 235, 0.08)',
    accentBorder: 'rgba(37, 99, 235, 0.25)',

    accentSecondary: '#2563eb',
    accentSecondarySoft: '#1d4ed8',
    accentSecondarySurface: 'rgba(37, 99, 235, 0.08)',
    accentSecondaryBorder: 'rgba(37, 99, 235, 0.24)',

    ctaBg: '#2563eb',
    ctaText: '#ffffff',
    ctaBgHover: '#1d4ed8',

    positive: '#047857',
    positiveSurface: 'rgba(5, 150, 105, 0.09)',
    positiveBorder: 'rgba(5, 150, 105, 0.22)',
    negative: '#be123c',
    negativeSurface: 'rgba(225, 29, 72, 0.08)',
    negativeBorder: 'rgba(225, 29, 72, 0.22)',

    selectionBg: 'rgba(37, 99, 235, 0.25)',
    selectionText: '#ffffff',
  },
  effects: {
    gridLineColor: 'rgba(255, 255, 255, 0.04)',
    spotlightColor: 'rgba(37, 99, 235, 0.22)',
    cardShadow: '0 14px 32px -12px rgba(9, 17, 34, 0.35)',
    surfaceBackdropFilter: 'none',
    eyebrowBg: 'transparent',
    eyebrowBorder: 'transparent',
    transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
  typography: {
    fontSans:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono:
      '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  radii: {
    card: '8px',
    panel: '8px',
    control: '8px',
  },
};
