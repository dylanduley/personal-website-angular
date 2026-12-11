import { IconName } from '../components/icon/icons';

export interface SkillGroup {
  icon: IconName;
  title: string;
  description: string;
  tags: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    icon: 'code',
    title: 'Full-Stack Development',
    description: 'Building web apps end to end, from the interface to the server.',
    tags: [
      'Angular',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Java',
      'Spring Boot',
      'Node.js',
    ],
  },
  {
    icon: 'paintbrush',
    title: 'UI Engineering',
    description: 'Accessible, reusable components, documented and tested in Storybook.',
    tags: ['HTML', 'SCSS', 'Tailwind CSS', 'Storybook', 'Chromatic', 'Figma'],
  },
  {
    icon: 'cloud',
    title: 'Cloud, Data & DevOps',
    description: 'Shipping apps with Docker and automated pipelines, backed by SQL databases.',
    tags: ['AWS', 'Docker', 'GitHub Actions', 'PostgreSQL', 'SQL Server'],
  },
];
