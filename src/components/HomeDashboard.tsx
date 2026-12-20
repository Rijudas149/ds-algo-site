import React from 'react';
import {
  BookOpen,
  Layers,
  Code2,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Link2,
  Compass,
} from 'lucide-react';
import {
  allTopics,
  dsAlgoTopics,
  patternTopics,
  getCategoriesForSection,
} from '../data';
import { SectionType } from '../types/content';

interface HomeDashboardProps {
  completedTopics: string[];
  solvedProblems: string[];
  onSelectTopic: (topicId: string) => void;
  onSelectSection: (section: SectionType) => void;
  onOpenAdvisor: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  completedTopics,
  solvedProblems,
  onSelectTopic,
  onSelectSection,
  onOpenAdvisor,
}) => {
  const totalProblems = allTopics.reduce((acc, t) => acc + t.problems.length, 0);
  const dsCategories = getCategoriesForSection('ds-algo');
  const patternCategories = getCategoriesForSection('patterns');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero */}
      <section className="relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white via-indigo-50/40 to-emerald-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 p-6 sm:p-10 overflow-hidden shadow-sm dark:shadow-none">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Encyclopedia for Interviews, Work &amp; Competitive Programming</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Master Every <span className="text-indigo-600 dark:text-indigo-400">DS &amp; Algo</span> Concept and{' '}
            <span className="text-emerald-600 dark:text-emerald-400">CP Pattern</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Every core Data Structure, Algorithm, and Competitive Programming pattern explained in
            minute detail — complete with invariants, edge cases, complexity tables, pseudocode,
            step-by-step dry runs, production-ready <strong className="text-slate-900 dark:text-white">C++17 &amp; Python 3</strong>{' '}
            templates, cross-linked references, and curated practice problems strictly from{' '}
            <strong className="text-sky-600 dark:text-sky-300">Codeforces</strong>,{' '}
            <strong className="text-emerald-600 dark:text-emerald-300">AtCoder</strong>, and{' '}
            <strong className="text-amber-600 dark:text-amber-300">CodeChef</strong>.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onSelectSection('ds-algo');
                onSelectTopic(dsAlgoTopics[0].id);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start Section 1: DS &amp; Algo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectSection('patterns');
                onSelectTopic(patternTopics[0].id);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Start Section 2: Coding Patterns</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenAdvisor}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:border-indigo-400 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4 text-indigo-500" />
              <span>Constraint → Pattern Advisor</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 shadow-xs dark:shadow-none">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>DS &amp; Algo Topics</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {dsAlgoTopics.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {dsAlgoTopics.filter((t) => completedTopics.includes(t.id)).length} completed
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 shadow-xs dark:shadow-none">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Coding Patterns</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {patternTopics.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {patternTopics.filter((t) => completedTopics.includes(t.id)).length} completed
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 shadow-xs dark:shadow-none">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>Curated CP Problems</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalProblems}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {solvedProblems.length} solved (CF / AtCoder / CC)
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 shadow-xs dark:shadow-none">
          <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-4 h-4" />
            <span>Dual Language</span>
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            C++ &amp; Py
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            + Pseudocode &amp; Dry Runs
          </div>
        </div>
      </section>

      {/* Section 1 Curriculum */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30 text-sm font-extrabold">
              1
            </span>
            Section 1: Complete DS &amp; Algorithms
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            From Asymptotic Analysis and Bitmasks to Segment Trees, Dinic&apos;s Max-Flow, DP, Strings, and Geometry.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dsCategories.map(({ category, topics }) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 hover:border-indigo-400 dark:hover:border-indigo-500/40 transition-colors shadow-xs dark:shadow-none"
            >
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-300 mb-3">
                {category}
              </h3>
              <ul className="space-y-1.5">
                {topics.map((topic) => {
                  const done = completedTopics.includes(topic.id);
                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTopic(topic.id)}
                        className="w-full flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white py-1 px-2 -mx-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                      >
                        <span className="truncate">{topic.title}</span>
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2 Curriculum */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 text-sm font-extrabold">
              2
            </span>
            Section 2: Interview &amp; CP Problem-Solving Patterns
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Every pattern directly cross-links back to the underlying DS &amp; Algo concepts it uses.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {patternCategories.map(({ category, topics }) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 hover:border-emerald-400 dark:hover:border-emerald-500/40 transition-colors shadow-xs dark:shadow-none"
            >
              <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-300 mb-3">
                {category}
              </h3>
              <ul className="space-y-1.5">
                {topics.map((topic) => {
                  const done = completedTopics.includes(topic.id);
                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTopic(topic.id)}
                        className="w-full flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white py-1 px-2 -mx-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                      >
                        <span className="truncate">{topic.title}</span>
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
