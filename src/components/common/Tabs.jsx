import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Accessible tab set with an animated active indicator.
 * @param {{ tabs: Array<{id:string,label:string,icon?:import('react').ComponentType}>, defaultTab?: string, children: (activeId:string) => React.ReactNode }} props
 */
export default function Tabs({ tabs, defaultTab, children, className }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const baseId = useId();

  const onKeyDown = (event) => {
    const index = tabs.findIndex((tab) => tab.id === active);
    if (event.key === 'ArrowRight') {
      setActive(tabs[(index + 1) % tabs.length].id);
    } else if (event.key === 'ArrowLeft') {
      setActive(tabs[(index - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Component details"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-border"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={cn(
                'relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-medium transition-colors',
                isActive ? 'text-primary' : 'text-muted hover:text-text'
              )}
            >
              {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId={`${baseId}-indicator`}
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${active}`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="pt-6"
      >
        {children(active)}
      </div>
    </div>
  );
}
