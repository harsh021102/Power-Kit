import { cn } from '../../../utils/cn';

/** Shimmering placeholder block. Compose into larger skeleton layouts. */
export default function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer rounded-lg bg-gradient-to-r from-surface-raised via-border to-surface-raised bg-[length:200%_100%]',
        className
      )}
    />
  );
}

/** Skeleton matching the ComponentCard layout, for grid loading states. */
export function ComponentCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
