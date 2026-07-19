import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { copyToClipboard } from '../utils/copyToClipboard';
import { addToast } from '../features/ui/uiSlice';

/**
 * Copy text with built-in "copied" state (for button feedback) and a
 * global success/error toast.
 */
export function useCopyToClipboard({ successMessage = 'Copied to clipboard' } = {}) {
  const dispatch = useDispatch();
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(
    async (text) => {
      const ok = await copyToClipboard(text);
      if (ok) {
        setIsCopied(true);
        dispatch(addToast({ message: successMessage, variant: 'success' }));
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setIsCopied(false), 2000);
      } else {
        dispatch(addToast({ message: 'Copy failed — please copy manually', variant: 'danger' }));
      }
      return ok;
    },
    [dispatch, successMessage]
  );

  return { copy, isCopied };
}
