import type { ThemeTokens } from '../types/theme';

/**
 * Charcoal & Mint — the site's single active theme.
 *
 * Design tokens → ThemeColors fields:
 *   bgPrimary          #1c1e1d                    → bgCanvas, bgSubtle
 *   surfaceElevated    #242725                    → bgSurface, bgSurfaceElevated, bgSurfaceHover
 *   surfaceInteractive #2d312e                    → bgControl, canvasControlBg
 *   textPrimary        #f3f4f6                    → textPrimary, canvasTextPrimary
 *   textMuted          #9ca3af                    → textMuted, canvasTextMuted
 *   borderSubtle       rgba(126, 242, 157, 0.16)  → borderSubtle, canvasControlBorder
 *   accent             #7ef29d                    → accent, canvasAccent, ctaBg, canvasCtaBg, positive
 *   accentContrast     #111814                    → ctaText, canvasCtaText
 *   sansFont / monoFont                           → typography.fontSans / fontMono
 */
const BG_PRIMARY = '#1c1e1d';
const SURFACE_ELEVATED = '#242725';
const SURFACE_INTERACTIVE = '#2d312e';
const SURFACE_INTERACTIVE_HOVER = '#363b37';
const TEXT_PRIMARY = '#f3f4f6';
const TEXT_SECONDARY = '#d1d5db';
const TEXT_MUTED = '#9ca3af';
const TEXT_DIM = '#6b7280';
const BORDER_SUBTLE = 'rgba(126, 242, 157, 0.16)';
const ACCENT = '#7ef29d';
const ACCENT_SOFT = '#a7f7bd';
const ACCENT_SURFACE = 'rgba(126, 242, 157, 0.1)';
const ACCENT_BORDER = 'rgba(126, 242, 157, 0.35)';
const ACCENT_CONTRAST = '#111814';

export const CHARCOAL_MINT_THEME: ThemeTokens = {
  id: 'charcoal-mint',
  name: 'Charcoal Mint',
  description: 'Deep charcoal canvas with mint-green accents and mint-tinted hairline borders.',
  swatch: ACCENT,
  colors: {
    bgCanvas: BG_PRIMARY,
    bgNavbar: 'rgba(28, 30, 29, 0.85)',
    bgNavbarMobile: 'rgba(28, 30, 29, 0.97)',
    bgSurface: SURFACE_ELEVATED,
    bgSurfaceElevated: SURFACE_ELEVATED,
    bgSurfaceHover: SURFACE_ELEVATED,
    bgSubtle: BG_PRIMARY,
    bgControl: SURFACE_INTERACTIVE,
    bgControlHover: SURFACE_INTERACTIVE_HOVER,

    borderDivider: 'rgba(126, 242, 157, 0.08)',
    borderSubtle: BORDER_SUBTLE,
    borderHover: 'rgba(126, 242, 157, 0.45)',
    borderStrong: 'rgba(126, 242, 157, 0.35)',

    textPrimary: TEXT_PRIMARY,
    textSecondary: TEXT_SECONDARY,
    textMuted: TEXT_MUTED,
    textDim: TEXT_DIM,

    canvasTextPrimary: TEXT_PRIMARY,
    canvasTextSecondary: TEXT_SECONDARY,
    canvasTextMuted: TEXT_MUTED,
    canvasTextDim: TEXT_DIM,
    canvasAccent: ACCENT,
    canvasAccentSoft: ACCENT_SOFT,
    canvasAccentSurface: ACCENT_SURFACE,
    canvasAccentBorder: ACCENT_BORDER,
    canvasControlBg: SURFACE_INTERACTIVE,
    canvasControlHover: SURFACE_INTERACTIVE_HOVER,
    canvasControlBorder: BORDER_SUBTLE,
    canvasCtaBg: ACCENT,
    canvasCtaText: ACCENT_CONTRAST,
    canvasCtaBgHover: ACCENT_SOFT,
    canvasPositive: ACCENT,

    accent: ACCENT,
    accentSoft: ACCENT_SOFT,
    accentSurface: ACCENT_SURFACE,
    accentBorder: ACCENT_BORDER,

    accentSecondary: ACCENT,
    accentSecondarySoft: ACCENT_SOFT,
    accentSecondarySurface: ACCENT_SURFACE,
    accentSecondaryBorder: BORDER_SUBTLE,

    ctaBg: ACCENT,
    ctaText: ACCENT_CONTRAST,
    ctaBgHover: ACCENT_SOFT,

    positive: ACCENT,
    positiveSurface: ACCENT_SURFACE,
    positiveBorder: ACCENT_BORDER,
    // Kept as a muted rose so "dislikes" stays distinguishable from "likes".
    negative: '#f19a9a',
    negativeSurface: 'rgba(241, 154, 154, 0.1)',
    negativeBorder: 'rgba(241, 154, 154, 0.3)',

    selectionBg: 'rgba(126, 242, 157, 0.3)',
    selectionText: TEXT_PRIMARY,
  },
  effects: {
    gridLineColor: 'rgba(126, 242, 157, 0.03)',
    spotlightColor: 'rgba(126, 242, 157, 0.08)',
    cardShadow: '0 8px 24px -12px rgba(0, 0, 0, 0.5)',
    surfaceBackdropFilter: 'none',
    eyebrowBg: 'transparent',
    eyebrowBorder: 'transparent',
    transition: 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
  },
  typography: {
    fontSans: "'Archivo', 'Arial Black', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', ui-monospace, Consolas, monospace",
  },
  radii: {
    card: '1rem',
    panel: '1.5rem',
    control: '0.5rem',
  },
};
