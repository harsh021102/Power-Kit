/** App-wide configuration. */
export const APP_NAME = 'PowerKit';
export const APP_TAGLINE = 'Production-ready YAML components for Microsoft Power Apps';
export const APP_URL = 'https://powerkit.dev';
export const GITHUB_URL = 'https://github.com/powerkit/powerkit';

/** localStorage key namespace. */
export const STORAGE_KEYS = {
  THEME: 'powerkit:theme',
  FAVORITES: 'powerkit:favorites',
  RECENTLY_VIEWED: 'powerkit:recently-viewed',
};

/** Content delivery settings — swap the base to point at S3/R2/Supabase later. */
export const CONTENT_BASE_URL = `${import.meta.env.BASE_URL}content`;

export const RECENTLY_VIEWED_LIMIT = 8;
export const TOAST_DURATION_MS = 2600;
