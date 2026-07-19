import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Breadcrumb trail.
 * @param {{ items: Array<{label:string, to?:string}> }} props - last item is the current page.
 */
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
              )}
              <li>
                {isLast || !item.to ? (
                  <span aria-current={isLast ? 'page' : undefined} className="font-medium text-text">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="text-muted transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
