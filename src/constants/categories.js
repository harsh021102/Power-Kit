import {
  LayoutGrid,
  Navigation,
  MousePointerClick,
  FormInput,
  CreditCard,
  Table2,
  TextCursorInput,
} from 'lucide-react';

/**
 * Component categories. `id` must match the `category` field used in
 * content/index.json entries (lowercase).
 */
export const CATEGORIES = [
  { id: 'all', label: 'All components', icon: LayoutGrid },
  { id: 'navigation', label: 'Navigation', icon: Navigation },
  { id: 'buttons', label: 'Buttons', icon: MousePointerClick },
  { id: 'forms', label: 'Forms', icon: FormInput },
  { id: 'cards', label: 'Cards', icon: CreditCard },
  { id: 'data', label: 'Data', icon: Table2 },
  { id: 'inputs', label: 'Inputs', icon: TextCursorInput },
];

export const getCategory = (id) =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const SORT_OPTIONS = [
  { id: 'popular', label: 'Most popular' },
  { id: 'recent', label: 'Recently updated' },
  { id: 'name', label: 'Name (A–Z)' },
];
