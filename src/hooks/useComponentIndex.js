import { useCallback } from 'react';
import { fetchIndex } from '../services/contentService';
import { useAsync } from './useAsync';

/**
 * Load the component catalog (content/index.json).
 * The service layer caches the response, so any number of consumers share
 * one network request per session.
 */
export function useComponentIndex() {
  const loader = useCallback(() => fetchIndex(), []);
  const { data, isLoading, error, retry } = useAsync(loader);
  return {
    components: data?.components ?? [],
    isLoading,
    error,
    retry,
  };
}
