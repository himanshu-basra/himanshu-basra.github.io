import { useEffect, useState } from 'react';
import { ArrowDown, Check, ChevronsLeftRight, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePresence } from '../hooks/usePresence';
import { CursorCrosshair } from './CursorCrosshair';

// Splash-specific centred glow (stronger than the page-wide --t-spotlight).
const SPLASH_GLOW =
  'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(126, 242, 157, 0.14), transparent 70%)';

export function SplashHero() {
  const { profile, hero, splashHero } = PORTFOLIO_DATA;
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = usePresence(menuOpen, 500);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollToTarget = () => {
    document
      .getElementById(splashHero.scrollTargetId)
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillClass =
    'inline-flex items-center gap-2 rounded-full bg-[var(--t-canvas-text-primary)] px-4 py-2 text-sm font-medium text-[var(--t-canvas-cta-text)] transition-colors hover:bg-[var(--t-canvas-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--t-canvas-accent)]';

  return (
    <section
      id="top"
      className="group relative flex min-h-screen flex-col overflow-clip bg-[var(--t-bg-canvas)] bg-blueprint font-sans text-[var(--t-canvas-text-primary)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: SPLASH_GLOW }}
      />

      <CursorCrosshair />

      <div className="scroll-fade-out relative flex flex-1 flex-col justify-between gap-10 px-6 py-6 sm:py-8 sm:pl-10 sm:pr-20">
        {/* Top row */}
        <div className="rise rise-d1 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--t-canvas-text-muted)]">
              {splashHero.eyebrowName}
            </p>
            <p className="mt-2 text-sm text-[var(--t-canvas-text-primary)] sm:text-base">
              {splashHero.greeting}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="splash-menu"
            className={`${pillClass} shrink-0`}
          >
            <span>{splashHero.menuButtonLabel}</span>
            <ChevronsLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Centre display name */}
        <h1
          className="rise rise-d2 w-full font-black uppercase leading-[0.84] tracking-[-0.045em] text-[var(--t-canvas-accent)] [font-stretch:125%]"
          style={{ fontSize: 'clamp(2.75rem, 9.5vw, 9.5rem)' }}
        >
          {splashHero.displayName}
        </h1>

        {/* Bottom row */}
        <div className="rise rise-d3 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">
          <dl className="space-y-2 text-sm">
            <div className="flex items-baseline gap-3">
              <dt className="w-3 font-mono text-xs text-[var(--t-canvas-text-dim)]">E</dt>
              <dd>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-left text-[var(--t-canvas-text-primary)] underline decoration-[var(--t-border-strong)] underline-offset-4 transition-colors hover:text-[var(--t-canvas-accent)] hover:decoration-[var(--t-canvas-accent)]"
                  aria-label={`Copy email address ${profile.email}`}
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1.5 text-[var(--t-canvas-accent)]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {hero.copySuccessLabel}
                    </span>
                  ) : (
                    profile.email
                  )}
                </button>
              </dd>
            </div>
            <div className="flex items-baseline gap-3">
              <dt className="w-3 font-mono text-xs text-[var(--t-canvas-text-dim)]">T</dt>
              <dd>
                <a
                  href={profile.phoneHref}
                  className="text-[var(--t-canvas-text-primary)] transition-colors hover:text-[var(--t-canvas-accent)]"
                >
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="pt-4 sm:hidden">
              <button
                type="button"
                onClick={scrollToTarget}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.3em] text-[var(--t-canvas-text-muted)] transition-colors hover:text-[var(--t-canvas-accent)]"
              >
                {splashHero.scrollLabel}
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </dl>

          <div className="max-w-sm md:justify-self-end">
            <p className="text-sm leading-relaxed text-[var(--t-canvas-text-primary)]">
              {splashHero.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {splashHero.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="text-[var(--t-canvas-text-primary)] transition-colors hover:text-[var(--t-canvas-accent)]"
                  >
                    <span className="mr-1.5 text-[var(--t-canvas-accent)]">/</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right-edge scroll rail (sm and up) */}
        <div className="rise rise-d4 absolute bottom-24 right-10 top-24 hidden w-px bg-[var(--t-border-subtle)] sm:block">
          <button
            type="button"
            onClick={scrollToTarget}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 bg-[var(--t-bg-canvas)] py-3 font-mono text-[11px] tracking-[0.3em] text-[var(--t-canvas-text-muted)] transition-colors [writing-mode:vertical-rl] hover:text-[var(--t-canvas-accent)]"
          >
            {splashHero.scrollLabel}
          </button>
        </div>
      </div>

      {/* Navigation overlay: wipes down from the top, links rise in one by one;
          reverses on close. */}
      {menu.mounted && (
        <div
          id="splash-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`fixed inset-0 z-[60] flex flex-col bg-[var(--t-bg-navbar-mobile)] px-6 py-6 backdrop-blur-md transition-[clip-path] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none sm:px-10 sm:py-8 ${
            menu.visible
              ? '[clip-path:inset(0_0_0_0)] duration-[600ms]'
              : 'pointer-events-none [clip-path:inset(0_0_100%_0)] duration-[500ms]'
          }`}
        >
          <div
            className={`flex justify-end transition-opacity duration-300 motion-reduce:transition-none ${
              menu.visible ? 'opacity-100 delay-300' : 'opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className={pillClass}
              autoFocus
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-1 items-center" aria-label="Splash navigation">
            <ul className="space-y-2 sm:space-y-3">
              {splashHero.menuLinks.map((link, index) => (
                <li
                  key={link.href}
                  className={`transition-[opacity,transform] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                    menu.visible
                      ? 'translate-y-0 opacity-100 duration-700'
                      : 'translate-y-8 opacity-0 duration-200'
                  }`}
                  style={{ transitionDelay: menu.visible ? `${250 + index * 70}ms` : '0ms' }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 text-3xl font-semibold uppercase tracking-tight text-[var(--t-canvas-text-primary)] transition-colors hover:text-[var(--t-canvas-accent)] sm:text-5xl"
                  >
                    <span className="font-mono text-xs text-[var(--t-canvas-text-dim)] group-hover:text-[var(--t-canvas-accent)]">
                      {String(index).padStart(2, '0')}
                    </span>
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-3 motion-reduce:transition-none">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </section>
  );
}
