import React from 'react';
import { Flame, Zap, HelpCircle, Terminal } from 'lucide-react';
import { PatternWalkthrough } from '../types/content';
import { CodeBlock } from './CodeBlock';

interface PatternWalkthroughViewProps {
  walkthrough: PatternWalkthrough;
  preferredLang: 'cpp' | 'python';
  onChangeLang: (lang: 'cpp' | 'python') => void;
}

export const PatternWalkthroughView: React.FC<PatternWalkthroughViewProps> = ({
  walkthrough,
  preferredLang,
  onChangeLang,
}) => {
  const { problemTitle, bruteForce, improved, classicQuestions } = walkthrough;

  return (
    <div className="space-y-8">
      {/* Problem Framing Banner */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-950/25 px-5 py-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Anchor Problem Comparison (Brute Force → Optimal Pattern)
        </div>
        <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
          {problemTitle}
        </div>
      </div>

      {/* 1. Brute Force Method */}
      <div className="rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/15 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <Flame className="w-5 h-5 shrink-0" />
            <span>Step 1: {bruteForce.title}</span>
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 font-semibold">
              TC: {bruteForce.timeComplexity}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
              SC: {bruteForce.spaceComplexity}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
          {bruteForce.explanation}
        </p>

        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-rose-500" />
            <span>Brute Force Pseudocode</span>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 overflow-x-auto">
            <pre className="text-xs sm:text-[13px] leading-6 text-rose-200/90">
              <code>{bruteForce.pseudocode}</code>
            </pre>
          </div>
        </div>

        <CodeBlock
          snippet={{
            title: 'Brute Force Implementation (C++17 & Python 3)',
            cpp: bruteForce.cpp,
            python: bruteForce.python,
          }}
          preferredLang={preferredLang}
          onChangeLang={onChangeLang}
        />
      </div>

      {/* 2. Improved / Optimal Method */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/15 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <Zap className="w-5 h-5 shrink-0" />
            <span>Step 2: {improved.title}</span>
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 font-semibold">
              TC: {improved.timeComplexity}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-semibold">
              SC: {improved.spaceComplexity}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
          {improved.explanation}
        </p>

        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-500" />
            <span>Improved Pattern Pseudocode</span>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 overflow-x-auto">
            <pre className="text-xs sm:text-[13px] leading-6 text-emerald-200/95">
              <code>{improved.pseudocode}</code>
            </pre>
          </div>
        </div>

        <CodeBlock
          snippet={{
            title: 'Improved / Optimal Implementation (C++17 & Python 3)',
            cpp: improved.cpp,
            python: improved.python,
          }}
          preferredLang={preferredLang}
          onChangeLang={onChangeLang}
        />
      </div>

      {/* 3. Classic Questions Solvable by Sub-Pattern */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
          <span>Questions &amp; Problem Types Solvable Using This Pattern</span>
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {classicQuestions.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 space-y-1.5 shadow-xs dark:shadow-none"
            >
              <span className="inline-block text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                {item.subpattern}
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {item.question}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.idea}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
