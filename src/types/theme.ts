export interface ThemeColors {
  bgCanvas: string;
  bgNavbar: string;
  bgNavbarMobile: string;
  bgSurface: string;
  bgSurfaceElevated: string;
  bgSurfaceHover: string;
  bgSubtle: string;
  bgControl: string;
  bgControlHover: string;

  borderDivider: string;
  borderSubtle: string;
  borderHover: string;
  borderStrong: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textDim: string;

  canvasTextPrimary: string;
  canvasTextSecondary: string;
  canvasTextMuted: string;
  canvasTextDim: string;
  canvasAccent: string;
  canvasAccentSoft: string;
  canvasAccentSurface: string;
  canvasAccentBorder: string;
  canvasControlBg: string;
  canvasControlHover: string;
  canvasControlBorder: string;
  canvasCtaBg: string;
  canvasCtaText: string;
  canvasCtaBgHover: string;
  canvasPositive: string;

  accent: string;
  accentSoft: string;
  accentSurface: string;
  accentBorder: string;

  accentSecondary: string;
  accentSecondarySoft: string;
  accentSecondarySurface: string;
  accentSecondaryBorder: string;

  ctaBg: string;
  ctaText: string;
  ctaBgHover: string;

  positive: string;
  positiveSurface: string;
  positiveBorder: string;
  negative: string;
  negativeSurface: string;
  negativeBorder: string;

  selectionBg: string;
  selectionText: string;
}

export interface ThemeEffects {
  gridLineColor: string;
  spotlightColor: string;
  cardShadow: string;
  surfaceBackdropFilter: string;
  eyebrowBg: string;
  eyebrowBorder: string;
  transition: string;
}

export interface ThemeTypography {
  fontSans: string;
  fontMono: string;
}

export interface ThemeRadii {
  card: string;
  panel: string;
  control: string;
}

export interface ThemeTokens {
  id: string;
  name: string;
  description: string;
  swatch: string;
  colors: ThemeColors;
  effects: ThemeEffects;
  typography: ThemeTypography;
  radii: ThemeRadii;
}
