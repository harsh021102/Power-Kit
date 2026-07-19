import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpDown } from 'lucide-react';
import { setSort, selectSort } from '../../features/filters/filtersSlice';
import { SORT_OPTIONS } from '../../constants/categories';

/** Sort order dropdown for the catalog grid. */
export default function SortSelect() {
  const dispatch = useDispatch();
  const sort = useSelector(selectSort);

  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">Sort components</span>
      <select
        value={sort}
        onChange={(event) => dispatch(setSort(event.target.value))}
        className="h-10 cursor-pointer rounded-xl border border-border bg-surface px-3 text-sm font-medium text-text shadow-soft transition-colors focus:border-primary"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
