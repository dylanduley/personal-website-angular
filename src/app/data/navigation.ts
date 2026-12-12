export interface NavLink {
  path: string;
  label: string;
  exact: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { path: '/', label: 'Home', exact: true },
  { path: '/about', label: 'About', exact: false },
  { path: '/portfolio', label: 'Portfolio', exact: false },
  { path: '/art', label: 'Art', exact: false },
];
