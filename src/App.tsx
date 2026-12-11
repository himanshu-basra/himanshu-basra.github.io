import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SplashHero } from './components/SplashHero';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { ContactSection } from './components/ContactSection';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { CHARCOAL_MINT_THEME } from './themes';
import { themeToCssVars } from './themes/themeUtils';
import type { ThemeTokens } from './types/theme';

interface AppProps {
  theme?: ThemeTokens;
}

export function App({ theme }: AppProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const activeTheme = theme ?? CHARCOAL_MINT_THEME;
  const { profile, footer } = PORTFOLIO_DATA;

  return (
    <div
      style={themeToCssVars(activeTheme)}
      className="relative min-h-screen bg-[var(--t-bg-canvas)] font-sans text-[var(--t-canvas-text-primary)] selection:bg-[var(--t-selection-bg)] selection:text-[var(--t-selection-text)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-grid-dark [mask-image:linear-gradient(to_bottom,white,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-spotlight"
      />

      <SplashHero />

      <Navbar />

      <main key={activeTheme.id} className="theme-entrance relative">
        <Hero />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <SkillsSection
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <ExperienceEducationSection />
        <BeyondCodeSection />
        <ContactSection />
      </main>

      <footer className="relative border-t border-[var(--t-border-divider)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-[var(--t-canvas-text-dim)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. {footer.builtWithText}
          </p>
          <a
            href="#top"
            className="transition-colors hover:text-[var(--t-canvas-text-secondary)]"
          >
            {footer.backToTopLabel}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
