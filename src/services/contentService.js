import { httpClient } from './httpClient';
import { CONTENT_BASE_URL } from '../constants/config';

/**
 * Content service — the ONLY module that knows how component content is
 * stored and addressed. UI code always goes through these functions, so the
 * local JSON files can later be replaced by any object store or database
 * without touching a single component.
 *
 * Layout on disk (mirrors a future bucket layout):
 *   content/index.json                        — lightweight catalog
 *   content/components/<id>/metadata.json     — full metadata
 *   content/components/<id>/code.yaml         — Power Apps YAML source
 *   content/components/<id>/README.md         — documentation
 *   content/components/<id>/preview.svg       — preview image
 *   content/components/<id>/assets.zip        — downloadable bundle
 */

// In-flight/settled promise caches — the catalog and each component's files
// are fetched at most once per session.
const cache = new Map();

function cached(key, loader) {
  if (!cache.has(key)) {
    const promise = loader().catch((error) => {
      cache.delete(key); // allow retry after a failure
      throw error;
    });
    cache.set(key, promise);
  }
  return cache.get(key);
}

/** Resolve a file inside a component folder to a public URL. */
export function componentAssetUrl(id, file) {
  return `${CONTENT_BASE_URL}/components/${id}/${file}`;
}

/** Fetch the lightweight catalog (the only thing loaded up-front). */
export function fetchIndex() {
  return cached('index', async () => {
    const { data } = await httpClient.get('/index.json');
    return data;
  });
}

/** Fetch full metadata for one component (lazy, on detail view). */
export function fetchMetadata(id) {
  return cached(`meta:${id}`, async () => {
    const { data } = await httpClient.get(`/components/${id}/metadata.json`);
    return data;
  });
}

/** Fetch the raw YAML source for one component. */
export function fetchYaml(id) {
  return cached(`yaml:${id}`, async () => {
    const { data } = await httpClient.get(`/components/${id}/code.yaml`, {
      responseType: 'text',
      transformResponse: [(value) => value], // keep YAML as plain text
    });
    return data;
  });
}

/** Fetch the README markdown for one component. */
export function fetchReadme(id) {
  return cached(`readme:${id}`, async () => {
    const { data } = await httpClient.get(`/components/${id}/README.md`, {
      responseType: 'text',
      transformResponse: [(value) => value],
    });
    return data;
  });
}

/** Fetch everything the detail page needs, in parallel. */
export async function fetchComponent(id) {
  const [metadata, yaml, readme] = await Promise.all([
    fetchMetadata(id),
    fetchYaml(id),
    fetchReadme(id).catch(() => ''), // README is optional
  ]);
  return { metadata, yaml, readme };
}
