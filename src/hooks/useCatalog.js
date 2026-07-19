import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useComponentIndex } from './useComponentIndex';
import { useDebouncedValue } from './useDebouncedValue';
import { selectQuery } from '../features/search/searchSlice';
import { selectCategory, selectTags, selectSort } from '../features/filters/filtersSlice';
import { searchComponents } from '../services/searchService';

const SORTERS = {
  popular: (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0),
  recent: (a, b) => new Date(b.updated) - new Date(a.updated),
  name: (a, b) => a.title.localeCompare(b.title),
};

/**
 * The Components page pipeline: catalog → fuzzy search → category/tag
 * filters → sort. All derived state is memoized; Redux only supplies the
 * user's UI choices.
 */
export function useCatalog() {
  const { components, isLoading, error, retry } = useComponentIndex();
  const query = useDebouncedValue(useSelector(selectQuery));
  const category = useSelector(selectCategory);
  const tags = useSelector(selectTags);
  const sort = useSelector(selectSort);

  const results = useMemo(() => {
    let list = searchComponents(components, query);
    if (category !== 'all') {
      list = list.filter((component) => component.category === category);
    }
    if (tags.length > 0) {
      list = list.filter((component) => tags.every((tag) => component.tags?.includes(tag)));
    }
    // Keep relevance order while searching; otherwise apply the chosen sort.
    if (!query.trim()) {
      list = [...list].sort(SORTERS[sort] ?? SORTERS.popular);
    }
    return list;
  }, [components, query, category, tags, sort]);

  /** Tags available under the current category, for the filter chips. */
  const availableTags = useMemo(() => {
    const pool =
      category === 'all'
        ? components
        : components.filter((component) => component.category === category);
    return [...new Set(pool.flatMap((component) => component.tags ?? []))].sort();
  }, [components, category]);

  /** Component count per category, for sidebar badges. */
  const categoryCounts = useMemo(() => {
    const counts = { all: components.length };
    for (const component of components) {
      counts[component.category] = (counts[component.category] ?? 0) + 1;
    }
    return counts;
  }, [components]);

  return { results, availableTags, categoryCounts, isLoading, error, retry };
}
