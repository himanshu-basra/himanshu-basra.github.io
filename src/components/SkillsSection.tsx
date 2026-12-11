import { Code2, Cloud, Cpu, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { SkillCategoryId } from '../types/portfolio';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  languages: Code2,
  'cloud-data': Cloud,
  frameworks: Wrench,
  concepts: Cpu,
};

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  const { header, groups } = PORTFOLIO_DATA.skills;
  const handleSkillClick = (skill: string) => {
    const nextSkill = selectedSkill === skill ? null : skill;
    onSelectSkill(nextSkill);
    if (nextSkill) {
      const projectsEl = document.getElementById('projects');
      projectsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="skills" className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="theme-eyebrow-badge font-mono text-xs uppercase tracking-widest text-[var(--t-canvas-accent)]">
              {header.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--t-canvas-text-primary)] sm:text-3xl">
              {header.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--t-canvas-text-muted)]">
              {header.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {groups.map((group) => {
            const Icon = CATEGORY_ICONS[group.id];
            return (
              <div
                key={group.id}
                className="theme-surface rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] text-[var(--t-accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--t-text-primary)]">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleSkillClick(item)}
                        className={`rounded-[var(--t-radius-control)] border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-[var(--t-accent)] bg-[var(--t-cta-bg)] text-[var(--t-cta-text)]'
                            : 'border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] text-[var(--t-text-secondary)] hover:border-[var(--t-border-strong)] hover:text-[var(--t-text-primary)]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
