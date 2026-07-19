/**
 * Minimal markdown renderer for component README files.
 * Supports: #/##/### headings, unordered lists, fenced code blocks,
 * paragraphs, **bold** and `inline code`. Intentionally tiny — component
 * docs are authored in this constrained subset.
 */

let keySeq = 0;
const k = () => `md-${keySeq++}`;

function renderInline(text) {
  // Split on **bold** and `code` spans.
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={k()}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={k()} className="rounded bg-surface-raised px-1.5 py-0.5 text-[0.85em] text-primary">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/** Convert a markdown string into an array of React elements. */
export function renderMarkdown(markdown) {
  if (!markdown) return [];
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const nodes = [];
  let list = null;
  let codeLines = null;

  const flushList = () => {
    if (list?.length) {
      nodes.push(
        <ul key={k()} className="my-3 list-disc space-y-1.5 pl-6 text-muted">
          {list.map((item) => (
            <li key={k()}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    list = null;
  };

  for (const line of lines) {
    if (codeLines !== null) {
      if (line.startsWith('```')) {
        nodes.push(
          <pre
            key={k()}
            className="my-4 overflow-x-auto rounded-xl bg-secondary/95 p-4 text-sm text-brand-50 dark:bg-background"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        codeLines = null;
      } else {
        codeLines.push(line);
      }
      continue;
    }

    if (line.startsWith('```')) {
      flushList();
      codeLines = [];
    } else if (line.startsWith('### ')) {
      flushList();
      nodes.push(
        <h4 key={k()} className="mt-6 mb-2 text-base font-semibold text-text">
          {renderInline(line.slice(4))}
        </h4>
      );
    } else if (line.startsWith('## ')) {
      flushList();
      nodes.push(
        <h3 key={k()} className="mt-8 mb-3 text-lg font-semibold text-text">
          {renderInline(line.slice(3))}
        </h3>
      );
    } else if (line.startsWith('# ')) {
      flushList();
      nodes.push(
        <h2 key={k()} className="mt-8 mb-3 text-2xl font-bold text-text">
          {renderInline(line.slice(2))}
        </h2>
      );
    } else if (line.startsWith('- ')) {
      list = list ?? [];
      list.push(line.slice(2));
    } else if (line.trim() === '') {
      flushList();
    } else {
      flushList();
      nodes.push(
        <p key={k()} className="my-3 leading-relaxed text-muted">
          {renderInline(line)}
        </p>
      );
    }
  }
  flushList();
  return nodes;
}
