import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Run an async loader tied to the component lifecycle.
 * Handles loading/error state, ignores stale results, and exposes retry().
 *
 * @param {() => Promise<any>} loader - memoized async function
 * @returns {{ data:any, isLoading:boolean, error:Error|null, retry:() => void }}
 */
export function useAsync(loader) {
  const [state, setState] = useState({ data: null, isLoading: true, error: null });
  const runIdRef = useRef(0);

  const run = useCallback(() => {
    const runId = ++runIdRef.current;
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    loader().then(
      (data) => {
        if (runId === runIdRef.current) setState({ data, isLoading: false, error: null });
      },
      (error) => {
        if (runId === runIdRef.current) setState({ data: null, isLoading: false, error });
      }
    );
  }, [loader]);

  useEffect(() => {
    run();
    return () => {
      runIdRef.current += 1; // invalidate in-flight results on unmount/change
    };
  }, [run]);

  return { ...state, retry: run };
}
