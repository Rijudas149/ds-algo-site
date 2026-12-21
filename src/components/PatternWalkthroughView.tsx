import React from 'react';
import { BookOpen, Flame, HelpCircle, Terminal, Zap } from 'lucide-react';
import { ApproachDetail, CPProblem, PatternWalkthrough } from '../types/content';
import { CodeBlock } from './CodeBlock';

interface PatternWalkthroughViewProps {
  walkthrough: PatternWalkthrough;
  problems: CPProblem[];
  preferredLang: 'cpp' | 'python';
  onChangeLang: (lang: 'cpp' | 'python') => void;
}

function Paragraphs({
  paragraphs,
  className,
}: {
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div className={className ?? 'space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7'}>
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function ApproachCard({
  kind,
  approach,
  preferredLang,
  onChangeLang,
}: {
  kind: 'brute' | 'improved';
  approach: ApproachDetail;
  preferredLang: 'cpp' | 'python';
  onChangeLang: (lang: 'cpp' | 'python') => void;
}) {
  const brute = kind === 'brute';
  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
        brute
          ? 'border-rose-200 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/15'
          : 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/15'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4
          className={`text-base sm:text-lg font-bold flex items-center gap-2 ${
            brute
              ? 'text-rose-700 dark:text-rose-300'
              : 'text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {brute ? <Flame className="w-5 h-5 shrink-0" /> : <Zap className="w-5 h-5 shrink-0" />}
          <span>
            {brute ? 'Brute force' : 'Improved method'}: {approach.title}
          </span>
        </h4>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span
            className={`px-2.5 py-1 rounded-lg font-semibold ${
              brute
                ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200'
                : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            TC: {approach.timeComplexity}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
            SC: {approach.spaceComplexity}
          </span>
        </div>
      </div>

      <Paragraphs paragraphs={approach.explanation} />

      <div className="space-y-1.5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Terminal className={`w-3.5 h-3.5 ${brute ? 'text-rose-500' : 'text-emerald-500'}`} />
          <span>Pseudocode</span>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 overflow-x-auto">
          <pre
            className={`text-xs sm:text-[13px] leading-6 ${
              brute ? 'text-rose-200/90' : 'text-emerald-200/95'
            }`}
          >
            <code>{approach.pseudocode}</code>
          </pre>
        </div>
      </div>

      <CodeBlock
        snippet={{
          title: brute
            ? 'Brute force implementation (C++17 & Python 3)'
            : 'Improved implementation (C++17 & Python 3)',
          cpp: approach.cpp,
          python: approach.python,
        }}
        preferredLang={preferredLang}
        onChangeLang={onChangeLang}
      />
    </div>
  );
}

export const PatternWalkthroughView: React.FC<PatternWalkthroughViewProps> = ({
  walkthrough,
  problems,
  preferredLang,
  onChangeLang,
}) => {
  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/25 p-5 sm:p-6 space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
          <BookOpen className="w-5 h-5 shrink-0" />
          <span>What this pattern is</span>
        </h3>
        <Paragraphs paragraphs={walkthrough.whatIsPattern} />
      </div>

      {walkthrough.subpatterns.map((sub, idx) => (
        <article
          key={sub.title}
          className="space-y-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/40 p-4 sm:p-5"
        >
          <header className="space-y-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              Sub-pattern {idx + 1}. {sub.title}
            </h3>
            <Paragraphs paragraphs={sub.whatItIs} />
          </header>

          <ApproachCard
            kind="brute"
            approach={sub.bruteForce}
            preferredLang={preferredLang}
            onChangeLang={onChangeLang}
          />
          <ApproachCard
            kind="improved"
            approach={sub.improved}
            preferredLang={preferredLang}
            onChangeLang={onChangeLang}
          />

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-500" />
              <span>Problems this sub-pattern solves</span>
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {sub.questions.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 space-y-1.5"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{item.question}</div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.idea}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}

      {problems.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Coding question links for this pattern
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            These are the curated Codeforces, AtCoder, and CodeChef problems attached to this
            pattern. Open one after you can state which sub-pattern it is and what the brute
            force would have cost.
          </p>
          <div className="space-y-2">
            {problems.map((prob) => (
              <a
                key={prob.id}
                href={prob.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3 hover:border-indigo-300 dark:hover:border-indigo-500/40"
              >
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold text-indigo-700 dark:text-indigo-300">{prob.platform}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{prob.title}</span>
                  <span className="text-xs font-mono text-slate-500">{prob.rating}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {prob.subtopic}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {prob.hint}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
