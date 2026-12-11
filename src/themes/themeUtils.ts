import type { CSSProperties } from 'react';
import type { ThemeTokens } from '../types/theme';

type CssVarStyles = CSSProperties & Record<`--${string}`, string>;

/**
 * Converts a ThemeTokens object into inline CSS custom properties for the root wrapper.
 */
export function themeToCssVars(theme: ThemeTokens): CssVarStyles {
  const { colors, effects, typography, radii } = theme;

  return {
    '--t-bg-canvas': colors.bgCanvas,
    '--t-bg-navbar': colors.bgNavbar,
    '--t-bg-navbar-mobile': colors.bgNavbarMobile,
    '--t-bg-surface': colors.bgSurface,
    '--t-bg-surface-elevated': colors.bgSurfaceElevated,
    '--t-bg-surface-hover': colors.bgSurfaceHover,
    '--t-bg-subtle': colors.bgSubtle,
    '--t-bg-control': colors.bgControl,
    '--t-bg-control-hover': colors.bgControlHover,

    '--t-border-divider': colors.borderDivider,
    '--t-border-subtle': colors.borderSubtle,
    '--t-border-hover': colors.borderHover,
    '--t-border-strong': colors.borderStrong,

    '--t-text-primary': colors.textPrimary,
    '--t-text-secondary': colors.textSecondary,
    '--t-text-muted': colors.textMuted,
    '--t-text-dim': colors.textDim,

    '--t-canvas-text-primary': colors.canvasTextPrimary,
    '--t-canvas-text-secondary': colors.canvasTextSecondary,
    '--t-canvas-text-muted': colors.canvasTextMuted,
    '--t-canvas-text-dim': colors.canvasTextDim,
    '--t-canvas-accent': colors.canvasAccent,
    '--t-canvas-accent-soft': colors.canvasAccentSoft,
    '--t-canvas-accent-surface': colors.canvasAccentSurface,
    '--t-canvas-accent-border': colors.canvasAccentBorder,
    '--t-canvas-control-bg': colors.canvasControlBg,
    '--t-canvas-control-hover': colors.canvasControlHover,
    '--t-canvas-control-border': colors.canvasControlBorder,
    '--t-canvas-cta-bg': colors.canvasCtaBg,
    '--t-canvas-cta-text': colors.canvasCtaText,
    '--t-canvas-cta-bg-hover': colors.canvasCtaBgHover,
    '--t-canvas-positive': colors.canvasPositive,

    '--t-accent': colors.accent,
    '--t-accent-soft': colors.accentSoft,
    '--t-accent-surface': colors.accentSurface,
    '--t-accent-border': colors.accentBorder,

    '--t-accent-secondary': colors.accentSecondary,
    '--t-accent-secondary-soft': colors.accentSecondarySoft,
    '--t-accent-secondary-surface': colors.accentSecondarySurface,
    '--t-accent-secondary-border': colors.accentSecondaryBorder,

    '--t-cta-bg': colors.ctaBg,
    '--t-cta-text': colors.ctaText,
    '--t-cta-bg-hover': colors.ctaBgHover,

    '--t-positive': colors.positive,
    '--t-positive-surface': colors.positiveSurface,
    '--t-positive-border': colors.positiveBorder,
    '--t-negative': colors.negative,
    '--t-negative-surface': colors.negativeSurface,
    '--t-negative-border': colors.negativeBorder,

    '--t-selection-bg': colors.selectionBg,
    '--t-selection-text': colors.selectionText,

    '--t-grid-line': effects.gridLineColor,
    '--t-spotlight': effects.spotlightColor,
    '--t-card-shadow': effects.cardShadow,
    '--t-surface-blur': effects.surfaceBackdropFilter,
    '--t-eyebrow-bg': effects.eyebrowBg,
    '--t-eyebrow-border': effects.eyebrowBorder,
    '--t-transition': effects.transition,

    '--t-font-sans': typography.fontSans,
    '--t-font-mono': typography.fontMono,

    '--t-radius-card': radii.card,
    '--t-radius-panel': radii.panel,
    '--t-radius-control': radii.control,
  };
}
