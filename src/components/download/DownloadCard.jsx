import { useDispatch } from 'react-redux';
import { Download, FileArchive, FileCode2, FileText, Image } from 'lucide-react';
import Button from '../buttons/Button';
import { downloadAsset } from '../../utils/downloadAsset';
import { componentAssetUrl } from '../../services/contentService';
import { addToast } from '../../features/ui/uiSlice';

const TYPE_ICONS = {
  zip: FileArchive,
  yaml: FileCode2,
  image: Image,
  doc: FileText,
};

/**
 * Reusable download row for a component asset.
 * @param {{ componentId:string, asset:{file:string,label:string,size?:string,type?:string} }} props
 */
export default function DownloadCard({ componentId, asset }) {
  const dispatch = useDispatch();
  const Icon = TYPE_ICONS[asset.type] ?? FileText;

  const handleDownload = () => {
    downloadAsset(componentAssetUrl(componentId, asset.file), asset.file);
    dispatch(addToast({ message: `Downloading ${asset.file}`, variant: 'info' }));
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 shadow-soft transition-colors hover:border-primary/30">
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text">{asset.label}</p>
          <p className="truncate text-xs text-muted">
            {asset.file}
            {asset.size ? ` · ${asset.size}` : ''}
          </p>
        </div>
      </div>
      <Button variant="secondary" size="sm" onClick={handleDownload} aria-label={`Download ${asset.label}`}>
        <Download className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Download</span>
      </Button>
    </div>
  );
}
