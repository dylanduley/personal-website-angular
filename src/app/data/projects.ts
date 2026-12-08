export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  github?: string;
  site?: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Steady: CBT Companion',
    category: 'Next.js + Tailwind CSS',
    description:
      'A product design case study: a CBT practice app for clients and a caseload dashboard for therapists. Clients check in, journal and work through exercises, then choose exactly what to share, so therapists can see who needs attention before each session. Uses synthetic data only.',
    image: '/assets/images/web/steady.webp',
    github: 'https://github.com/dylanduley/behavioral-health',
    site: 'https://behavioral-health-steady.vercel.app/',
  },
  {
    title: 'Budget Kit',
    category: 'Next.js + Storybook',
    description:
      'A design system and budget planning app, built by an AI agent team I set up and led. A library of 22 accessible React components, documented in Storybook, powers a planner for income, category budgets and expenses, with charts, CSV export and a six-month history. All data stays in the browser.',
    image: '/assets/images/web/budget-kit.webp',
    github: 'https://github.com/dylanduley/budget-kit',
    site: 'https://budget-kit-react.vercel.app/',
  },
  {
    title: 'Covera: Agency Management',
    category: 'React + Vite',
    description:
      'A demo agency management platform for a fictional insurance agency. Agents and admins work from a dashboard with an underwriting approval queue, client search, book of business, renewals, claims timelines, a service desk and reports. Built with Vite, Tailwind CSS and Recharts, using synthetic data only.',
    image: '/assets/images/web/covera.webp',
    github: 'https://github.com/dylanduley/agency-management-platform',
    site: 'https://agency-management-platform-covera.vercel.app/',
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
      'A retro, pixel-art Pong game in plain JavaScript with no dependencies. Play against a CPU on three difficulty levels or with a friend on one keyboard, with a ball that speeds up each hit, a saved high score, chiptune sound effects and a day/night mode.',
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
