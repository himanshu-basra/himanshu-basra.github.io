import { useState } from 'react';
import { ArrowDownRight, Check, Copy, ExternalLink, Mail, MapPin, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { profile, hero } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="overview" className="relative border-t border-[var(--t-border-divider)] pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="scroll-fade lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] px-3 py-1 text-xs text-[var(--t-canvas-text-secondary)]">
              <span
                className="h-2 w-2 rounded-full bg-[var(--t-canvas-positive)]"
                aria-hidden="true"
              />
              <span>{hero.statusPill}</span>
            </div>

            {/* Statement in place of a repeat of the name (the splash already shows it). */}
            <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[var(--t-canvas-text-primary)] [font-stretch:112%] sm:text-4xl lg:text-[2.75rem]">
              {profile.headline.lead}
              <span className="text-[var(--t-canvas-accent)]">{profile.headline.highlight}</span>
              {profile.headline.tail}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--t-canvas-text-muted)] sm:text-base">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-[var(--t-radius-control)] bg-[var(--t-canvas-cta-bg)] px-4 py-2.5 text-sm font-medium text-[var(--t-canvas-cta-text)] transition-colors hover:bg-[var(--t-canvas-cta-bg-hover)]"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-[var(--t-radius-control)] border border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] px-4 py-2.5 text-sm font-medium text-[var(--t-canvas-text-secondary)] transition-colors hover:border-[var(--t-canvas-accent-border)] hover:bg-[var(--t-canvas-control-hover)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--t-canvas-positive)]" />
                    <span className="text-[var(--t-canvas-positive)]">
                      {hero.copySuccessLabel}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--t-canvas-text-muted)]" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--t-radius-control)] border border-[var(--t-canvas-control-border)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--t-canvas-text-secondary)] transition-colors hover:border-[var(--t-canvas-accent-border)] hover:bg-[var(--t-canvas-control-bg)] hover:text-[var(--t-canvas-text-primary)]"
              >
                <span>{hero.linkedinButtonLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--t-canvas-text-dim)]" />
              </a>
            </div>
          </div>

          <aside className="scroll-fade lg:col-span-5">
            <div className="theme-surface rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface-elevated)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)]">
              <div className="flex items-center justify-between border-b border-[var(--t-border-divider)] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--t-text-muted)]">
                  <Terminal className="h-3.5 w-3.5 text-[var(--t-accent)]" />
                  <span>{hero.summary.panelLabel}</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--t-text-dim)]">
                  {hero.summary.timeframe}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4 border-b border-[var(--t-border-divider)] pb-5">
                <div className="relative shrink-0 rounded-[var(--t-radius-card)] bg-[var(--t-bg-surface)]">
                  <img
                    src={profile.avatarSrc}
                    alt={profile.avatarAlt}
                    className="h-24 w-24 rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] object-cover object-top shadow-[var(--t-card-shadow)] ring-1 ring-[var(--t-accent-border)] ring-offset-2 ring-offset-[var(--t-bg-surface-elevated)]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold tracking-tight text-[var(--t-text-primary)]">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--t-text-muted)]">
                    {hero.summary.roleSubtitle}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--t-accent-border)] bg-[var(--t-accent-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--t-accent-soft)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--t-accent)]"
                      aria-hidden="true"
                    />
                    {hero.summary.programBadge}
                  </span>
                </div>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[var(--t-text-dim)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-right font-medium text-[var(--t-text-secondary)]">
                    {profile.location}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--t-text-dim)]">Program</dt>
                  <dd className="text-right font-medium text-[var(--t-text-secondary)]">
                    {hero.summary.programValue}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--t-text-dim)]">Primary Stack</dt>
                  <dd className="text-right font-mono text-xs leading-relaxed text-[var(--t-accent-soft)]">
                    {hero.summary.primaryStack}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[var(--t-text-dim)]">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>Contact</span>
                  </dt>
                  <dd className="text-right">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-[var(--t-text-secondary)] underline decoration-[var(--t-border-strong)] underline-offset-4 transition-colors hover:text-[var(--t-accent)] hover:decoration-[var(--t-accent-border)]"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl border border-[var(--t-border-divider)] bg-[var(--t-bg-subtle)] px-4 py-3 font-mono text-xs text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text-dim)]">$ </span>
                <span className="text-[var(--t-text-secondary)]">{hero.summary.focusKey}</span>
                <span className="text-[var(--t-text-dim)]"> =&gt; </span>
                <span>{hero.summary.focusText}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
