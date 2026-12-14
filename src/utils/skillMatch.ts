import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

const patternCache = new Map<string, RegExp>();

/**
 * Case-insensitive whole-term match: "Java" matches "Java and JavaFX" but not
 * "JavaScript"; "C++" and "HCI / UX" work as written.
 */
function termPattern(term: string): RegExp {
  let pattern = patternCache.get(term);
  if (!pattern) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'iu');
    patternCache.set(term, pattern);
  }
  return pattern;
}

/** True when a project's stack or bullets mention the skill (or one of its aliases). */
export function projectMatchesSkill(project: ProjectItem, skill: string): boolean {
  const terms = [skill, ...(PORTFOLIO_DATA.skills.matchAliases[skill] ?? [])];
  const texts = [...project.stack, ...project.bullets];
  return terms.some((term) => texts.some((text) => termPattern(term).test(text)));
}

/** True when at least one listed project uses the skill, i.e. filtering by it shows something. */
export function skillHasProjects(skill: string): boolean {
  return PORTFOLIO_DATA.projects.items.some((project) => projectMatchesSkill(project, skill));
}
