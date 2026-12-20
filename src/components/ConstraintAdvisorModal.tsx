import React, { useState } from 'react';
import { Compass, X, ArrowRight, Zap } from 'lucide-react';
import { topicById } from '../data';

interface ConstraintAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
}

interface Tier {
  label: string;
  range: string;
  maxComplexity: string;
  opsBudget: string;
  summary: string;
  recommendedTopicIds: string[];
}

const TIERS: Tier[] = [
  {
    label: 'N ≤ 10 – 11',
    range: 'Tiny',
    maxComplexity: 'O(N!) or O(N · N!)',
    opsBudget: '10! ≈ 3.6 × 10⁶',
    summary: 'Permutations, brute-force backtracking, exact state exploration.',
    recommendedTopicIds: ['recursion-backtracking'],
  },
  {
    label: 'N ≤ 20 – 22',
    range: 'Small Exponential',
    maxComplexity: 'O(2^N · N) or O(3^N) for N ≤ 15',
    opsBudget: '2²⁰ ≈ 10⁶',
    summary: 'Bitmask DP, subset enumeration, Hamiltonian paths, TSP, SOS DP.',
    recommendedTopicIds: ['bit-manipulation', 'pattern-dp-bitmask-digit'],
  },
  {
    label: 'N ≤ 40',
    range: 'Half-Exponential',
    maxComplexity: 'O(2^(N/2) · N)',
    opsBudget: '2²⁰ ≈ 10⁶ per half',
    summary: 'Too big for 2^N, too small for polynomial — dead giveaway for Meet in the Middle!',
    recommendedTopicIds: ['pattern-meet-in-the-middle', 'recursion-backtracking'],
  },
  {
    label: 'N ≤ 400 – 500',
    range: 'Cubic',
    maxComplexity: 'O(N³)',
    opsBudget: '500³ ≈ 1.25 × 10⁸',
    summary: 'Floyd-Warshall APSP, Interval/Range DP, Matrix Exponentiation, Dinic Max-Flow.',
    recommendedTopicIds: ['shortest-paths', 'pattern-dp-grid-interval', 'network-flow'],
  },
  {
    label: 'N ≤ 2,000 – 5,000',
    range: 'Quadratic',
    maxComplexity: 'O(N²)',
    opsBudget: '5000² ≈ 2.5 × 10⁷',
    summary: '2D DP (LCS, Edit Distance, Knapsack), Dense Prim MST, all-pairs checks.',
    recommendedTopicIds: ['dynamic-programming', 'pattern-dp-knapsack-subsequence', 'mst'],
  },
  {
    label: 'N ≤ 10⁵ – 5 × 10⁵',
    range: 'Standard CP / Interview',
    maxComplexity: 'O(N log N) or O(N √N)',
    opsBudget: '2×10⁵ · 18 ≈ 3.6 × 10⁶',
    summary: 'Sorting, Binary Search on Answer, Segment Trees, Fenwick Trees, Dijkstra, DSU, Mo’s Algorithm, Tree Rerooting.',
    recommendedTopicIds: [
      'pattern-binary-search-answer',
      'segment-tree',
      'fenwick-tree',
      'dsu',
      'pattern-tree-dfs-rerooting',
      'pattern-sqrt-mo',
    ],
  },
  {
    label: 'N ≤ 10⁶ – 10⁷',
    range: 'Linear',
    maxComplexity: 'O(N) or O(N log log N)',
    opsBudget: '10⁷ simple ops',
    summary: 'Two Pointers, Sliding Window, Prefix Sums, Monotonic Stack/Deque, KMP/Z-Algo, Sieve of Eratosthenes.',
    recommendedTopicIds: [
      'pattern-two-pointers',
      'pattern-sliding-window',
      'pattern-monotonic-stack-queue',
      'string-algorithms',
      'math-number-theory',
    ],
  },
  {
    label: 'N ≤ 10¹⁸ (or 10¹⁰⁰⁰)',
    range: 'Logarithmic / O(1)',
    maxComplexity: 'O(log N), O(digits), or O(1)',
    opsBudget: 'log₂(10¹⁸) ≈ 60 steps',
    summary: 'Binary Exponentiation, Math/Number Theory, Binary Search on Answer, Digit DP, Matrix Exponentiation.',
    recommendedTopicIds: [
      'math-number-theory',
      'pattern-binary-search-answer',
      'pattern-dp-bitmask-digit',
      'pattern-constructive-invariants',
    ],
  },
];

export const ConstraintAdvisorModal: React.FC<ConstraintAdvisorModalProps> = ({
  isOpen,
  onClose,
  onSelectTopic,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(5); // Default: N <= 10^5

  if (!isOpen) return null;

  const active = TIERS[selectedIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 dark:bg-slate-950/75 backdrop-blur-sm p-4 pt-12 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-indigo-500" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                CP &amp; Interview Constraint Advisor
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pick the problem&apos;s input size N to see target complexity &amp; matching patterns
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* N selector pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TIERS.map((tier, idx) => (
              <button
                key={tier.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3 py-2 rounded-xl text-left border transition-all cursor-pointer ${
                  selectedIdx === idx
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="text-xs font-bold font-mono">{tier.label}</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    selectedIdx === idx
                      ? 'text-indigo-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tier.range}
                </div>
              </button>
            ))}
          </div>

          {/* Active Tier Analysis */}
          <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-950/25 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
                  Target: <span className="font-mono">{active.maxComplexity}</span>
                </span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-indigo-200 dark:border-slate-700">
                {active.opsBudget}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {active.summary}
            </p>
          </div>

          {/* Recommended clickable topics */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Recommended Modules to Open
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {active.recommendedTopicIds.map((id) => {
                const t = topicById[id];
                if (!t) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectTopic(id);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 hover:border-indigo-400 text-left transition-all group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 truncate">
                        {t.title}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {t.section === 'ds-algo' ? 'DS & Algo' : 'Pattern'} • {t.category}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
