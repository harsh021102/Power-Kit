import { cn } from '../../utils/cn';

const VARIANTS = {
  default: 'bg-surface-raised text-muted border border-border',
  primary: 'bg-primary/10 text-primary border border-primary/20',
  accent: 'bg-accent/15 text-primary border border-accent/25',
  success: 'bg-success/10 text-success border border-success/20',
};

/** Small pill label for tags, categories and versions. */
export default function Badge({ variant = 'default', className, children, ...rest }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        VARIANTS[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
