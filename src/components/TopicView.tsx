import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  Bookmark,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  Link2,
  Terminal,
  Play,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  Layers,
  Eye,
  EyeOff,
  StickyNote,
} from 'lucide-react';
import { Topic, Platform } from '../types/content';
import { allTopics, topicById } from '../data';
import { CodeBlock } from './CodeBlock';
import { DryRunStepper } from './DryRunStepper';
import { PatternWalkthroughView } from './PatternWalkthroughView';

interface TopicViewProps {
  topic: Topic;
  isCompleted: boolean;
  isBookmarked: boolean;
  solvedProblems: string[];
  note: string;
  preferredLang: 'cpp' | 'python';
  onChangeLang: (lang: 'cpp' | 'python') => void;
  onToggleComplete: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onToggleProblemSolved: (problemId: string) => void;
  onUpdateNote: (topicId: string, text: string) => void;
  onSelectTopic: (topicId: string) => void;
}

const difficultyColors: Record<Topic['difficulty'], string> = {
  Beginner:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  Intermediate:
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  Advanced:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  Expert:
    'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
};

const platformColors: Record<Platform, string> = {
  Codeforces:
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  AtCoder:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  CodeChef:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
};

const JUMP_SECTIONS = [
  { id: 'sec-overview', label: 'What is Pattern / Overview' },
  { id: 'sec-deepdive', label: 'Deep Dive & Proofs' },
  { id: 'sec-walkthrough', label: 'Brute → Optimal', patternsOnly: true },
  { id: 'sec-subconcepts', label: 'Sub-Patterns / Concepts' },
  { id: 'sec-complexity', label: 'Complexity' },
  { id: 'sec-pseudocode', label: 'Pseudocode' },
  { id: 'sec-example', label: 'Dry Run' },
  { id: 'sec-code', label: 'C++ & Py' },
  { id: 'sec-problems', label: 'Coding Links' },
  { id: 'sec-notes', label: 'My Notes' },
];

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  isCompleted,
  isBookmarked,
  solvedProblems,
  note,
  preferredLang,
  onChangeLang,
  onToggleComplete,
  onToggleBookmark,
  onToggleProblemSolved,
  onUpdateNote,
  onSelectTopic,
}) => {
  const [platformFilter, setPlatformFilter] = useState<'ALL' | Platform>('ALL');
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [readPct, setReadPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      setReadPct(height > 0 ? Math.min(100, Math.round((scrollTop / height) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [topic.id]);

  const sectionList = allTopics.filter((t) => t.section === topic.section);
  const curIdx = sectionList.findIndex((t) => t.id === topic.id);
  const prevTopic = curIdx > 0 ? sectionList[curIdx - 1] : null;
  const nextTopic =
    curIdx >= 0 && curIdx < sectionList.length - 1
      ? sectionList[curIdx + 1]
      : null;

  const filteredProblems =
    platformFilter === 'ALL'
      ? topic.problems
      : topic.problems.filter((p) => p.platform === platformFilter);

  const toggleHint = (pid: string) => {
    setRevealedHints((prev) => ({ ...prev, [pid]: !prev[pid] }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative">
      {/* Slim Top Reading Progress Bar */}
      <div className="sticky top-14 z-20 h-1 w-full bg-slate-200/70 dark:bg-slate-800/80">
        <div
          className={`h-full transition-all duration-150 ${
            topic.section === 'ds-algo' ? 'bg-indigo-500' : 'bg-emerald-500'
          }`}
          style={{ width: `${readPct}%` }}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-8 py-7 space-y-10">
        {/* Header */}
        <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold border ${
                topic.section === 'ds-algo'
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
              }`}
            >
              {topic.section === 'ds-algo' ? (
                <BookOpen className="w-3.5 h-3.5" />
              ) : (
                <Layers className="w-3.5 h-3.5" />
              )}
              {topic.section === 'ds-algo' ? 'DS & Algo' : 'Coding Pattern'}
            </span>
            <span className="text-slate-400 dark:text-slate-500">/</span>
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              {topic.category}
            </span>
            <span
              className={`ml-auto px-2.5 py-0.5 rounded-full font-semibold border ${
                difficultyColors[topic.difficulty]
              }`}
            >
              {topic.difficulty}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">
              Freq: {topic.interviewFrequency}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {topic.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            {topic.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onToggleComplete(topic.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              ) : (
                <Circle className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              )}
              <span>{isCompleted ? 'Marked as Mastered' : 'Mark as Mastered'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  isBookmarked ? 'text-amber-500 fill-amber-500' : 'text-slate-400'
                }`}
              />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>

          {/* Quick On-Page Jump Bar */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {JUMP_SECTIONS.filter(
              (s) => !s.patternsOnly || Boolean(topic.patternWalkthrough)
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                  s.patternsOnly
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30 font-semibold'
                    : 'bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300 border-slate-200 dark:border-slate-800'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </header>

        {/* Deep Dive Overview */}
        <section id="sec-overview" className="scroll-mt-20 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {topic.section === 'patterns'
              ? 'What is This Pattern? (Concept & Intuition)'
              : 'In-Depth Concept & Intuition'}
          </h2>
          <div className="space-y-3 text-slate-700 dark:text-slate-300 text-sm sm:text-[15px] leading-7">
            {topic.overview.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* When to Use & Pitfalls */}
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-5 space-y-3">
              <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>When to Recognize &amp; Use</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {topic.whenToUse.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-200 dark:border-amber-500/25 bg-amber-50/70 dark:bg-amber-950/15 p-5 space-y-3">
              <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Common Pitfalls &amp; Edge Cases</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {topic.commonPitfalls.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Textbook Deep-Dive: Internals, Proofs & Theory */}
        {topic.deepDive && topic.deepDive.length > 0 && (
          <section id="sec-deepdive" className="scroll-mt-20 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
              <span>Deep-Dive: Mechanics, Proofs &amp; Internals</span>
            </h2>
            <div className="space-y-5">
              {topic.deepDive.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 sm:p-6 space-y-3.5 shadow-xs dark:shadow-none"
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-indigo-200">
                    {sec.heading}
                  </h3>
                  <div className="space-y-3 text-xs sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
                    {sec.paragraphs.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                  {sec.callout && (
                    <div className="rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border-l-4 border-indigo-500 px-4 py-3 text-xs sm:text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
                      {sec.callout}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Brute Force -> Improved Pattern Walkthrough */}
        {topic.patternWalkthrough && (
          <section id="sec-walkthrough" className="scroll-mt-20 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
              <span>Brute Force → Improved Pattern Method</span>
            </h2>
            <PatternWalkthroughView
              walkthrough={topic.patternWalkthrough}
              problems={topic.problems}
              preferredLang={preferredLang}
              onChangeLang={onChangeLang}
            />
          </section>
        )}

        {/* Sub-Concepts / Sub-Patterns Breakdown */}
        <section id="sec-subconcepts" className="scroll-mt-20 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {topic.section === 'patterns'
              ? 'Sub-Patterns & Minute Details'
              : 'Sub-Concepts & Minute Details'}
          </h2>
          <div className="space-y-4">
            {topic.subConcepts.map((sub, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3 shadow-xs dark:shadow-none"
              >
                <div>
                  <h3 className="text-base font-bold text-indigo-700 dark:text-indigo-300">
                    {idx + 1}. {sub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {sub.summary}
                  </p>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {sub.details.map((d, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span className="text-indigo-500 dark:text-indigo-400 shrink-0 mt-0.5">▸</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                {sub.keyTakeaway && (
                  <div className="rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200">
                    <strong className="text-indigo-700 dark:text-indigo-300">Key Takeaway: </strong>
                    {sub.keyTakeaway}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Complexity Table */}
        <section id="sec-complexity" className="scroll-mt-20 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
            <span>Time &amp; Space Complexity</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs dark:shadow-none">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase text-[11px] tracking-wider">
                  <th className="py-3 px-4 font-semibold">Operation / Variant</th>
                  <th className="py-3 px-4 font-semibold">Average Time</th>
                  <th className="py-3 px-4 font-semibold">Worst Time</th>
                  <th className="py-3 px-4 font-semibold">Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
                {topic.complexities.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                      {row.operation}
                    </td>
                    <td className="py-3 px-4 font-mono text-emerald-700 dark:text-emerald-300">
                      {row.average}
                    </td>
                    <td className="py-3 px-4 font-mono text-amber-700 dark:text-amber-300">
                      {row.worst}
                    </td>
                    <td className="py-3 px-4 font-mono text-sky-700 dark:text-sky-300">
                      {row.space}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pseudocode */}
        <section id="sec-pseudocode" className="scroll-mt-20 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
            <span>{topic.pseudocodeTitle || 'Algorithm & Pseudocode'}</span>
          </h2>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-5 overflow-x-auto shadow-md">
            <pre className="text-xs sm:text-[13px] leading-6 text-emerald-200/95">
              <code>{topic.pseudocode}</code>
            </pre>
          </div>
        </section>

        {/* Interactive Worked Example with Step-by-Step Dry Run */}
        <section id="sec-example" className="scroll-mt-20 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Play className="w-5 h-5 text-sky-500 dark:text-sky-400" />
            <span>Worked Example &amp; Interactive Dry-Run</span>
          </h2>
          <DryRunStepper example={topic.example} />
        </section>

        {/* C++ & Python Implementation */}
        <section id="sec-code" className="scroll-mt-20 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            C++17 &amp; Python 3 Implementation
          </h2>
          <CodeBlock
            snippet={topic.code}
            preferredLang={preferredLang}
            onChangeLang={onChangeLang}
          />
        </section>

        {/* Working Internal Cross-References */}
        {topic.references.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Link2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
              <span>Related DS &amp; Pattern References (Direct Links)</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {topic.references.map((ref) => {
                const target = topicById[ref.topicId];
                if (!target) return null;
                return (
                  <button
                    key={ref.topicId}
                    type="button"
                    onClick={() => onSelectTopic(ref.topicId)}
                    className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-indigo-50/50 dark:hover:bg-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-500/40 p-4 transition-all group cursor-pointer shadow-xs dark:shadow-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-200">
                        {ref.label}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          target.section === 'ds-algo'
                            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                            : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        }`}
                      >
                        {target.section === 'ds-algo' ? 'DS & Algo' : 'Pattern'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {ref.reason}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Curated CP Practice Problems (Strictly Codeforces, AtCoder, CodeChef) */}
        <section id="sec-problems" className="scroll-mt-20 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400" />
              <span>CP Practice Problems (Codeforces / AtCoder / CodeChef)</span>
            </h2>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs">
              {(['ALL', 'Codeforces', 'AtCoder', 'CodeChef'] as const).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setPlatformFilter(plat)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    platformFilter === plat
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>

          {filteredProblems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No problems from {platformFilter} in this module — switch filter to ALL to see all curated problems.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProblems.map((prob) => {
                const solved = solvedProblems.includes(prob.id);
                const showHint = !!revealedHints[prob.id];
                return (
                  <div
                    key={prob.id}
                    className={`rounded-2xl border p-4 transition-all shadow-xs dark:shadow-none ${
                      solved
                        ? 'border-emerald-300 dark:border-emerald-500/35 bg-emerald-50/60 dark:bg-emerald-950/15'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleProblemSolved(prob.id)}
                          title={solved ? 'Mark unsolved' : 'Mark solved'}
                          className="mt-0.5 shrink-0 cursor-pointer"
                        >
                          {solved ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400" />
                          )}
                        </button>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={prob.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>{prob.title}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                            </a>
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded-full font-semibold border ${
                                platformColors[prob.platform]
                              }`}
                            >
                              {prob.platform}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                              {prob.rating}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Subtopic: <span className="text-slate-700 dark:text-slate-300">{prob.subtopic}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleHint(prob.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer shrink-0"
                      >
                        {showHint ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide Hint</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Show Hint</span>
                          </>
                        )}
                      </button>
                    </div>

                    {showHint && (
                      <div className="mt-3 ml-8 rounded-xl bg-indigo-50/80 dark:bg-slate-950/80 border border-indigo-200 dark:border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200">
                        <strong className="text-indigo-700 dark:text-indigo-400">Idea / Hint: </strong>
                        {prob.hint}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Personal Revision Notes (Auto-Saved) */}
        <section id="sec-notes" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <StickyNote className="w-5 h-5 text-amber-500" />
              <span>My Revision Notes</span>
            </h2>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Auto-saved locally &amp; included in JSON backup
            </span>
          </div>
          <textarea
            value={note}
            onChange={(e) => onUpdateNote(topic.id, e.target.value)}
            rows={4}
            placeholder="Write your own takeaways, tricky edge cases, or mistakes to remember for this topic..."
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 resize-y"
          />
        </section>

        {/* Prev / Next Topic Footer */}
        <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(prevTopic.id)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors cursor-pointer max-w-[48%]"
            >
              <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500">Previous</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {prevTopic.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.id)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-right transition-colors cursor-pointer max-w-[48%]"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500">Next</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {nextTopic.title}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ) : (
            <div />
          )}
        </footer>
      </article>
    </div>
  );
};
