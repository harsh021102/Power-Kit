import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const VARIANTS = {
  primary:
    'bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover active:scale-[0.98]',
  secondary:
    'bg-surface text-text border border-border shadow-soft hover:border-primary/40 hover:text-primary active:scale-[0.98]',
  ghost: 'text-muted hover:bg-surface-raised hover:text-text',
  danger: 'bg-danger text-white hover:bg-danger/90 active:scale-[0.98]',
};

const SIZES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-7 text-base gap-2.5 rounded-xl',
};

/**
 * Polymorphic button — renders a <Link> when `to` is given, an <a> when
 * `href` is given, otherwise a <button>.
 */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', to, href, className, children, ...rest },
  ref
) {
  const classes = cn(
    'inline-flex items-center justify-center font-semibold transition-all duration-200 select-none',
    'disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={classes} {...rest}>
      {children}
    </button>
  );
});

export default Button;
