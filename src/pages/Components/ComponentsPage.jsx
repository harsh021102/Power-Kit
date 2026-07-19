import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import SearchInput from '../../components/search/SearchInput';
import CategorySidebar from '../../components/filters/CategorySidebar';
import FilterChips from '../../components/filters/FilterChips';
import SortSelect from '../../components/inputs/SortSelect';
import Button from '../../components/buttons/Button';
import ComponentsGrid from './ComponentsGrid';
import RecentlyViewedRow from './RecentlyViewedRow';
import { useCatalog } from '../../hooks/useCatalog';
import { setQuery, selectQuery } from '../../features/search/searchSlice';
import {
  toggleSidebar,
  closeSidebar,
  selectIsSidebarOpen,
} from '../../features/ui/uiSlice';

/**
 * Component catalog: search + category sidebar + tag chips + sorting,
 * feeding a responsive animated grid. All list derivation happens in
 * useCatalog; this file is layout only.
 */
export default function ComponentsPage() {
  const dispatch = useDispatch();
  const query = useSelector(selectQuery);
  const isSidebarOpen = useSelector(selectIsSidebarOpen);
  const { results, availableTags, categoryCounts, isLoading, error, retry } = useCatalog();

  return (
    <>
      <SEO
        title="Components"
        description="Browse the full library of reusable Power Apps YAML components — searchable, filterable and free."
        path="/components"
      />

      <Container className="py-10 sm:py-14">
        {/* Page header */}
        <div className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">Components</h1>
          <p className="mt-2 text-lg text-muted">
            Copy-paste building blocks for Power Apps. Preview, copy the YAML, ship.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <CategorySidebar counts={categoryCounts} />
            </div>
          </aside>

          {/* Mobile sidebar (slide-over) */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                className="fixed inset-0 z-50 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div
                  className="absolute inset-0 bg-secondary/50 backdrop-blur-sm dark:bg-black/60"
                  onClick={() => dispatch(closeSidebar())}
                  aria-hidden="true"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Filter by category"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                  className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-surface p-5 shadow-lifted"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-semibold text-text">Filters</span>
                    <button
                      type="button"
                      onClick={() => dispatch(closeSidebar())}
                      aria-label="Close filters"
                      className="rounded-lg p-1.5 text-muted hover:bg-surface-raised hover:text-text"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <CategorySidebar counts={categoryCounts} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main column */}
          <div className="min-w-0">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center">
              <SearchInput
                value={query}
                onChange={(value) => dispatch(setQuery(value))}
                className="flex-1"
              />
              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => dispatch(toggleSidebar())}
                  className="lg:hidden"
                  aria-label="Open category filters"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Categories
                </Button>
                <SortSelect />
              </div>
            </div>

            <div className="mb-6">
              <FilterChips availableTags={availableTags} />
            </div>

            <RecentlyViewedRow />

            <p className="mb-4 text-sm text-muted" role="status">
              {isLoading ? 'Loading components…' : `${results.length} component${results.length === 1 ? '' : 's'}`}
            </p>

            <ComponentsGrid
              components={results}
              isLoading={isLoading}
              error={error}
              onRetry={retry}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
