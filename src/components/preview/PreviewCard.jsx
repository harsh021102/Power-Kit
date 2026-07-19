import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Modal from '../common/Modal';

/**
 * Large component preview with a zoom-to-modal action.
 * Used on the detail page's Preview tab.
 */
export default function PreviewCard({ src, alt, title }) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <figure className="group relative overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-soft">
        <img src={src} alt={alt} loading="lazy" className="w-full object-cover" />
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label="Zoom preview image"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface/90 text-muted opacity-0 shadow-soft backdrop-blur transition-all duration-200 hover:text-primary focus-visible:opacity-100 group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </figure>

      <Modal isOpen={isZoomed} onClose={() => setIsZoomed(false)} title={title} className="max-w-5xl">
        <img src={src} alt={alt} className="w-full rounded-xl" />
      </Modal>
    </>
  );
}
