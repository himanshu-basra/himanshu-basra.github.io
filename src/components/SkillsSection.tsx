import { PORTFOLIO_DATA } from '../data/portfolioData';
import { skillHasProjects } from '../utils/skillMatch';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

// Every skill reads at full strength; the only difference is that skills used in a
// listed project get a mint dot + mint outline and can be clicked to filter projects.
const CHIP_BASE = 'inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium';
const LINKED_CHIP = `${CHIP_BASE} border-[var(--t-canvas-accent-border)] bg-[var(--t-canvas-control-bg)] text-[var(--t-canvas-text-primary)] transition-colors hover:border-[var(--t-canvas-accent)] hover:bg-[var(--t-canvas-accent-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--t-canvas-accent)]`;
const SELECTED_CHIP = `${CHIP_BASE} border-[var(--t-canvas-cta-bg)] bg-[var(--t-canvas-cta-bg)] text-[var(--t-canvas-cta-text)]`;
const UNLINKED_CHIP = `${CHIP_BASE} border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] text-[var(--t-canvas-text-primary)]`;

function ProjectDot({ onFill }: { onFill: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`h-1.5 w-1.5 shrink-0 rounded-full ${onFill ? 'bg-current' : 'bg-[var(--t-canvas-accent)]'}`}
    />
  );
}

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  const { header, legend, groups } = PORTFOLIO_DATA.skills;

  const handleSkillClick = (skill: string) => {
    const nextSkill = selectedSkill === skill ? null : skill;
    onSelectSkill(nextSkill);
    if (nextSkill) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="skills" className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="scroll-fade flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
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

          <p className="flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--t-canvas-text-muted)]">
            <ProjectDot onFill={false} />
            {legend}
          </p>
        </div>

        {/* Ruled grid: heavy top rule, hairlines between cells (the 1px gap shows the grid's bg),
            boxed in at md+ where cells sit side by side. */}
        <div className="scroll-fade mt-10 grid gap-px border-t-2 border-b border-t-[var(--t-canvas-accent)] border-b-[var(--t-border-divider)] bg-[var(--t-border-divider)] md:grid-cols-2 md:border-x md:border-x-[var(--t-border-divider)] lg:grid-cols-4">
          {groups.map((group, index) => (
            <div key={group.id} className="bg-[var(--t-bg-canvas)] py-6 md:px-6">
              <h3 className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-widest text-[var(--t-canvas-accent)]">
                <span className="text-[var(--t-canvas-text-dim)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {group.category}
              </h3>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    {skillHasProjects(item) ? (
                      <button
                        type="button"
                        onClick={() => handleSkillClick(item)}
                        aria-pressed={selectedSkill === item}
                        className={selectedSkill === item ? SELECTED_CHIP : LINKED_CHIP}
                      >
                        <ProjectDot onFill={selectedSkill === item} />
                        {item}
                      </button>
                    ) : (
                      <span className={UNLINKED_CHIP}>{item}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
