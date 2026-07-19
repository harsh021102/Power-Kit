import { useCallback } from 'react';
import { fetchComponent } from '../services/contentService';
import { useAsync } from './useAsync';

/**
 * Lazily load everything the detail page needs for one component:
 * metadata, YAML source and README — fetched in parallel, cached by the
 * content service.
 */
export function useComponentDetails(id) {
  const loader = useCallback(() => fetchComponent(id), [id]);
  const { data, isLoading, error, retry } = useAsync(loader);
  return {
    metadata: data?.metadata ?? null,
    yaml: data?.yaml ?? '',
    readme: data?.readme ?? '',
    isLoading,
    error,
    retry,
  };
}
