import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import Section from '../../../components/common/Section';
import Button from '../../../components/buttons/Button';
import ComponentCard from '../../../components/cards/ComponentCard';
import ErrorState from '../../../components/common/states/ErrorState';
import { ComponentCardSkeleton } from '../../../components/common/states/Skeleton';
import { useComponentIndex } from '../../../hooks/useComponentIndex';
import { ROUTES } from '../../../constants/routes';

const POPULAR_COUNT = 6;

/** Most popular components pulled from the catalog index (data-driven). */
export default function PopularSection() {
  const { components, isLoading, error, retry } = useComponentIndex();

  const popular = useMemo(
    () =>
      [...components]
        .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
        .slice(0, POPULAR_COUNT),
    [components]
  );

  return (
    <Section
      eyebrow="Popular"
      title="Loved by makers"
      subtitle="The components teams copy most — battle-tested across real Power Apps."
    >
      {error ? (
        <ErrorState message={error.message} onRetry={retry} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: POPULAR_COUNT }, (_, index) => (
                <ComponentCardSkeleton key={index} />
              ))
            : popular.map((component) => (
                <ComponentCard key={component.id} component={component} />
              ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Button to={ROUTES.COMPONENTS} variant="secondary" size="lg">
          View all components
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
    </Section>
  );
}
