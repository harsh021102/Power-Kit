import { motion } from 'framer-motion';
import { Check, Copy, Download, User, CalendarDays, GitBranch } from 'lucide-react';
import Badge from '../../components/common/Badge';
import Button from '../../components/buttons/Button';
import FavoriteButton from '../../components/common/FavoriteButton';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { downloadAsset } from '../../utils/downloadAsset';
import { componentAssetUrl } from '../../services/contentService';
import { getCategory } from '../../constants/categories';
import { formatDate } from '../../utils/formatDate';

/** Title, meta row and primary actions (Copy YAML / Download assets). */
export default function DetailHeader({ metadata, yaml }) {
  const { copy, isCopied } = useCopyToClipboard({ successMessage: 'YAML copied to clipboard' });
  const zipAsset = metadata.assets?.find((asset) => asset.type === 'zip');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"
    >
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{getCategory(metadata.category).label}</Badge>
          <Badge variant="accent">v{metadata.version}</Badge>
          {metadata.tags?.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {metadata.title}
          </h1>
          <FavoriteButton id={metadata.id} />
        </div>
        <p className="mt-3 text-lg leading-relaxed text-muted">{metadata.description}</p>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <div className="flex items-center gap-1.5">
            <User className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Author</dt>
            <dd>{metadata.author}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <dt className="sr-only">Last updated</dt>
            <dd>Updated {formatDate(metadata.updated)}</dd>
          </div>
          {metadata.dependencies?.length > 0 && (
            <div className="flex items-center gap-1.5">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <dt className="sr-only">Dependencies</dt>
              <dd>{metadata.dependencies.join(', ')}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="flex shrink-0 flex-wrap gap-3">
        <Button onClick={() => copy(yaml)} aria-label="Copy component YAML">
          {isCopied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {isCopied ? 'Copied!' : 'Copy YAML'}
        </Button>
        {zipAsset && (
          <Button
            variant="secondary"
            onClick={() => downloadAsset(componentAssetUrl(metadata.id, zipAsset.file), zipAsset.file)}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download assets
          </Button>
        )}
      </div>
    </motion.div>
  );
}
