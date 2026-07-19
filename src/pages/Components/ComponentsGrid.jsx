import { useDispatch } from 'react-redux';
import { AnimatePresence } from 'framer-motion';
import ComponentCard from '../../components/cards/ComponentCard';
import EmptyState from '../../components/common/states/EmptyState';
import ErrorState from '../../components/common/states/ErrorState';
import { ComponentCardSkeleton } from '../../components/common/states/Skeleton';
import { clearFilters } from '../../features/filters/filtersSlice';
import { clearQuery } from '../../features/search/searchSlice';

/** Responsive card grid with loading skeletons and empty/error states. */
export default function ComponentsGrid({ components, isLoading, error, onRetry }) {
  const dispatch = useDispatch();

  if (error) {
    return <ErrorState message={error.message} onRetry={onRetry} />;
  }

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <ComponentCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (components.length === 0) {
    return (
      <EmptyState
        title="No components found"
        message="Try a different search term, or clear your filters to see the full library."
        actionLabel="Clear search & filters"
        onAction={() => {
          dispatch(clearFilters());
          dispatch(clearQuery());
        }}
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {components.map((component) => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </AnimatePresence>
    </div>
  );
}
