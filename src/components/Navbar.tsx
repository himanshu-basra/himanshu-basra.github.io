import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePresence } from '../hooks/usePresence';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenu = usePresence(mobileOpen, 300);
  const { profile, navbar } = PORTFOLIO_DATA;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--t-canvas-control-border)] bg-[var(--t-bg-navbar)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--t-canvas-text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[var(--t-radius-control)] border border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] font-mono text-xs font-medium text-[var(--t-canvas-accent)] transition-colors group-hover:border-[var(--t-canvas-accent-border)] group-hover:bg-[var(--t-canvas-accent-surface)]">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--t-canvas-text-muted)] transition-colors hover:text-[var(--t-canvas-text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[var(--t-radius-control)] px-2.5 py-1.5 text-xs font-medium text-[var(--t-canvas-text-secondary)] transition-colors hover:text-[var(--t-canvas-text-primary)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--t-canvas-accent)]" />
            <span>{navbar.resumeLabel}</span>
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-[var(--t-radius-control)] bg-[var(--t-canvas-cta-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--t-canvas-cta-text)] transition-colors hover:bg-[var(--t-canvas-cta-bg-hover)]"
          >
            {navbar.ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-[var(--t-radius-control)] border border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] p-2 text-[var(--t-canvas-text-secondary)] transition-colors hover:text-[var(--t-canvas-text-primary)] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu: slides open (0fr → 1fr grid row) and fades in; reverses on close. */}
      {mobileMenu.mounted && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none md:hidden ${
            mobileMenu.visible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="border-t border-[var(--t-canvas-control-border)] bg-[var(--t-bg-navbar-mobile)] px-6 py-4">
              <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
                {navbar.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-2 py-1.5 text-sm text-[var(--t-canvas-text-secondary)] transition-colors hover:bg-[var(--t-canvas-control-bg)] hover:text-[var(--t-canvas-text-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-1 flex flex-wrap items-center gap-2.5">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-[var(--t-radius-control)] border border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] px-3.5 py-2 text-xs font-medium text-[var(--t-canvas-text-secondary)]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[var(--t-canvas-accent)]" />
                    <span>{navbar.resumeLabel}</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-fit rounded-[var(--t-radius-control)] bg-[var(--t-canvas-cta-bg)] px-3.5 py-2 text-xs font-medium text-[var(--t-canvas-cta-text)] transition-colors hover:bg-[var(--t-canvas-cta-bg-hover)]"
                  >
                    {navbar.ctaLabel}
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
