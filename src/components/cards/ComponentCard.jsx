import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge';
import FavoriteButton from '../common/FavoriteButton';
import { componentPath } from '../../constants/routes';
import { getCategory } from '../../constants/categories';

/**
 * Catalog grid card: preview image, title, category, description, tags.
 * Memoized — the grid can hold hundreds of cards.
 */
function ComponentCard({ component }) {
  const category = getCategory(component.category);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-shadow duration-300 hover:shadow-card"
    >
      <Link
        to={componentPath(component.id)}
        className="block focus-visible:outline-none"
        aria-label={`View ${component.title}`}
      >
        {/* Preview */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-raised">
          <img
            src={component.preview}
            alt={`${component.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 opacity-0 shadow-soft backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
          </span>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-text transition-colors group-hover:text-primary">
              {component.title}
            </h3>
            <Badge variant="primary">{category.label}</Badge>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {component.description}
          </p>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {component.tags?.slice(0, 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
            <Badge variant="accent">v{component.version}</Badge>
          </div>
        </div>
      </Link>

      <FavoriteButton id={component.id} className="absolute left-3 top-3 shadow-soft" />
    </motion.article>
  );
}

export default memo(ComponentCard);
