import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import Button from '../../buttons/Button';

/** Error panel with a retry action. */
export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this content.',
  onRetry,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-danger/25 bg-danger/5 px-6 py-16 text-center"
    >
      <div className="mb-4 rounded-2xl bg-danger/10 p-4">
        <AlertTriangle className="h-8 w-8 text-danger" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry} className="mt-5">
          Try again
        </Button>
      )}
    </motion.div>
  );
}
