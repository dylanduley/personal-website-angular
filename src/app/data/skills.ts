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
    description:
      'Building scalable web applications with modern frontend frameworks, backend services, and APIs.',
    tags: [
      'Angular',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Java',
      'Spring Boot',
      'Node.js',
      'REST APIs',
    ],
  },
  {
    icon: 'paintbrush',
    title: 'UI Engineering',
    description:
      'Creating responsive interfaces with component-driven development and scalable styling systems.',
    tags: ['HTML5', 'SCSS', 'Tailwind CSS', 'Storybook', 'Chromatic', 'Figma'],
  },
  {
    icon: 'globe',
    title: 'Cloud, Data & DevOps',
    description:
      'Deploying, automating, and managing applications with modern infrastructure and databases.',
    tags: ['AWS', 'Docker', 'GitHub Actions', 'CI/CD', 'PostgreSQL', 'SQL Server'],
  },
];
