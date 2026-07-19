import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import Button from '../../buttons/Button';

/** Friendly empty state with an optional reset action. */
export default function EmptyState({
  icon: Icon = SearchX,
  title = 'Nothing found',
  message = 'Try adjusting your search or filters.',
  actionLabel,
  onAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center"
    >
      <div className="mb-4 rounded-2xl bg-surface-raised p-4">
        <Icon className="h-8 w-8 text-muted" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
