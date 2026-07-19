import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import Container from '../../components/common/Container';
import Breadcrumb from '../../components/breadcrumb/Breadcrumb';
import ErrorState from '../../components/common/states/ErrorState';
import DetailHeader from './DetailHeader';
import DetailTabs from './DetailTabs';
import DetailSkeleton from './DetailSkeleton';
import RelatedComponents from './RelatedComponents';
import { useComponentDetails } from '../../hooks/useComponentDetails';
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed';
import { componentAssetUrl } from '../../services/contentService';
import { ROUTES } from '../../constants/routes';
import { getCategory } from '../../constants/categories';

/**
 * Component detail page. Metadata, YAML and README are lazy-loaded on
 * mount via useComponentDetails — nothing is bundled with the app.
 */
export default function ComponentDetailsPage() {
  const { id } = useParams();
  const { metadata, yaml, readme, isLoading, error, retry } = useComponentDetails(id);
  const { recordView } = useRecentlyViewed();

  // Track "recently viewed" once the component successfully loads.
  useEffect(() => {
    if (metadata?.id) recordView(metadata.id);
  }, [metadata?.id, recordView]);

  if (error) {
    return (
      <Container className="py-16">
        <ErrorState
          title="Component not found"
          message={error.message}
          onRetry={retry}
        />
      </Container>
    );
  }

  if (isLoading || !metadata) {
    return (
      <Container className="py-10 sm:py-14">
        <DetailSkeleton />
      </Container>
    );
  }

  const previewUrl = componentAssetUrl(metadata.id, metadata.preview);

  return (
    <>
      <SEO
        title={metadata.title}
        description={metadata.description}
        image={previewUrl}
        path={`/components/${metadata.id}`}
      />

      <Container className="py-10 sm:py-14">
        <Breadcrumb
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Components', to: ROUTES.COMPONENTS },
            { label: getCategory(metadata.category).label, to: ROUTES.COMPONENTS },
            { label: metadata.title },
          ]}
        />

        <DetailHeader metadata={metadata} yaml={yaml} />

        <DetailTabs metadata={metadata} yaml={yaml} readme={readme} previewUrl={previewUrl} />

        <RelatedComponents currentId={metadata.id} category={metadata.category} />
      </Container>
    </>
  );
}
