import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { ArtComponent } from './pages/art/art.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export interface RouteSeo {
  description: string;
  index?: boolean;
}

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Dylan Duley',
    data: {
      seo: {
        description:
          'Dylan Duley, senior software engineer and product designer. Skills, experience and education.',
      } satisfies RouteSeo,
    },
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About | Dylan Duley',
    data: {
      seo: {
        description:
          'About Dylan Duley: senior full stack engineer at LIDP, product designer, UF computer science student and artist.',
      } satisfies RouteSeo,
    },
  },
  {
    path: 'portfolio',
    component: PortfolioComponent,
    title: 'Portfolio | Dylan Duley',
    data: {
      seo: {
        description: 'Professional and personal software projects by Dylan Duley.',
      } satisfies RouteSeo,
    },
  },
  {
    path: 'art',
    component: ArtComponent,
    title: 'Art | Dylan Duley',
    data: {
      seo: {
        description: 'Paintings and sketches by Dylan Duley.',
      } satisfies RouteSeo,
    },
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page not found | Dylan Duley',
    data: {
      seo: { description: 'This page could not be found.', index: false } satisfies RouteSeo,
    },
  },
];
