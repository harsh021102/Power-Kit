import { memo, useMemo, useState } from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Check, Copy, ChevronsUpDown, FileCode2 } from 'lucide-react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { cn } from '../../utils/cn';

SyntaxHighlighter.registerLanguage('yaml', yaml);

const COLLAPSE_LINE_THRESHOLD = 24;

/**
 * YAML code viewer: dark theme, line numbers, copy button, and automatic
 * collapse for long snippets. Memoized — highlighting is expensive.
 */
function CodeViewer({ code, language = 'yaml', filename = 'code.yaml', className }) {
  const { copy, isCopied } = useCopyToClipboard({ successMessage: 'YAML copied to clipboard' });
  const lineCount = useMemo(() => code.split('\n').length, [code]);
  const isCollapsible = lineCount > COLLAPSE_LINE_THRESHOLD;
  const [isExpanded, setIsExpanded] = useState(!isCollapsible);

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-border bg-[#282c34] shadow-card',
        className
      )}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-white/60">
          <FileCode2 className="h-4 w-4" aria-hidden="true" />
          {filename}
          <span className="text-white/30">·</span>
          {lineCount} lines
        </div>
        <button
          type="button"
          onClick={() => copy(code)}
          className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          aria-label="Copy code to clipboard"
        >
          {isCopied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy
            </>
          )}
        </button>
      </div>

      {/* Code */}
      <div className={cn('relative', !isExpanded && 'max-h-[26rem] overflow-hidden')}>
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          showLineNumbers
          wrapLongLines={false}
          customStyle={{ margin: 0, background: 'transparent', fontSize: '0.825rem', padding: '1rem' }}
          lineNumberStyle={{ minWidth: '2.5em', opacity: 0.4 }}
        >
          {code}
        </SyntaxHighlighter>
        {!isExpanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#282c34] to-transparent" />
        )}
      </div>

      {isCollapsible && (
        <button
          type="button"
          onClick={() => setIsExpanded((value) => !value)}
          className="flex w-full items-center justify-center gap-2 border-t border-white/10 py-2.5 text-xs font-semibold text-white/70 transition-colors hover:bg-white/5 hover:text-white"
        >
          <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
          {isExpanded ? 'Collapse' : `Show all ${lineCount} lines`}
        </button>
      )}
    </div>
  );
}

export default memo(CodeViewer);
