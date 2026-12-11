import type { ThemeTokens } from '../types/theme';
import { CHARCOAL_MINT_THEME } from './charcoalMint';
import { starterTemplate } from './starterTemplate';
import { obsidianGlass } from './obsidianGlass';
import { navyEditorial } from './navyEditorial';
import { tacticalSlate } from './tacticalSlate';

export const THEME_PRESETS: ThemeTokens[] = [
  CHARCOAL_MINT_THEME,
  starterTemplate,
  obsidianGlass,
  navyEditorial,
  tacticalSlate,
];

export const DEFAULT_THEME_ID = CHARCOAL_MINT_THEME.id;

export function getThemeById(id: string | null | undefined): ThemeTokens {
  return THEME_PRESETS.find((preset) => preset.id === id) ?? CHARCOAL_MINT_THEME;
}

export { CHARCOAL_MINT_THEME, starterTemplate, obsidianGlass, navyEditorial, tacticalSlate };
