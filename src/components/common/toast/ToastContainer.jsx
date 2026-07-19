import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { selectToasts, removeToast } from '../../../features/ui/uiSlice';
import { TOAST_DURATION_MS } from '../../../constants/config';
import { cn } from '../../../utils/cn';

const ICONS = {
  success: CheckCircle2,
  danger: AlertCircle,
  info: Info,
};

function ToastItem({ toast }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(removeToast(toast.id)), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [dispatch, toast.id]);

  const Icon = ICONS[toast.variant] ?? Info;

  return (
    <motion.div
      layout
      role="status"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="pointer-events-auto flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-lifted"
    >
      <Icon
        aria-hidden="true"
        className={cn(
          'h-5 w-5 shrink-0',
          toast.variant === 'success' && 'text-success',
          toast.variant === 'danger' && 'text-danger',
          toast.variant === 'info' && 'text-primary'
        )}
      />
      <p className="text-sm font-medium text-text">{toast.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => dispatch(removeToast(toast.id))}
        className="ml-2 rounded-md p-1 text-muted transition-colors hover:text-text"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

/** Global toast stack, bottom-center. Reads from the ui slice. */
export default function ToastContainer() {
  const toasts = useSelector(selectToasts);

  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}
