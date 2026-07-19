/**
 * Trigger a browser download for a same-origin asset URL.
 * @param {string} url - Absolute or root-relative URL of the file.
 * @param {string} [filename] - Suggested filename; defaults to the URL basename.
 */
export function downloadAsset(url, filename) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename || url.split('/').pop() || 'download';
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/**
 * Download in-memory text as a file (used for "Download YAML").
 */
export function downloadText(text, filename, mime = 'text/yaml') {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  downloadAsset(url, filename);
  URL.revokeObjectURL(url);
}
