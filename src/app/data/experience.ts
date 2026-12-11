export interface Role {
  title: string;
  org: string;
  period: string;
  logo: string;
  logoAlt: string;
  description: string;
  tags: string[];
}

export interface Credential {
  title: string;
  org: string;
  status: string;
  logo: string;
  logoAlt: string;
}

export const ROLES: Role[] = [
  {
    title: 'Senior Full Stack Software Engineer',
    org: 'LIDP Consulting Services',
    period: '2023 – Present',
    logo: '/assets/images/web/LIDP.webp',
    logoAlt: 'LIDP logo',
    description:
      'Build Angular frontends and Java Spring services for a life insurance policy management platform. Work across UI components, REST APIs, automation and data migrations, and help shape architecture with cross-functional teams.',
    tags: ['Angular', 'TypeScript', 'Java', 'Spring Boot'],
  },
];

export const CREDENTIALS: Credential[] = [
  {
    title: 'B.S. in Computer Science',
    org: 'University of Florida',
    status: '2026 – Present',
    logo: '/assets/images/web/UF.webp',
    logoAlt: 'University of Florida logo',
  },
  {
    title: 'A.A. & A.S. Degrees',
    org: 'State College of Florida',
    status: 'Completed',
    logo: '/assets/images/web/SCF.webp',
    logoAlt: 'State College of Florida logo',
  },
  {
    title: 'FLMI, ACS, AIRC & ALMI',
    org: 'LOMA designations',
    status: 'Completed',
    logo: '/assets/images/web/LOMA.webp',
    logoAlt: 'LOMA logo',
  },
];
