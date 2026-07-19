/**
 * Join class names, skipping falsy values.
 * Tiny local alternative to clsx — keeps the dependency graph lean.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
