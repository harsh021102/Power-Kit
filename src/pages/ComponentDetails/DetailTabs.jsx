import { Eye, FileCode2, Wrench, FolderDown, BookOpen, HelpCircle } from 'lucide-react';
import Tabs from '../../components/common/Tabs';
import Accordion from '../../components/common/Accordion';
import CodeViewer from '../../components/code/CodeViewer';
import PreviewCard from '../../components/preview/PreviewCard';
import DownloadCard from '../../components/download/DownloadCard';
import EmptyState from '../../components/common/states/EmptyState';
import InstallationSteps from './InstallationSteps';
import { renderMarkdown } from '../../utils/markdown';

/**
 * Detail page tab set. Tabs are derived from the component's data:
 * Assets/FAQ tabs only appear when the component provides them.
 */
export default function DetailTabs({ metadata, yaml, readme, previewUrl }) {
  const tabs = [
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'code', label: 'Code', icon: FileCode2 },
    { id: 'installation', label: 'Installation', icon: Wrench },
    ...(metadata.assets?.length ? [{ id: 'assets', label: 'Assets', icon: FolderDown }] : []),
    ...(readme ? [{ id: 'examples', label: 'Examples & docs', icon: BookOpen }] : []),
    ...(metadata.faq?.length ? [{ id: 'faq', label: 'FAQ', icon: HelpCircle }] : []),
  ];

  return (
    <Tabs tabs={tabs} className="mt-10">
      {(active) => {
        switch (active) {
          case 'preview':
            return (
              <PreviewCard
                src={previewUrl}
                alt={`${metadata.title} preview`}
                title={metadata.title}
              />
            );
          case 'code':
            return <CodeViewer code={yaml} filename={`${metadata.id}.yaml`} />;
          case 'installation':
            return <InstallationSteps metadata={metadata} yaml={yaml} />;
          case 'assets':
            return (
              <div className="grid gap-4 md:grid-cols-2">
                {metadata.assets.map((asset) => (
                  <DownloadCard key={asset.file} componentId={metadata.id} asset={asset} />
                ))}
              </div>
            );
          case 'examples':
            return readme ? (
              <article className="max-w-3xl">{renderMarkdown(readme)}</article>
            ) : (
              <EmptyState title="No documentation yet" message="This component has no extended docs." />
            );
          case 'faq':
            return (
              <div className="max-w-3xl">
                <Accordion items={metadata.faq.map((item) => ({ question: item.q, answer: item.a }))} />
              </div>
            );
          default:
            return null;
        }
      }}
    </Tabs>
  );
}
