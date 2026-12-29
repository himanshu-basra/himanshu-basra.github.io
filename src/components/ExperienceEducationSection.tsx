import { Briefcase, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceEducationSection() {
  const { experience, education } = PORTFOLIO_DATA;

  return (
    <section className="border-t border-[var(--t-border-divider)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div id="experience" className="scroll-mt-20">
            <div className="scroll-fade">
              <p className="theme-eyebrow-badge font-mono text-xs uppercase tracking-widest text-[var(--t-canvas-accent)]">
                {experience.header.eyebrow}
              </p>
              <h2 className="mt-3 font-wide text-2xl text-[var(--t-canvas-text-primary)] sm:text-3xl">
                {experience.header.title}
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {experience.items.map((item) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="scroll-fade theme-surface rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] text-[var(--t-accent)]">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--t-text-primary)]">
                          {item.role}
                        </h3>
                        <p className="text-sm text-[var(--t-text-muted)]">
                          {item.company} · {item.location}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-md border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--t-text-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--t-text-muted)]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--t-text-dim)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div id="education" className="scroll-mt-20">
            <div className="scroll-fade">
              <p className="theme-eyebrow-badge font-mono text-xs uppercase tracking-widest text-[var(--t-canvas-accent)]">
                {education.header.eyebrow}
              </p>
              <h2 className="mt-3 font-wide text-2xl text-[var(--t-canvas-text-primary)] sm:text-3xl">
                {education.header.title}
              </h2>
            </div>

            <article className="scroll-fade theme-surface mt-6 rounded-[var(--t-radius-card)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-surface)] p-6 shadow-[var(--t-card-shadow)] hover:border-[var(--t-border-hover)]">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] text-[var(--t-accent)]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--t-text-primary)]">
                      {education.item.degree}
                    </h3>
                    <p className="text-sm text-[var(--t-text-muted)]">
                      {education.item.institution} · {education.item.location}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--t-text-muted)]">
                  {education.item.period}
                </span>
              </div>

              <p className="mt-5 rounded-xl border border-[var(--t-accent-secondary-border)] bg-[var(--t-accent-secondary-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--t-accent-secondary-soft)]">
                {education.item.programNote}
              </p>

              <div className="mt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--t-text-dim)]">
                  {education.item.courseworkLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.item.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-[var(--t-radius-control)] border border-[var(--t-border-subtle)] bg-[var(--t-bg-subtle)] px-3 py-1.5 text-xs text-[var(--t-text-secondary)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
