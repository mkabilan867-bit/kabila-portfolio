export type SkillCategory = 'Programming' | 'Frontend' | 'Backend' | 'Database' | 'AI' | 'Tools';

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  linkUrl?: string;
}

export interface TimelineNode {
  title: string;
  subtitle: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
  iconName: string;
}
