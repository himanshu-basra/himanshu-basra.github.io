import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { profile, contact } = PORTFOLIO_DATA;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="theme-surface rounded-[var(--t-radius-panel)] border border-[var(--t-border-subtle)] bg-[linear-gradient(to_bottom,var(--t-bg-surface-elevated),var(--t-bg-subtle))] p-8 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)] sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="theme-eyebrow-badge font-mono text-xs uppercase tracking-widest text-[var(--t-accent)]">
                {contact.header.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--t-text-primary)] sm:text-3xl">
                {contact.header.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--t-text-muted)]">
                {contact.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-[var(--t-radius-control)] bg-[var(--t-cta-bg)] px-4 py-2.5 text-sm font-medium text-[var(--t-cta-text)] transition-colors hover:bg-[var(--t-cta-bg-hover)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{contact.emailCtaLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-control)] px-4 py-2.5 text-sm font-medium text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)] hover:bg-[var(--t-bg-control-hover)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--t-positive)]" />
                      <span className="text-[var(--t-positive)]">{contact.copiedCtaLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--t-text-muted)]" />
                      <span>{contact.copyCtaLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between rounded-xl border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-4 py-3 text-sm text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[var(--t-accent)]" />
                  <span>{profile.email}</span>
                </span>
              </a>

              <a
                href={profile.phoneHref}
                className="flex items-center justify-between rounded-xl border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-4 py-3 text-sm text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[var(--t-accent)]" />
                  <span>{profile.phone}</span>
                </span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-4 py-3 text-sm text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text-primary)]"
              >
                <span className="flex items-center gap-3">
                  <ExternalLink className="h-4 w-4 text-[var(--t-accent)]" />
                  <span>{profile.linkedinLabel}</span>
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-4 py-3 text-sm text-[var(--t-text-muted)]">
                <MapPin className="h-4 w-4 text-[var(--t-text-dim)]" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
