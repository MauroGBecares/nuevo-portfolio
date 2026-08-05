export type Locale = 'es' | 'en';

export type LocalizedText = {
  es: string;
  en: string;
};

export type Technology = {
  name: string;
  icon: string;
};

export type SkillCategory = {
  title: LocalizedText;
  technologies: Technology[];
};

export type Experience = {
  period: LocalizedText;
  company: string;
  role: string;
  highlights: LocalizedText[];
};

export type Project = {
  name: string;
  kind: LocalizedText;
  description: LocalizedText;
  stack: string;
  website?: string;
  repository: string;
  extraRepository?: string;
};

export type Metric = {
  value: string;
  label: LocalizedText;
};
