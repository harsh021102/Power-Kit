import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  toggleTag,
  clearFilters,
  selectTags,
  selectHasActiveFilters,
} from '../../features/filters/filtersSlice';
import { cn } from '../../utils/cn';

/** Toggleable tag chips + "clear all" for the Components page. */
export default function FilterChips({ availableTags }) {
  const dispatch = useDispatch();
  const selectedTags = useSelector(selectTags);
  const hasActiveFilters = useSelector(selectHasActiveFilters);

  if (availableTags.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tag">
      {availableTags.map((tag) => {
        const isSelected = selectedTags.includes(tag);
        return (
          <motion.button
            key={tag}
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => dispatch(toggleTag(tag))}
            aria-pressed={isSelected}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
              isSelected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-surface text-muted hover:border-primary/40 hover:text-text'
            )}
          >
            {tag}
          </motion.button>
        );
      })}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => dispatch(clearFilters())}
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger/10"
        >
          <X className="h-3 w-3" aria-hidden="true" /> Clear filters
        </button>
      )}
    </div>
  );
}
