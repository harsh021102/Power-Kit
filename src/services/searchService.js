import Fuse from 'fuse.js';

/**
 * Search service — wraps Fuse.js so the rest of the app never touches the
 * search engine directly. Swapping in a server-side search API later only
 * changes this file.
 */

const FUSE_OPTIONS = {
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: 'title', weight: 2 },
    { name: 'tags', weight: 1.5 },
    { name: 'description', weight: 1 },
    { name: 'category', weight: 0.8 },
  ],
};

// Cache the Fuse index per component array (rebuilt only when the catalog changes).
let fuse = null;
let indexedList = null;

function getFuse(components) {
  if (fuse === null || indexedList !== components) {
    fuse = new Fuse(components, FUSE_OPTIONS);
    indexedList = components;
  }
  return fuse;
}

/**
 * Fuzzy-search the catalog. Empty queries return the full list untouched.
 * @param {Array} components - catalog entries from index.json
 * @param {string} query
 * @returns {Array} matching components, best matches first
 */
export function searchComponents(components, query) {
  const trimmed = query?.trim();
  if (!trimmed) return components;
  return getFuse(components)
    .search(trimmed)
    .map((result) => result.item);
}
