export type SkillCategoryId = 'languages' | 'cloud-data' | 'frameworks' | 'concepts';

export interface SectionHeader {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavbarData {
  links: NavLinkItem[];
  resumeLabel: string;
  ctaLabel: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  avatarSrc: string;
  avatarAlt: string;
  /** Overview statement, read as lead + highlight + tail; the highlight renders in the accent color. */
  headline: {
    lead: string;
    highlight: string;
    tail: string;
  };
  bio: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedinLabel: string;
  linkedinUrl: string;
  resumeUrl: string;
  availability: string;
}

export interface HeroSummaryData {
  panelLabel: string;
  timeframe: string;
  roleSubtitle: string;
  programBadge: string;
  programValue: string;
  primaryStack: string;
  focusKey: string;
  focusText: string;
}

export interface HeroData {
  statusPill: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  copySuccessLabel: string;
  linkedinButtonLabel: string;
  summary: HeroSummaryData;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  highlightBadge?: string;
  summary: string;
  bullets: string[];
  stack: string[];
  architectureNote: string;
  /** External links shown on the card, e.g. live site and repository. */
  links?: { label: string; href: string }[];
}

export interface ProjectsSectionData {
  header: SectionHeader;
  filterTabs: string[];
  items: ProjectItem[];
}

export interface SkillGroup {
  id: SkillCategoryId;
  category: string;
  items: string[];
}

export interface SkillsSectionData {
  header: SectionHeader;
  /** Key shown beside the heading, explaining the mint dot on project-linked skills. */
  legend: string;
  groups: SkillGroup[];
  /** Extra terms a skill also matches when filtering projects, e.g. SQL → PostgreSQL. */
  matchAliases: Record<string, string[]>;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ExperienceSectionData {
  header: SectionHeader;
  items: ExperienceItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  programNote: string;
  courseworkLabel: string;
  coursework: string[];
}

export interface EducationSectionData {
  header: SectionHeader;
  item: EducationItem;
}

export interface PreferenceItem {
  title: string;
  tag: string;
  note: string;
}

export interface PreferenceGroupMeta {
  title: string;
  subtitle: string;
}

export interface BeyondCodeData {
  header: SectionHeader;
  likesMeta: PreferenceGroupMeta;
  dislikesMeta: PreferenceGroupMeta;
  likes: PreferenceItem[];
  dislikes: PreferenceItem[];
}

export interface ContactSectionData {
  header: SectionHeader;
  description: string;
  emailCtaLabel: string;
  copyCtaLabel: string;
  copiedCtaLabel: string;
}

export interface FooterData {
  builtWithText: string;
  backToTopLabel: string;
}

export interface SplashLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SplashHeroData {
  eyebrowName: string;
  greeting: string;
  displayName: string;
  summary: string;
  scrollLabel: string;
  scrollTargetId: string;
  menuButtonLabel: string;
  menuLinks: NavLinkItem[];
  links: SplashLinkItem[];
}

export interface PortfolioData {
  profile: ProfileData;
  navbar: NavbarData;
  splashHero: SplashHeroData;
  hero: HeroData;
  projects: ProjectsSectionData;
  skills: SkillsSectionData;
  experience: ExperienceSectionData;
  education: EducationSectionData;
  beyondCode: BeyondCodeData;
  contact: ContactSectionData;
  footer: FooterData;
}
