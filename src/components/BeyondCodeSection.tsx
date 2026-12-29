import { ThumbsDown, ThumbsUp, type LucideIcon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { PreferenceItem } from '../types/portfolio';

interface PreferenceCardProps {
  title: string;
  subtitle: string;
  countLabel: string;
  items: PreferenceItem[];
  icon: LucideIcon;
  tone: 'positive' | 'negative';
}

const TONE_STYLES = {
  positive: {
    iconWrap:
      'border-[var(--t-positive-border)] bg-[var(--t-positive-surface)] text-[var(--t-positive)]',
    count: 'text-[var(--t-positive)] opacity-80',
    dot: 'bg-[var(--t-positive)]',
  },
  negative: {
    iconWrap:
      'border-[var(--t-negative-border)] bg-[var(--t-negative-surface)] text-[var(--t-negative)]',
    count: 'text-[var(--t-negative)] opacity-80',
    dot: 'bg-[var(--t-negative)] opacity-80',
  },
} as const;

function PreferenceCard({
  title,
  subtitle,
  countLabel,
  items,
  icon: Icon,
  tone,
}: PreferenceCardProps) {
  const styles = TONE_STYLES[tone];

  return (
    <div className="scroll-fade theme-surface rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)]">
      <div className="flex items-center justify-between border-b border-[var(--t-border-divider)] pb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-[var(--t-radius-control)] border ${styles.iconWrap}`}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[var(--t-text-primary)]">{title}</h3>
            <p className="text-xs text-[var(--t-text-dim)]">{subtitle}</p>
          </div>
        </div>
        <span className={`font-mono text-xs ${styles.count}`}>{countLabel}</span>
      </div>

      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-[var(--t-border-divider)] bg-[var(--t-bg-subtle)] px-3.5 py-2.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-[var(--t-text-primary)]">
                  {item.title}
                </span>
              </div>
              <span className="shrink-0 rounded-md border border-[var(--t-border-subtle)] bg-[var(--t-bg-control)] px-2 py-0.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                {item.tag}
              </span>
            </div>
            <p className="mt-1 pl-4 text-xs leading-relaxed text-[var(--t-text-muted)]">
              {item.note}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BeyondCodeSection() {
  const { header, likesMeta, dislikesMeta, likes, dislikes } = PORTFOLIO_DATA.beyondCode;

  return (
    <section id="beyond-code" className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="scroll-fade">
          <p className="theme-eyebrow-badge font-mono text-xs uppercase tracking-widest text-[var(--t-canvas-accent)]">
            {header.eyebrow}
          </p>
          <h2 className="mt-3 font-wide text-3xl text-[var(--t-canvas-text-primary)] sm:text-4xl lg:text-5xl">
            {header.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--t-canvas-text-muted)]">
            {header.subtitle}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          <PreferenceCard
            title={likesMeta.title}
            subtitle={likesMeta.subtitle}
            countLabel={`+${likes.length}`}
            items={likes}
            icon={ThumbsUp}
            tone="positive"
          />
          <PreferenceCard
            title={dislikesMeta.title}
            subtitle={dislikesMeta.subtitle}
            countLabel={`-${dislikes.length}`}
            items={dislikes}
            icon={ThumbsDown}
            tone="negative"
          />
        </div>
      </div>
    </section>
  );
}
