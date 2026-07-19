import { Check, Copy } from 'lucide-react';
import Button from '../../components/buttons/Button';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

/** Step-by-step install guide, personalized with the component's data. */
export default function InstallationSteps({ metadata, yaml }) {
  const { copy, isCopied } = useCopyToClipboard({ successMessage: 'YAML copied to clipboard' });
  const hasAssets = Boolean(metadata.assets?.some((asset) => asset.type === 'zip'));

  const steps = [
    {
      title: 'Copy the YAML',
      body: 'Use the button below (or the Code tab) to copy the component source to your clipboard.',
      action: (
        <Button size="sm" onClick={() => copy(yaml)}>
          {isCopied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {isCopied ? 'Copied!' : 'Copy YAML'}
        </Button>
      ),
    },
    ...(hasAssets
      ? [
          {
            title: 'Upload the assets',
            body: 'Download the asset bundle from the Assets tab and upload its files to your app via Media > Add media, so image references resolve.',
          },
        ]
      : []),
    {
      title: 'Paste into Power Apps Studio',
      body: 'Open your canvas app, select the target screen in the tree view, and press Ctrl+V. Studio recreates every control with its properties.',
    },
    {
      title: 'Adjust and theme',
      body: 'All controls are named and grouped. Update colors, text and formulas to match your app — the structure is yours to customize.',
    },
  ];

  return (
    <div className="max-w-3xl">
      <ol className="space-y-6">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-text">{step.title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
              {step.action && <div className="mt-3">{step.action}</div>}
            </div>
          </li>
        ))}
      </ol>

      {metadata.dependencies?.length > 0 && (
        <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/10 p-5">
          <h3 className="font-semibold text-text">Requirements</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {metadata.dependencies.map((dependency) => (
              <li key={dependency}>{dependency}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
