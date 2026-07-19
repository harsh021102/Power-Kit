import { ROUTES } from './routes';

/** Primary navbar links. */
export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME, end: true },
  { label: 'Components', to: ROUTES.COMPONENTS },
  { label: 'Docs', to: ROUTES.DOCS },
  { label: 'About', to: ROUTES.ABOUT },
];

/** Footer link columns. */
export const FOOTER_COLUMNS = [
  {
    title: 'Library',
    links: [
      { label: 'Components', to: ROUTES.COMPONENTS },
      { label: 'Documentation', to: ROUTES.DOCS },
      { label: 'About', to: ROUTES.ABOUT },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Getting started', to: ROUTES.DOCS },
      { label: 'Importing YAML', to: `${ROUTES.DOCS}#importing-yaml` },
      { label: 'Best practices', to: `${ROUTES.DOCS}#best-practices` },
    ],
  },
];
