export type AudienceMode = 'recruiter' | 'freelance';

export interface ProfileKPI {
  value: string;
  label: string;
}

export interface ProfilePillar {
  code: string;
  title: string;
  description: string;
  tools: string[];
}

export interface PortfolioProfile {
  name: string;
  handle: string;
  role: string;
  location: string;
  availability: string;
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  heroSummary: {
    recruiter: string;
    freelance: string;
  };
  bioParagraphs: string[];
  primaryStack: string[];
  secondaryStack: string[];
  kpis: ProfileKPI[];
  pillars: ProfilePillar[];
  links: {
    linkedin: string;
    github: string;
    email?: string;
  };
}

export interface PipelineStep {
  title: string;
  subtitle: string;
  detail: string;
}

export interface SkillLink {
  skill: string;
  why: string;
}

export interface RepoLink {
  label: string;
  url: string;
}

export interface TerminalStage {
  stepIndex: number;
  command: string;
  logs: string[];
}

export interface PortfolioProject {
  id: string;
  domain: string;
  domainColor: 'vermilion' | 'cobalt' | 'acid';
  name: string;
  badge: string;
  metric: string;
  confidentialNote?: string;
  summary: {
    recruiter: string;
    freelance: string;
  };
  impact: string;
  stack: string[];
  steps: PipelineStep[];
  links: SkillLink[];
  trace: string[];
  terminalStages: TerminalStage[];
  repos: RepoLink[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
}
