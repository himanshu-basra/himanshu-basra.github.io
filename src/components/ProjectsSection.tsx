import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { projectMatchesSkill } from '../utils/skillMatch';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

function matchesFilter(project: ProjectItem, filter: string): boolean {
  if (filter === 'All') return true;
  return projectMatchesSkill(project, filter);
}

export function ProjectsSection({ selectedSkill, onClearSkill }: ProjectsSectionProps) {
  const { header, filterTabs, items } = PORTFOLIO_DATA.projects;
  const [activeTab, setActiveTab] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((project) => [project.id, true]))
  );

  const effectiveFilter = selectedSkill ?? activeTab;

  const filteredProjects = items.filter((project) => matchesFilter(project, effectiveFilter));

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="scroll-fade flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          <div className="flex flex-wrap items-center gap-2">
            {selectedSkill ? (
              <div className="flex items-center gap-2 rounded-[var(--t-radius-control)] border border-[var(--t-canvas-accent-border)] bg-[var(--t-canvas-accent-surface)] px-3 py-1.5 text-xs text-[var(--t-canvas-accent-soft)]">
                <span>
                  Filtered by skill: <strong className="font-medium">{selectedSkill}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearSkill}
                  className="rounded px-1.5 py-0.5 text-[var(--t-canvas-accent-soft)] transition-colors hover:bg-[var(--t-canvas-control-hover)] hover:text-[var(--t-canvas-text-primary)]"
                >
                  Reset
                </button>
              </div>
            ) : (
              filterTabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-[var(--t-radius-control)] border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[var(--t-canvas-accent)] bg-[var(--t-canvas-cta-bg)] text-[var(--t-canvas-cta-text)]'
                        : 'border-[var(--t-canvas-control-border)] bg-[var(--t-canvas-control-bg)] text-[var(--t-canvas-text-muted)] hover:border-[var(--t-canvas-accent-border)] hover:text-[var(--t-canvas-text-primary)]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="theme-surface mt-10 rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-8 text-center shadow-[var(--t-card-shadow)]">
            <p className="text-sm text-[var(--t-text-secondary)]">
              No listed project explicitly tags{' '}
              <span className="font-mono text-[var(--t-accent-soft)]">{effectiveFilter}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                onClearSkill();
              }}
              className="mt-4 rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-control)] px-3.5 py-1.5 text-xs font-medium text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)]"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6">
            {filteredProjects.map((project, index) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              return (
                <article
                  key={project.id}
                  className="scroll-fade theme-surface group rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)] hover:bg-[var(--t-bg-surface-hover)] sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-[var(--t-text-dim)]">
                          0{index + 1}
                        </span>
                        <h3 className="text-xl font-semibold tracking-tight text-[var(--t-text-primary)]">
                          {project.title}
                        </h3>
                        {project.highlightBadge && (
                          <span className="rounded-full border border-[var(--t-accent-secondary-border)] bg-[var(--t-accent-secondary-surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--t-accent-secondary-soft)]">
                            {project.highlightBadge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--t-text-muted)]">
                        {project.subtitle}
                      </p>
                      {project.links && (
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                          {project.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--t-accent-soft)] underline decoration-[var(--t-accent-border)] underline-offset-4 transition-colors hover:text-[var(--t-accent)] hover:decoration-[var(--t-accent)]"
                            >
                              {link.label}
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      className="inline-flex w-fit items-center gap-1.5 rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--t-text-secondary)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text-primary)]"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--t-text-secondary)]">
                    {project.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-5 space-y-4 border-t border-[var(--t-border-divider)] pt-5">
                      <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--t-text-muted)]">
                        {project.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--t-accent)] opacity-80"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center gap-2 rounded-xl border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--t-text-muted)]">
                        <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" />
                        <span>{project.architectureNote}</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--t-text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
