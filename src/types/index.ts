export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  stats?: { label: string; value: string }[];
  featured?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'core' | 'design' | 'backend';
  icon: string;
  experience: string;
  proficiency: number;
  description: string;
  voxelColor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  minecraftAnalogy: string;
  tags: string[];
}

export interface JournalArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  image: string;
  slug: string;
}
