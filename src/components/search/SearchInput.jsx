import { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';

/** Controlled search field with a clear button. */
const SearchInput = forwardRef(function SearchInput(
  { value, onChange, onClear, placeholder = 'Search components…', className, ...rest },
  ref
) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        ref={ref}
        type="search"
        role="searchbox"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-10 text-sm text-text placeholder:text-muted shadow-soft transition-colors focus:border-primary [&::-webkit-search-cancel-button]:hidden"
        {...rest}
      />
      {value && (
        <button
          type="button"
          onClick={onClear ?? (() => onChange(''))}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:text-text"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
});

export default SearchInput;
