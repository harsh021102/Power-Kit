import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import Container from '../common/Container';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { NAV_LINKS } from '../../constants/navigation';
import { openPalette } from '../../features/search/searchSlice';
import {
  toggleMobileMenu,
  closeMobileMenu,
  selectIsMobileMenuOpen,
} from '../../features/ui/uiSlice';
import { cn } from '../../utils/cn';

const linkClass = ({ isActive }) =>
  cn(
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'text-primary' : 'text-muted hover:bg-surface-raised hover:text-text'
  );

/** Sticky, translucent top navigation with mobile slide-down menu. */
export default function Navbar() {
  const dispatch = useDispatch();
  const isMobileMenuOpen = useSelector(selectIsMobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => dispatch(openPalette())}
            className="flex h-10 items-center gap-2 rounded-xl border border-border bg-surface-raised px-3 text-sm text-muted transition-colors hover:border-primary/40 hover:text-text sm:w-52 sm:justify-between"
            aria-label="Search components (Ctrl+K)"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search…</span>
            </span>
            <kbd className="hidden rounded-md border border-border bg-surface px-1.5 py-0.5 font-sans text-[11px] font-medium sm:inline">
              Ctrl K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface-raised hover:text-text md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <Container className="flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={linkClass}
                  onClick={() => dispatch(closeMobileMenu())}
                >
                  {link.label}
                </NavLink>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
