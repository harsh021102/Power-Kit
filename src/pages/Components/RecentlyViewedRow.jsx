import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { History } from 'lucide-react';
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed';
import { useComponentIndex } from '../../hooks/useComponentIndex';
import { componentPath } from '../../constants/routes';

const MAX_SHOWN = 4;

/** Compact "recently viewed" strip above the grid (localStorage-backed). */
export default function RecentlyViewedRow() {
  const { recentIds } = useRecentlyViewed();
  const { components } = useComponentIndex();

  const recent = useMemo(() => {
    const byId = new Map(components.map((component) => [component.id, component]));
    return recentIds
      .map((id) => byId.get(id))
      .filter(Boolean)
      .slice(0, MAX_SHOWN);
  }, [recentIds, components]);

  if (recent.length === 0) return null;

  return (
    <div className="mb-6">
      <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
        <History className="h-3.5 w-3.5" aria-hidden="true" />
        Recently viewed
      </h2>
      <div className="flex flex-wrap gap-2">
        {recent.map((component) => (
          <Link
            key={component.id}
            to={componentPath(component.id)}
            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-muted shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
          >
            {component.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
