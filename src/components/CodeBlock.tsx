import React, { useState, useMemo } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import { CodeSnippet } from '../types/content';

interface CodeBlockProps {
  snippet: CodeSnippet;
  preferredLang: 'cpp' | 'python';
  onChangeLang: (lang: 'cpp' | 'python') => void;
}

const CPP_KEYWORDS = new Set([
  'include', 'using', 'namespace', 'std', 'struct', 'class', 'public', 'private',
  'const', 'static', 'auto', 'return', 'if', 'else', 'for', 'while', 'do', 'break',
  'continue', 'true', 'false', 'nullptr', 'template', 'typename', 'void', 'int',
  'long', 'double', 'bool', 'char', 'size_t', 'uint64_t', 'int64_t', 'string',
  'vector', 'pair', 'tuple', 'array', 'queue', 'deque', 'stack', 'priority_queue',
  'unordered_map', 'unordered_set', 'map', 'set', 'function',
]);

const PY_KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not',
  'and', 'or', 'is', 'None', 'True', 'False', 'import', 'from', 'as', 'nonlocal',
  'global', 'break', 'continue', 'pass', 'lambda', 'yield', 'with', 'try', 'except',
  'int', 'str', 'float', 'bool', 'list', 'dict', 'set', 'tuple', 'range', 'len',
  'min', 'max', 'sum', 'sorted', 'enumerate', 'zip', 'self',
]);

function highlightLine(line: string, lang: 'cpp' | 'python'): React.ReactNode[] {
  // Comment detection
  if (lang === 'cpp') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return [<span key="pre" className="text-fuchsia-400">{line}</span>];
    }
  }

  const commentIdx =
    lang === 'cpp' ? line.indexOf('//') : line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const keywords = lang === 'cpp' ? CPP_KEYWORDS : PY_KEYWORDS;
  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:e[+-]?\d+)?(?:ULL|LL|u|l)?\b|\b[A-Za-z_]\w*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(codePart.slice(lastIdx, match.index));
    }
    const tok = match[0];
    if (tok.startsWith('"') || tok.startsWith("'")) {
      nodes.push(
        <span key={match.index} className="text-amber-300">
          {tok}
        </span>
      );
    } else if (/^\d/.test(tok)) {
      nodes.push(
        <span key={match.index} className="text-orange-300">
          {tok}
        </span>
      );
    } else if (keywords.has(tok)) {
      nodes.push(
        <span key={match.index} className="text-sky-400 font-medium">
          {tok}
        </span>
      );
    } else {
      nodes.push(tok);
    }
    lastIdx = match.index + tok.length;
  }

  if (lastIdx < codePart.length) {
    nodes.push(codePart.slice(lastIdx));
  }
  if (commentPart) {
    nodes.push(
      <span key="cmt" className="text-slate-500 italic">
        {commentPart}
      </span>
    );
  }
  return nodes;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  snippet,
  preferredLang,
  onChangeLang,
}) => {
  const [copied, setCopied] = useState(false);
  const activeCode = preferredLang === 'cpp' ? snippet.cpp : snippet.python;

  const highlightedLines = useMemo(
    () => activeCode.split('\n').map((line) => highlightLine(line, preferredLang)),
    [activeCode, preferredLang]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback ignored
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <Code2 className="w-4 h-4 text-indigo-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-200 truncate">
            {snippet.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
            <button
              type="button"
              onClick={() => onChangeLang('cpp')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                preferredLang === 'cpp'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              C++17
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('python')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                preferredLang === 'python'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Python 3
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {snippet.description && (
        <div className="px-4 py-2 text-xs text-slate-400 bg-slate-950/60 border-b border-slate-800/70">
          {snippet.description}
        </div>
      )}

      <div className="overflow-x-auto bg-slate-950 p-4">
        <pre className="text-[13px] leading-6 text-slate-200">
          <code>
            {highlightedLines.map((nodes, idx) => (
              <div key={idx} className="table-row hover:bg-slate-900/60">
                <span className="table-cell select-none pr-4 text-right text-slate-600 text-xs w-8">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">{nodes}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
