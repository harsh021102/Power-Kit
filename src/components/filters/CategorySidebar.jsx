import { useDispatch, useSelector } from 'react-redux';
import { setCategory, selectCategory } from '../../features/filters/filtersSlice';
import { closeSidebar } from '../../features/ui/uiSlice';
import { CATEGORIES } from '../../constants/categories';
import { cn } from '../../utils/cn';

/**
 * Category navigation for the Components page.
 * Rendered inline on desktop and inside a slide-over on mobile.
 */
export default function CategorySidebar({ counts = {} }) {
  const dispatch = useDispatch();
  const activeCategory = useSelector(selectCategory);

  return (
    <nav aria-label="Component categories">
      <h2 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
        Categories
      </h2>
      <ul className="space-y-1">
        {CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory;
          const Icon = category.icon;
          const count = counts[category.id] ?? 0;
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => {
                  dispatch(setCategory(category.id));
                  dispatch(closeSidebar());
                }}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:bg-surface-raised hover:text-text'
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {category.label}
                </span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs',
                    isActive ? 'bg-primary/15 text-primary' : 'bg-surface-raised text-muted'
                  )}
                >
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
