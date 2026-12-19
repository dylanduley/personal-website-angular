export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  github?: string;
  figma?: string;
  site?: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Steady: CBT Companion',
    category: 'Next.js + Tailwind CSS',
    description:
      'A product design case study: a CBT practice app for clients, with a dashboard that shows therapists who needs attention before each session. Uses synthetic data only.',
    image: '/assets/images/web/steady.webp',
    github: 'https://github.com/dylanduley/behavioral-health',
    site: 'https://behavioral-health-steady.vercel.app/',
  },
  {
    title: 'Budget Kit',
    category: 'Next.js + Storybook',
    description:
      'A budget planner built on a library of 22 accessible React components, documented in Storybook. Built by an AI agent team I set up and led.',
    image: '/assets/images/web/budget-kit.webp',
    github: 'https://github.com/dylanduley/budget-kit',
    site: 'https://budget-kit-react.vercel.app/',
  },
  {
    title: 'Carefold: Clinic Portal',
    category: 'React + Vite',
    description:
      'A demo clinic portal for a fictional primary care practice, with patient charts, scheduling, lab results and reports. Uses synthetic patient data only.',
    image: '/assets/images/web/carefold.webp',
    github: 'https://github.com/dylanduley/carefold',
    figma:
      'https://www.figma.com/design/dsi5StVXFjadNceqpkv5tZ/Carefold-Product-Design?node-id=3013-1834',
    site: 'https://carefold-management-platform.vercel.app/',
  },
  {
    title: 'Doodle Plaza',
    category: 'Next.js + Supabase',
    description:
      'A small social platform for pixel art, inspired by Miiverse and Flipnote. Users draw posts on a 320×120 canvas, share them in themed plazas and react with a "Yeah!".',
    image: '/assets/images/web/doodle-plaza.webp',
    github: 'https://github.com/dylanduley/doodle-plaza',
    site: 'https://doodle-plaza.vercel.app/',
  },
  {
    title: 'Polako: Language Course',
    category: 'React + Vite',
    description:
      'A free course for Croatian, Bosnian and Serbian, inspired by Duolingo and Babbel, with lessons, flashcards, a noun case trainer and a word library. No account needed.',
    image: '/assets/images/web/polako.webp',
    github: 'https://github.com/dylanduley/polako',
    site: 'https://polako-language.vercel.app/',
  },
  {
    title: 'Personal Website',
    category: 'Angular + SCSS',
    description:
      'This site. Built with Angular and SCSS as a home for my professional work and artwork.',
    image: '/assets/images/web/website.webp',
    github: 'https://github.com/dylanduley/personal-website-angular',
    site: 'https://www.dylanduley.com/',
  },
  {
    title: 'Pong',
    category: 'HTML + CSS + JS',
    description:
      'A retro pixel-art Pong game in plain JavaScript. Play the CPU on three difficulty levels or a friend on one keyboard, with chiptune sound and a day/night mode.',
    image: '/assets/images/web/pong.webp',
    github: 'https://github.com/dylanduley/pong-js',
    site: 'https://dylanduley.github.io/pong-js/',
  },
  {
    title: 'Random Quotes',
    category: 'HTML + CSS + JS',
    description: 'A static site that displays a random quote from a curated collection.',
    image: '/assets/images/web/random-quotes.webp',
    github: 'https://github.com/dylanduley/random-quotes',
    site: 'https://dylanduley.github.io/random-quotes/',
  },
  {
    title: 'Snake Game',
    category: 'Java + Swing',
    description:
      'A recreation of the classic Snake game in Java, built with Swing and drawn on a JPanel.',
    image: '/assets/images/web/snake.webp',
    github: 'https://github.com/dylanduley/snake-game',
  },
];
