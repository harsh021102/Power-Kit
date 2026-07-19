import { useMemo } from 'react';
import ComponentCard from '../../components/cards/ComponentCard';
import { useComponentIndex } from '../../hooks/useComponentIndex';

const MAX_RELATED = 3;

/** Other components from the same category (data-driven, from the index). */
export default function RelatedComponents({ currentId, category }) {
  const { components } = useComponentIndex();

  const related = useMemo(
    () =>
      components
        .filter((component) => component.category === category && component.id !== currentId)
        .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
        .slice(0, MAX_RELATED),
    [components, category, currentId]
  );

  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 border-t border-border pt-12">
      <h2 id="related-heading" className="mb-6 text-2xl font-bold tracking-tight text-text">
        Related components
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((component) => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </div>
    </section>
  );
}
