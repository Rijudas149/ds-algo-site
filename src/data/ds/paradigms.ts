import { Topic } from '../../types/content';

export const paradigmsTopics: Topic[] = [
  {
    id: 'sorting-searching',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'Sorting & Searching Algorithms',
    tagline: 'Merge Sort, Quick Sort, Counting/Radix Sort, Timsort, Binary Search invariants, and Ternary Search.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'Sorting arranges elements in a canonical order, turning O(N^2) pairwise problems into O(N log N) linear scans or binary searches. By information theory, ANY comparison-based sort requires at least Ω(N log N) comparisons in the worst case.',
      'Non-comparison sorts (**Counting Sort**, **Radix Sort**) break the Ω(N log N) barrier to achieve O(N + K) or O(N * digits) when keys are bounded integers.',
      '**Binary Search** locates any boundary in a monotonic predicate in O(log N), while **Ternary Search** finds the unique minimum/maximum of a unimodal (convex/concave) function in O(log N).'
    ],
    whenToUse: [
      'Use built-in `std::sort` (Introsort: Quick + Heap + Insertion, guaranteed O(N log N)) or Python `sort()` (Timsort, stable O(N log N)).',
      'Use Merge Sort when you need **Inversion Counting** or stable sorting.',
      'Use Binary Search on ANY monotonic predicate `F F F T T T`; use Ternary Search on unimodal functions.'
    ],
    commonPitfalls: [
      'Infinite loop in Binary Search: when updating `lo = mid`, you MUST compute `mid = lo + (hi - lo + 1) / 2` (upper midpoint); when updating `hi = mid`, compute `mid = lo + (hi - lo) / 2` (lower midpoint)!',
      'Integer overflow in `(lo + hi) / 2` when `lo + hi > 2^31 - 1` -> ALWAYS write `lo + (hi - lo) / 2` (or `std::midpoint`).',
      'Invalid C++ custom comparator: `comp(a, a)` MUST return `false` (Strict Weak Ordering) — returning `a <= b` causes Undefined Behavior / SIGSEGV in `std::sort`!'
    ],
    subConcepts: [
      {
        title: 'Comparison Sorts: Merge Sort vs Quick Sort vs Heap Sort',
        summary: 'Stability, worst-case guarantees, and memory tradeoffs.',
        details: [
          'Merge Sort: Guaranteed O(N log N), Stable, O(N) auxiliary space. Counts inversions during merge step!',
          'Quick Sort: Average O(N log N), in-place O(log N) stack, Unstable, O(N^2) worst-case without random pivot / Introsort fallback.',
          'Timsort (Python/Java): Hybrid Merge + Insertion Sort that exploits existing sorted runs in O(N) best-case, Stable.'
        ]
      },
      {
        title: 'Non-Comparison Sorts: Counting & Radix Sort',
        summary: 'Linear-time sorting for integers/strings.',
        details: [
          'Counting Sort: O(N + K) where keys are in [0..K]. Stable when iterating backwards during placement.',
          'Radix Sort: Runs Counting Sort digit-by-digit from Least Significant Digit to Most Significant Digit (base 256 or 65536 -> 4 passes for 32-bit ints in O(N)!).'
        ]
      },
      {
        title: 'Binary Search Invariant & Ternary Search',
        summary: 'Eliminating off-by-one bugs forever with a single clean template.',
        details: [
          'Maintain invariant: `lo` is always False (or search space `[lo, hi]` always contains the first True), loop `while (lo < hi)` -> terminates at `lo == hi`!',
          'Ternary Search on reals: run fixed 100 iterations (`m1 = l + (r-l)/3, m2 = r - (r-l)/3`) instead of `while (r - l > eps)` to avoid floating-point infinite loops!'
        ]
      }
    ],
    complexities: [
      { operation: 'Merge Sort / Timsort / Introsort', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N) / O(log N)' },
      { operation: 'Counting Sort (range K)', average: 'O(N + K)', worst: 'O(N + K)', space: 'O(N + K)' },
      { operation: 'Binary Search / Ternary Search', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Bug-Free Binary Search (First True) & Merge Sort Inversion Count',
    pseudocode: `// First x in [lo, hi] where ok(x) is True (predicate is F...F T...T)
function firstTrue(lo, hi, ok):
    while lo < hi:
        mid = lo + (hi - lo) / 2
        if ok(mid): hi = mid
        else:       lo = mid + 1
    return lo

// Last x in [lo, hi] where ok(x) is True (predicate is T...T F...F)
function lastTrue(lo, hi, ok):
    while lo < hi:
        mid = lo + (hi - lo + 1) / 2
        if ok(mid): lo = mid
        else:       hi = mid - 1
    return lo`,
    example: {
      title: 'Counting Inversions via Merge Sort on [2, 4, 1, 3, 5]',
      problemStatement: 'Count pairs (i < j) with A[i] > A[j] in O(N log N).',
      input: '[2, 4, 1, 3, 5]',
      output: '3 inversions: (2,1), (4,1), (4,3)',
      steps: [
        'Split into [2, 4] (0 inv) and [1, 3, 5] (0 inv).',
        'Merge [2, 4] and [1, 3, 5]:',
        'Compare 2 vs 1 -> pick 1 from right; all remaining left elements [2, 4] (count = 2) are > 1 -> inv += 2.',
        'Compare 2 vs 3 -> pick 2.',
        'Compare 4 vs 3 -> pick 3 from right; remaining left [4] (count = 1) > 3 -> inv += 1.',
        'Pick 4, pick 5. Total inversions = 3.'
      ],
      explanation: 'Because both halves are sorted, whenever right[j] < left[i], right[j] forms an inversion with EVERY remaining element in the left half.'
    },
    code: {
      title: 'Merge Sort Inversion Counter & Lower/Upper Bound Binary Search',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long mergeCount(vector<int>& a, int l, int r) {
    if (r - l <= 1) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeCount(a, l, m) + mergeCount(a, m, r);
    vector<int> tmp;
    tmp.reserve(r - l);
    int i = l, j = m;
    while (i < m && j < r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { tmp.push_back(a[j++]); inv += (m - i); }
    }
    while (i < m) tmp.push_back(a[i++]);
    while (j < r) tmp.push_back(a[j++]);
    copy(tmp.begin(), tmp.end(), a.begin() + l);
    return inv;
}`,
      python: `def count_inversions(arr: list[int]) -> int:
    """Counts inversions in O(N log N) via Merge Sort."""
    a = arr[:]

    def sort_count(l: int, r: int) -> int:
        if r - l <= 1:
            return 0
        m = (l + r) // 2
        inv = sort_count(l, m) + sort_count(m, r)
        merged = []
        i, j = l, m
        while i < m and j < r:
            if a[i] <= a[j]:
                merged.append(a[i]); i += 1
            else:
                merged.append(a[j]); j += 1
                inv += m - i
        merged.extend(a[i:m])
        merged.extend(a[j:r])
        a[l:r] = merged
        return inv

    return sort_count(0, len(a))`
    },
    references: [
      { topicId: 'pattern-binary-search-answer', label: 'Binary Search on Answer Pattern', reason: 'Applies monotonic predicate binary search to optimization problems.' },
      { topicId: 'pattern-merge-intervals', label: 'Merge Intervals & Line Sweep Pattern', reason: 'Sorting endpoints unlocks O(N log N) interval geometry.' }
    ],
    problems: [
      {
        id: 'cf-706b',
        title: 'Interesting drink',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/706/B',
        rating: '1100',
        subtopic: 'Sorting + upper_bound Binary Search',
        hint: 'Sort shop prices and answer each query with upper_bound(m) - begin().'
      },
      {
        id: 'atc-abc212-c',
        title: 'Min Difference',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc212/tasks/abc212_c',
        rating: 'ABC-C',
        subtopic: 'Sorting + Binary Search / Two Pointers',
        hint: 'Sort B and binary search each element of A in B (check both lower_bound and predecessor).'
      },
      {
        id: 'cc-stacks',
        title: 'Stacks',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/STACKS',
        rating: '1400',
        subtopic: 'Binary Search on Maintained Sorted Array',
        hint: 'Keep top radii of all stacks in a sorted array; place each disk on upper_bound(x) or start a new stack.'
      }
    ]
  },
  {
    id: 'recursion-backtracking',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'Recursion, Divide & Conquer & Backtracking',
    tagline: 'Call stack frames, recurrence trees, state-space search, undo-on-return, and pruning optimizations.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      '**Recursion** solves a problem by reducing it to smaller identical subproblems until hitting a **Base Case**. Each call pushes a stack frame onto the call stack (storing parameters, local variables, and return address).',
      '**Divide & Conquer** splits a problem into independent subproblems, solves them recursively, and merges the results (Merge Sort, Quick Sort, Karatsuba, CDQ Divide & Conquer, Closest Pair of Points).',
      '**Backtracking** systematically explores a decision tree of candidate solutions: **Choose -> Explore -> Unchoose (Undo)**. Adding smart **Pruning** (bounding remaining cost, symmetry breaking, ordering most-constrained variables first) reduces exponential search trees by orders of magnitude.'
    ],
    whenToUse: [
      'Generating all subsets, permutations, combinations, valid parentheses, N-Queens, Sudoku.',
      'Small constraints (N <= 10 for N!, N <= 20 for 2^N) where no polynomial DP exists.',
      'Divide & Conquer when merging two halves is faster than quadratic pairwise comparison.'
    ],
    commonPitfalls: [
      'Missing or unreachable base case -> Stack Overflow (SIGSEGV / RecursionError).',
      'Forgetting to UNDO state mutations (e.g., `used[i] = false; path.pop_back();`) after returning from a recursive branch.',
      'Generating duplicate combinations when input has repeated elements — sort first and skip `if (i > start && a[i] == a[i-1]) continue;`.'
    ],
    subConcepts: [
      {
        title: 'Choose -> Explore -> Unchoose Template',
        summary: 'Standard backtracking skeleton for subsets, permutations, and constraint satisfaction.',
        details: [
          'Maintain a single mutable state (path / board / bitmasks) passed by reference to avoid O(N) copies at every node.',
          'Mutate before recursing, restore identically immediately after recursing.'
        ]
      },
      {
        title: 'Pruning & Bitmask State Acceleration',
        summary: 'Turning TLE backtracking into < 10ms solutions.',
        details: [
          'In N-Queens, track occupied columns and both diagonals (`r - c + n`, `r + c`) using three integer bitmasks for O(1) conflict checks.',
          'In Subset Sum / Branch-and-Bound, sort descending and prune whenever `currentSum + remainingSuffixSum < target`.'
        ]
      }
    ],
    complexities: [
      { operation: 'Subsets of N elements', average: 'O(N * 2^N)', worst: 'O(N * 2^N)', space: 'O(N) stack' },
      { operation: 'Permutations of N elements', average: 'O(N * N!)', worst: 'O(N * N!)', space: 'O(N) stack' },
      { operation: 'N-Queens (with bitmask pruning)', average: 'O(N!)', worst: 'O(N!)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Backtracking Template (Unique Combinations with Pruning)',
    pseudocode: `function backtrack(start, remaining, path):
    if remaining == 0:
        record(copy(path))
        return
    for i = start to N - 1:
        if A[i] > remaining: break              // Pruning (array is sorted)
        if i > start and A[i] == A[i-1]: continue // Skip duplicate branches
        path.push(A[i])                         // Choose
        backtrack(i + 1, remaining - A[i], path)// Explore
        path.pop()                              // Unchoose`,
    example: {
      title: 'Unique Subsets Summing to 5 from [1, 2, 2, 3]',
      problemStatement: 'Find all unique combinations in [1, 2, 2, 3] summing to 5.',
      input: 'A = [1, 2, 2, 3], target = 5',
      output: '[1, 2, 2], [2, 3]',
      steps: [
        'Choose 1 (rem=4) -> choose 2 (rem=2) -> choose 2 (rem=0) => RECORD [1, 2, 2].',
        'Backtrack to [1, 2], try 3 -> 3 > rem(2) -> PRUNE!',
        'Backtrack to [1], next i=2 has A[2]==A[1]==2 -> SKIP duplicate!',
        'Try 3 -> [1, 3] (rem=1), no more elements.',
        'Start with first 2 (rem=3) -> try second 2 (rem=1) -> backtrack -> try 3 (rem=0) => RECORD [2, 3].'
      ],
      explanation: 'Sorting enables BOTH duplicate skipping (`i > start && a[i] == a[i-1]`) and early break pruning (`a[i] > rem`).'
    },
    code: {
      title: 'Fast Bitmask N-Queens Counter (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int countNQueens(int n) {
    int total = 0, full = (1 << n) - 1;
    function<void(int, int, int)> dfs = [&](int cols, int d1, int d2) {
        if (cols == full) { total++; return; }
        int avail = full & ~(cols | d1 | d2);
        while (avail) {
            int bit = avail & -avail; // lowest available column
            avail -= bit;
            dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
        }
    };
    dfs(0, 0, 0);
    return total;
}`,
      python: `def count_n_queens(n: int) -> int:
    """Bitmask-accelerated N-Queens solver in O(N!) with O(1) conflict check."""
    full = (1 << n) - 1
    total = 0

    def dfs(cols: int, d1: int, d2: int) -> None:
        nonlocal total
        if cols == full:
            total += 1
            return
        avail = full & ~(cols | d1 | d2)
        while avail:
            bit = avail & -avail
            avail -= bit
            dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1)

    dfs(0, 0, 0)
    return total`
    },
    references: [
      { topicId: 'bit-manipulation', label: 'Bit Manipulation', reason: 'Bitmasks accelerate backtracking conflict checks to O(1).' },
      { topicId: 'pattern-meet-in-the-middle', label: 'Meet in the Middle Pattern', reason: 'Splits O(2^N) backtracking into two O(2^(N/2)) halves for N <= 40.' }
    ],
    problems: [
      {
        id: 'atc-abc196-d',
        title: 'Hanjo',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc196/tasks/abc196_d',
        rating: 'ABC-D',
        subtopic: 'Grid Tiling Backtracking',
        hint: 'H*W <= 16: recursively place 1x1, 1x2, or 2x1 mats on the first uncovered cell.'
      },
      {
        id: 'cf-96b',
        title: 'Lucky Numbers (easy)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/96/B',
        rating: '1300',
        subtopic: 'Recursive Enumeration',
        hint: 'Generate all super-lucky numbers (equal count of 4s and 7s) up to 10^10 via recursion, then pick the smallest >= N.'
      },
      {
        id: 'cc-nqueens',
        title: 'Chef and Bipartite / Backtracking Practice (MARCHA1)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/MARCHA1',
        rating: '1200',
        subtopic: 'Subset Sum Backtracking',
        hint: 'N <= 20: explore take/skip recursively with pruning when current sum > M.'
      }
    ]
  },
  {
    id: 'greedy',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'Greedy Algorithms',
    tagline: 'Greedy-Choice Property, Optimal Substructure, Exchange Argument proofs, Interval Scheduling, and Huffman Coding.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'A Greedy algorithm builds a solution step-by-step, always picking the locally optimal choice without ever backtracking. When valid, greedy solutions are blazingly fast (typically O(N log N) sorting or O(N) linear scan).',
      'The hardest part of Greedy is NOT coding it — it is **proving it is actually correct**! Many problems look greedy (like Coin Change for arbitrary coins or 0/1 Knapsack) but fail greedily and require Dynamic Programming.',
      'Two formal proof techniques verify greedy algorithms in seconds: (1) **Exchange Argument** (show swapping any non-greedy choice in an optimal solution with the greedy choice never makes it worse) and (2) **Greedy Stays Ahead** (show by induction that after step k, greedy is always at least as good as any other solution).'
    ],
    whenToUse: [
      'Activity / Interval Scheduling (sort by earliest END time).',
      'Minimizing weighted completion time (sort by `weight / time` via Exchange Argument).',
      'Fractional Knapsack (sort by `value / weight`), Huffman Coding, MST (Kruskal/Prim), Dijkstra.'
    ],
    commonPitfalls: [
      'Sorting intervals by START time or SHORTEST duration for Activity Selection — BOTH have trivial counterexamples! You MUST sort by earliest END time.',
      'Assuming greedy works without testing a counterexample: always try to break your greedy rule on 3-element edge cases before coding.',
      'Using floating-point division `a.v / a.w > b.v / b.w` in comparators — use cross-multiplication `1LL * a.v * b.w > 1LL * b.v * a.w` for exact precision!'
    ],
    subConcepts: [
      {
        title: 'Exchange Argument (Comparator Discovery)',
        summary: 'Deriving the EXACT sorting comparator algebraically.',
        details: [
          'Suppose placing item A immediately before B gives cost C(A, B), and B before A gives C(B, A).',
          'Set C(A, B) < C(B, A) and simplify algebraically! Example: minimizing weighted finish time `w_A * t_A + w_B * (t_A + t_B) < w_B * t_B + w_A * (t_B + t_A)` simplifies to `t_A * w_B < t_B * w_A`!'
        ],
        keyTakeaway: 'Whenever a problem asks for the best ordering of items, write out the 2-element Exchange Argument inequality!'
      },
      {
        title: 'Interval Scheduling & Interval Covering',
        summary: 'Two classic greedy templates with different sort orders.',
        details: [
          'Max non-overlapping intervals: sort by END time ascending, greedily pick any interval with `start >= lastEnd`.',
          'Min intervals to cover [0, L]: sort by START time ascending; from all intervals starting `<= currentReach`, pick the one with MAXIMUM end time.'
        ]
      }
    ],
    complexities: [
      { operation: 'Activity Selection / Interval Greedy', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(1)' },
      { operation: 'Huffman Coding (Min-Heap)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Activity Selection (Max Disjoint Intervals)',
    pseudocode: `function maxDisjointIntervals(intervals):
    sort intervals by end ascending
    count = 0, lastEnd = -INF
    for (start, end) in intervals:
        if start >= lastEnd:
            count += 1
            lastEnd = end
    return count`,
    example: {
      title: 'Activity Selection on 4 Intervals',
      problemStatement: 'Given intervals [1, 4], [2, 3], [3, 5], [0, 6], select maximum non-overlapping intervals.',
      input: '[(1,4), (2,3), (3,5), (0,6)]',
      output: '2 intervals: (2,3) and (3,5)',
      steps: [
        'Sort by end time: (2,3), (1,4), (3,5), (0,6).',
        'Pick (2,3): lastEnd = 3, count = 1.',
        'Check (1,4): start 1 < 3 -> skip.',
        'Check (3,5): start 3 >= 3 -> pick! lastEnd = 5, count = 2.',
        'Check (0,6): start 0 < 5 -> skip. Return 2.'
      ],
      explanation: 'Finishing as early as possible leaves the maximum remaining timeline for future intervals.'
    },
    code: {
      title: 'Activity Selection & Exchange-Argument Job Ordering',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Max non-overlapping intervals in O(N log N)
int maxIntervals(vector<pair<int, int>>& ivs) {
    sort(ivs.begin(), ivs.end(), [](auto& a, auto& b) {
        return a.second < b.second;
    });
    int cnt = 0, lastEnd = INT_MIN;
    for (auto [s, e] : ivs) {
        if (s >= lastEnd) { cnt++; lastEnd = e; }
    }
    return cnt;
}

// Minimize sum of w_i * completion_time_i via Exchange Argument
struct Job { long long t, w; };
long long minWeightedCompletion(vector<Job>& jobs) {
    sort(jobs.begin(), jobs.end(), [](const Job& a, const Job& b) {
        return a.t * b.w < b.t * a.w; // Exact cross-multiplication!
    });
    long long curTime = 0, total = 0;
    for (auto& j : jobs) { curTime += j.t; total += j.w * curTime; }
    return total;
}`,
      python: `from functools import cmp_to_key

def max_intervals(intervals: list[tuple[int, int]]) -> int:
    intervals.sort(key=lambda x: x[1])
    cnt = 0
    last_end = -10**18
    for s, e in intervals:
        if s >= last_end:
            cnt += 1
            last_end = e
    return cnt

def min_weighted_completion(jobs: list[tuple[int, int]]) -> int:
    """jobs: list of (time, weight). Minimizes sum(w_i * C_i)."""
    jobs.sort(key=cmp_to_key(lambda a, b: -1 if a[0] * b[1] < b[0] * a[1] else 1))
    cur_t = 0
    total = 0
    for t, w in jobs:
        cur_t += t
        total += w * cur_t
    return total`
    },
    references: [
      { topicId: 'pattern-greedy-exchange', label: 'Regret Greedy & Exchange Argument Pattern', reason: 'Extends basic greedy with priority-queue undo ("Regret Greedy").' },
      { topicId: 'dynamic-programming', label: 'Dynamic Programming', reason: 'Use DP when the Greedy-Choice Property fails.' }
    ],
    problems: [
      {
        id: 'cf-1551b1',
        title: 'Wonderful Coloring - 2',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1551/B2',
        rating: '1400',
        subtopic: 'Greedy Grouping',
        hint: 'Cap each value\'s frequency at k, take floor(total / k) * k elements, and cycle colors 1..k.'
      },
      {
        id: 'atc-abc131-d',
        title: 'Megalomania',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc131/tasks/abc131_d',
        rating: 'ABC-D',
        subtopic: 'Earliest Deadline First (Exchange Argument)',
        hint: 'Sort jobs by deadline B_i ascending and verify cumulative time never exceeds B_i.'
      },
      {
        id: 'cc-tachstck',
        title: 'Chopsticks',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/TACHSTCK',
        rating: '1300',
        subtopic: 'Adjacent Pairing Greedy',
        hint: 'Sort lengths; greedily pair a[i] with a[i+1] whenever a[i+1] - a[i] <= D.'
      }
    ]
  },
  {
    id: 'dynamic-programming',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'Dynamic Programming (DP)',
    tagline: 'Optimal Substructure, Overlapping Subproblems, Memoization vs Tabulation, State Design, Space Optimization, and Advanced DP Families.',
    difficulty: 'Advanced',
    interviewFrequency: 'Very High',
    overview: [
      'Dynamic Programming solves optimization and counting problems by breaking them into **overlapping subproblems** and caching each subproblem\'s answer so it is computed exactly once. Total Time = `(Number of States) * (Average Transition Time)`.',
      'Every DP problem reduces to 5 clean steps: (1) Define the **State** `dp[...]` in a precise English sentence, (2) Write the **Base Cases**, (3) Write the **Recurrence Transition** (choices at current state), (4) Determine **Evaluation Order** (topological DAG order — bottom-up tabulation or top-down memoization), and (5) Identify the **Final Answer**.',
      'Mastery of DP spans 8 core families: Linear/1D DP, Knapsack, Subsequence (LCS/LIS), Grid DP, Interval/Range DP, Tree DP, Bitmask DP, and Digit DP — plus optimizations like Rolling Array Space Reduction, Prefix-Sum Transition Optimization, Monotonic Queue DP, and Convex Hull Trick (CHT).'
    ],
    whenToUse: [
      'Keywords: "minimum/maximum cost", "number of ways modulo 10^9+7", "is it possible to reach target", "longest subsequence".',
      'When greedy fails because an early choice affects future feasibility/costs.',
      'When recursion repeats the same `(index, remaining_state)` subproblems exponentially.'
    ],
    commonPitfalls: [
      'Vague state definition: if you cannot state what `dp[i][j]` means in one crystal-clear sentence, your transitions will have subtle bugs.',
      'Wrong loop direction in 1D Space-Optimized Knapsack: 0/1 Knapsack MUST iterate weight `w` BACKWARDS (`W` down to `wt[i]`), while Unbounded Knapsack iterates `w` FORWARDS (`wt[i]` up to `W`)!',
      'Using `INT_MAX` for unreachable states and adding a weight -> overflows to negative! Use `1e18` (for `long long`) or `1e9` (for `int`).'
    ],
    subConcepts: [
      {
        title: 'Top-Down (Memoization) vs Bottom-Up (Tabulation)',
        summary: 'When to prefer each implementation style.',
        details: [
          'Top-Down: Natural recursion + cache; only visits reachable states; awesome for Digit DP and sparse state spaces.',
          'Bottom-Up: Iterative loops; zero recursion overhead, allows rolling-array space optimization O(N*W) -> O(W) and prefix-sum/monotonic-queue transition speedups.'
        ]
      },
      {
        title: 'The 8 Core DP Families',
        summary: 'Complete taxonomy of interview & CP DP.',
        details: [
          '1. Linear / 1D DP (Frog Jump, House Robber, Decode Ways).',
          '2. Knapsack DP (0/1, Unbounded, Bounded, Subset Sum).',
          '3. Subsequence DP (LCS O(NM), Edit Distance, LIS O(N log N) via patience sorting).',
          '4. Grid / Path DP (Unique Paths, Min Path Sum, Cherry Pickup).',
          '5. Interval / Range DP (`dp[l][r]` iterating by length `len = 2..N`: MCM, Burst Balloons).',
          '6. Tree DP & Rerooting DP (`dp[u][0/1]` on rooted trees).',
          '7. Bitmask DP (`dp[mask][last]` for N <= 20: TSP, assignment).',
          '8. Digit DP (`dp[pos][tight][started][state]` for counting integers in [L, R] up to 10^18).'
        ]
      },
      {
        title: 'DP Optimizations (Space & Time)',
        summary: 'Shrinking memory and dropping a factor of N from transitions.',
        details: [
          'Rolling Array: If `dp[i]` only depends on `dp[i-1]`, keep only 2 rows (or 1 row updated in reverse).',
          'Prefix Sum Optimization: When `dp[i][j] = sum_{k=j-L}^j dp[i-1][k]`, compute prefix sums of `dp[i-1]` to drop transition from O(N) to O(1)!',
          'Convex Hull Trick (CHT) / Li Chao Tree: Optimizes `dp[i] = min_j (m_j * x_i + b_j)` from O(N^2) to O(N) or O(N log N).'
        ]
      }
    ],
    complexities: [
      { operation: '0/1 Knapsack (N items, Cap W)', average: 'O(N * W)', worst: 'O(N * W)', space: 'O(W) optimized' },
      { operation: 'LCS / Edit Distance', average: 'O(N * M)', worst: 'O(N * M)', space: 'O(min(N, M))' },
      { operation: 'LIS (Patience Sorting + BS)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' },
      { operation: 'Interval DP', average: 'O(N^3)', worst: 'O(N^3)', space: 'O(N^2)' },
      { operation: 'Bitmask DP (TSP)', average: 'O(N^2 * 2^N)', worst: 'O(N^2 * 2^N)', space: 'O(N * 2^N)' }
    ],
    pseudocodeTitle: '0/1 Knapsack (O(W) Space) & O(N log N) LIS',
    pseudocode: `// 0/1 Knapsack in O(W) space (BACKWARD weight loop!)
dp[0..W] = 0
for i = 0 to N - 1:
    for w = W down to wt[i]:
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])

// Longest Increasing Subsequence in O(N log N)
tails = []
for x in A:
    pos = lower_bound(tails, x)       // use upper_bound for non-decreasing
    if pos == tails.size: tails.append(x)
    else: tails[pos] = x
return tails.size`,
    example: {
      title: 'Tracing O(N log N) LIS on [10, 9, 2, 5, 3, 7, 101, 18]',
      problemStatement: 'Maintain `tails[k]` = smallest possible tail element of an increasing subsequence of length `k + 1`.',
      input: '[10, 9, 2, 5, 3, 7, 101, 18]',
      output: 'Length = 4',
      steps: [
        '10 -> tails = [10]',
        '9 -> replaces 10 -> [9]',
        '2 -> replaces 9 -> [2]',
        '5 -> appends -> [2, 5]',
        '3 -> replaces 5 -> [2, 3]',
        '7 -> appends -> [2, 3, 7]',
        '101 -> appends -> [2, 3, 7, 101]',
        '18 -> replaces 101 -> [2, 3, 7, 18]. Answer = len(tails) = 4.'
      ],
      explanation: 'Keeping the smallest possible tail for each length greedily maximizes future extension options, and `tails` stays strictly sorted for O(log N) binary search!'
    },
    code: {
      title: '0/1 Knapsack (O(W) Space) & O(N log N) LIS (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// 0/1 Knapsack: O(N * W) time, O(W) space
long long knapsack01(int W, const vector<int>& wt, const vector<long long>& val) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); ++i)
        for (int w = W; w >= wt[i]; --w)
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}

// Strictly Increasing LIS in O(N log N)
int lisLength(const vector<int>& a) {
    vector<int> tails;
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
      python: `from bisect import bisect_left

def knapsack_01(W: int, wt: list[int], val: list[int]) -> int:
    dp = [0] * (W + 1)
    for w_i, v_i in zip(wt, val):
        for w in range(W, w_i - 1, -1):
            cand = dp[w - w_i] + v_i
            if cand > dp[w]:
                dp[w] = cand
    return dp[W]

def lis_length(a: list[int]) -> int:
    tails: list[int] = []
    for x in a:
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)`
    },
    references: [
      { topicId: 'pattern-dp-knapsack-subsequence', label: 'Knapsack & Subsequence DP Pattern', reason: 'Deep-dive into all Knapsack, LCS, and LIS variations.' },
      { topicId: 'pattern-dp-grid-interval', label: 'Grid & Interval DP Pattern', reason: 'Step-by-step templates for 2D grids and range DP.' },
      { topicId: 'pattern-dp-bitmask-digit', label: 'Bitmask & Digit DP Pattern', reason: 'Templates for N <= 20 bitmask states and 10^18 digit counting.' }
    ],
    problems: [
      {
        id: 'atc-dp-a',
        title: 'Educational DP Contest — A to Z (Start with D: Knapsack 1)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_d',
        rating: 'EDPC-D',
        subtopic: '0/1 Knapsack',
        hint: 'AtCoder\'s 26-problem Educational DP Contest is the #1 DP training set in the world!'
      },
      {
        id: 'cf-455a',
        title: 'Boredom',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/455/A',
        rating: '1500',
        subtopic: '1D House-Robber Style DP',
        hint: 'Count freq[v] * v for each value v; dp[v] = max(dp[v-1], dp[v-2] + v * freq[v]).'
      },
      {
        id: 'cc-altaray',
        title: 'Alternating subarray prefix',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/ALTARAY',
        rating: '1300',
        subtopic: 'Suffix 1D DP',
        hint: 'Iterate right-to-left: dp[i] = (sign(a[i]) != sign(a[i+1])) ? dp[i+1] + 1 : 1.'
      }
    ]
  },
  {
    id: 'string-algorithms',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'String Algorithms',
    tagline: 'KMP Prefix Function, Z-Algorithm, Polynomial Rolling Hash (Double Hashing), Manacher\'s O(N) Palindromes, and Suffix Array + LCP.',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      'Naive pattern matching takes O(N * M), which TLEs immediately on 10^5-character strings. Linear-time string algorithms exploit internal self-similarity (borders and palindromic symmetry) to achieve O(N + M) time.',
      '**KMP (Knuth-Morris-Pratt)** computes the Prefix Function `pi[i]` = length of the longest proper prefix of `s[0..i]` that is also a suffix of `s[0..i]`. **Z-Algorithm** computes `z[i]` = LCP of `s` and `s[i..]`. Both solve exact pattern matching, shortest period, and prefix-occurrence counting in O(N).',
      '**Polynomial Rolling Hash** maps any substring `s[l..r]` to an integer in O(1) after O(N) precomputation (use Double Hashing with two large primes to eliminate collisions!), while **Manacher\'s Algorithm** finds all longest palindromic substrings centered at every position in O(N).'
    ],
    whenToUse: [
      'Exact pattern matching, finding string periodicity (`n - pi[n-1]`), counting prefix occurrences -> KMP or Z-Algorithm.',
      'Fast O(1) substring equality comparison, Binary Search + Hash for LCP/longest common substring -> Double Rolling Hash.',
      'Longest palindromic substring or counting all palindromic substrings in O(N) -> Manacher\'s Algorithm.',
      'Lexicographical substring ordering, counting distinct substrings (`N(N+1)/2 - sum(LCP)`) -> Suffix Array + Kasai\'s LCP.'
    ],
    commonPitfalls: [
      'Single-mod Rolling Hash on Codeforces: fixed single modulo like 10^9+7 with base 31 can be hacked by Thue-Morse anti-hash strings! Always use **Double Hashing** (two mods, e.g. 10^9+7 and 10^9+9) with a randomized base!',
      'Using `s[0..i]` instead of proper prefix in KMP — `pi[0]` is ALWAYS 0.',
      'Forgetting separator `#` (a character not in the alphabet) when concatenating `pattern + "#" + text` for KMP/Z.'
    ],
    subConcepts: [
      {
        title: 'KMP Prefix Function & Z-Algorithm',
        summary: 'O(N) border and prefix-match arrays.',
        details: [
          'KMP: `j = pi[i-1]; while (j > 0 && s[i] != s[j]) j = pi[j-1]; if (s[i] == s[j]) j++; pi[i] = j;`. Amortized O(N) because `j` increases at most N times!',
          'Z-Algorithm: Maintain rightmost Z-box `[l, r]`. For `i <= r`, initialize `z[i] = min(r - i + 1, z[i - l])`, then expand naively.'
        ]
      },
      {
        title: 'Double Polynomial Rolling Hash',
        summary: 'O(N) precomputation, O(1) substring hash.',
        details: [
          'H[i+1] = (H[i] * B + s[i]) % M; P[i+1] = (P[i] * B) % M.',
          'Hash of `s[l..r]` (0-indexed inclusive) = `(H[r+1] - H[l] * P[r - l + 1]) % M` (normalized non-negative).',
          'Compute two hashes simultaneously with (B1, M1) and (B2, M2) and compare pairs.'
        ]
      },
      {
        title: 'Manacher\'s Algorithm & Suffix Array (Overview)',
        summary: 'O(N) palindromes and O(N log N) sorted suffixes.',
        details: [
          'Manacher: Insert `#` between every character (`"aba"` -> `"#a#b#a#"`) so odd and even palindromes unify into odd-centered palindromes; mirror inside rightmost palindrome `[l, r]`.',
          'Suffix Array: Sort all N suffixes by doubling prefix lengths 1, 2, 4, ..., N in O(N log N); Kasai\'s algorithm computes adjacent LCP array in O(N).'
        ]
      }
    ],
    complexities: [
      { operation: 'KMP / Z-Algorithm', average: 'O(N + M)', worst: 'O(N + M)', space: 'O(N + M)' },
      { operation: 'Rolling Hash (Build / Substring Query)', average: 'O(N) / O(1)', worst: 'O(N) / O(1)', space: 'O(N)' },
      { operation: 'Manacher\'s Algorithm', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Suffix Array + Kasai LCP', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'KMP Prefix Function & Z-Algorithm',
    pseudocode: `// KMP Prefix Function in O(N)
pi[0] = 0
for i = 1 to N - 1:
    j = pi[i - 1]
    while j > 0 and s[i] != s[j]:
        j = pi[j - 1]
    if s[i] == s[j]: j += 1
    pi[i] = j

// Z-Algorithm in O(N)
z[0] = 0, l = 0, r = 0
for i = 1 to N - 1:
    if i <= r: z[i] = min(r - i + 1, z[i - l])
    while i + z[i] < N and s[z[i]] == s[i + z[i]]: z[i] += 1
    if i + z[i] - 1 > r: l = i, r = i + z[i] - 1`,
    example: {
      title: 'Computing KMP Prefix Function on "abacaba"',
      problemStatement: 'Compute `pi[i]` for every index of `s = "abacaba"`.',
      input: 's = "abacaba"',
      output: 'pi = [0, 0, 1, 0, 1, 2, 3]',
      steps: [
        'i=0 (\'a\'): pi[0]=0.',
        'i=1 (\'b\'): != \'a\' -> pi[1]=0.',
        'i=2 (\'a\'): == s[0] -> pi[2]=1 ("a").',
        'i=3 (\'c\'): j=1, s[3]!=s[1] -> j=pi[0]=0, s[3]!=s[0] -> pi[3]=0.',
        'i=4 (\'a\'): == s[0] -> pi[4]=1 ("a").',
        'i=5 (\'b\'): == s[1] -> pi[5]=2 ("ab").',
        'i=6 (\'a\'): == s[2] -> pi[6]=3 ("aba").'
      ],
      explanation: 'The longest proper prefix of "abacaba" that is also a suffix is "aba" (length 3).'
    },
    code: {
      title: 'KMP + Z-Algorithm (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> prefixFunction(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}

vector<int> zFunction(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; ++i) {
        if (i <= r) z[i] = min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] - 1 > r) l = i, r = i + z[i] - 1;
    }
    return z;
}`,
      python: `def prefix_function(s: str) -> list[int]:
    n = len(s)
    pi = [0] * n
    for i in range(1, n):
        j = pi[i - 1]
        while j > 0 and s[i] != s[j]:
            j = pi[j - 1]
        if s[i] == s[j]:
            j += 1
        pi[i] = j
    return pi

def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i <= r:
            z[i] = min(r - i + 1, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] - 1 > r:
            l, r = i, i + z[i] - 1
    return z`
    },
    references: [
      { topicId: 'hashing-hash-tables', label: 'Hashing & Hash Tables', reason: 'Rolling hash extends integer hashing to substrings.' },
      { topicId: 'tries', label: 'Tries (Prefix Trees)', reason: 'Aho-Corasick combines KMP failure links with a Trie.' }
    ],
    problems: [
      {
        id: 'cf-126b',
        title: 'Password',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/126/B',
        rating: '1700',
        subtopic: 'KMP Prefix Function / Z-Algorithm',
        hint: 'Check if pi[n-1] (or pi[pi[n-1]-1]) appears anywhere in pi[1..n-2]!'
      },
      {
        id: 'cf-432d',
        title: 'Prefixes and Suffixes',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/432/D',
        rating: '2000',
        subtopic: 'KMP Prefix Occurrence Counting',
        hint: 'Walk border chain from pi[n-1] to find all prefix==suffix lengths; accumulate counts bottom-up via cnt[pi[i-1]] += cnt[i].'
      },
      {
        id: 'atc-abc284-f',
        title: 'ABCBAC',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc284/tasks/abc284_f',
        rating: 'ABC-F',
        subtopic: 'Z-Algorithm / Rolling Hash',
        hint: 'Run Z-algorithm on S_prefix + rev(S) and rev(S) + S_suffix (or compare reversed halves with Double Rolling Hash).'
      }
    ]
  },
  {
    id: 'computational-geometry',
    section: 'ds-algo',
    category: 'Core Algorithmic Paradigms',
    title: 'Computational Geometry & Game Theory',
    tagline: '2D Vectors, Cross/Dot Product, Orientation, Polygon Area (Shoelace), Convex Hull (Andrew\'s Monotone Chain), and Nim / Sprague-Grundy.',
    difficulty: 'Advanced',
    interviewFrequency: 'CP-Focused',
    overview: [
      '**Computational Geometry** represents points as 2D integer vectors `(x, y)` and avoids floating-point division/trigonometry whenever possible! Nearly every geometric primitive (turn orientation, segment intersection, polygon area, convex hull) reduces to ONE exact integer formula: the **2D Cross Product** `A x B = A.x * B.y - A.y * B.x`.',
      '**Andrew\'s Monotone Chain** builds the Convex Hull of N points in O(N log N) by sorting points by `(x, y)` and building lower and upper hulls with a stack, popping whenever a turn is clockwise (`cross <= 0`).',
      '**Combinatorial Game Theory** solves impartial 2-player perfect-information games: **Nim** is winning iff XOR of all pile sizes != 0, and the **Sprague-Grundy Theorem** proves EVERY impartial game is equivalent to a Nim pile of size `grundy(state) = mex({grundy(next_states)})`!'
    ],
    whenToUse: [
      'Geometry: Collinearity, left/right turn, segment intersection, polygon area (Shoelace = `|sum(x_i y_{i+1} - y_i x_{i+1})| / 2`), Convex Hull.',
      'Game Theory: Two players alternating moves on piles/DAGs with no draws -> compute Grundy numbers (MEX) and XOR independent subgames!'
    ],
    commonPitfalls: [
      'Using `double` / `atan2` when exact 64-bit integer cross products (`long long` / `__int128`) work — floating-point epsilon bugs cause WA on collinear points!',
      'Not handling degenerate Convex Hull cases: N <= 2 or all points collinear.',
      'Confusing normal-play Nim (last move wins -> XOR != 0) with Misère Nim (last move loses -> same EXCEPT when all piles are size 1!).'
    ],
    subConcepts: [
      {
        title: 'Cross Product, Orientation & Shoelace Formula',
        summary: 'Exact integer geometry without floating-point errors.',
        details: [
          'Orientation of ordered triplet (A, B, C): `cross(B - A, C - A)` -> `> 0` counter-clockwise (left turn), `< 0` clockwise (right turn), `== 0` collinear.',
          'Shoelace Formula: `2 * Area = |sum_{i=0}^{n-1} (x_i * y_{i+1} - y_i * x_{i+1})|` (keep `2 * Area` as an exact integer!).',
          'Pick\'s Theorem (lattice polygon): `Area = Interior + Boundary/2 - 1`.'
        ]
      },
      {
        title: 'Convex Hull (Andrew\'s Monotone Chain)',
        summary: 'Simpler and less bug-prone than Graham Scan (no polar angle sorting!).',
        details: [
          'Sort points lexicographically by `(x, y)` and remove duplicates.',
          'Build lower hull left-to-right and upper hull right-to-left, popping the last point while `cross(hull[k-2], hull[k-1], p) <= 0`.'
        ]
      },
      {
        title: 'Nim & Sprague-Grundy Theorem (MEX)',
        summary: 'Solving any impartial game via XOR of Grundy numbers.',
        details: [
          'MEX (Minimum Excluded non-negative integer): `mex({0, 1, 3}) = 2`.',
          '`g(terminal) = 0`. `g(u) = mex({g(v) : u -> v})`. First player wins iff `g(start) != 0`.',
          'If a game splits into independent subgames `G1 + G2`, `g(G1 + G2) = g(G1) ^ g(G2)`!'
        ]
      }
    ],
    complexities: [
      { operation: 'Cross Product / Orientation', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Polygon Area (Shoelace)', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Convex Hull (Monotone Chain)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' },
      { operation: 'Grundy Number DP (States V, Moves E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' }
    ],
    pseudocodeTitle: 'Andrew\'s Monotone Chain Convex Hull',
    pseudocode: `function convexHull(pts):
    sort pts by (x, y) ascending; deduplicate
    if pts.size <= 2: return pts
    lower = [], upper = []
    for p in pts:
        while lower.size >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.push(p)
    for p in reversed(pts):
        while upper.size >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.push(p)
    lower.pop(); upper.pop()
    return lower + upper`,
    example: {
      title: 'Nim XOR & Grundy Example',
      problemStatement: 'Three Nim piles of sizes [3, 4, 5]. Who wins with optimal play and what is the winning first move?',
      input: 'Piles = [3, 4, 5]',
      output: 'First player wins; reduce pile 3 -> 1 (leaving [1, 4, 5])',
      steps: [
        'Compute XOR sum: 3 ^ 4 ^ 5 = 011 ^ 100 ^ 101 = 010 = 2 (!= 0 -> Winning state).',
        'Find a pile p where (p ^ 2) < p: 3 ^ 2 = 1 < 3!',
        'Reduce pile 3 to 1 -> remaining piles [1, 4, 5] have XOR = 1 ^ 4 ^ 5 = 0 (Losing state for opponent!).'
      ],
      explanation: 'Any move from XOR == 0 forces XOR != 0, and from any XOR != 0 there is always a move back to XOR == 0.'
    },
    code: {
      title: 'Exact Integer Convex Hull (Monotone Chain) in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Pt {
    long long x, y;
    bool operator<(const Pt& o) const { return x < o.x || (x == o.x && y < o.y); }
    bool operator==(const Pt& o) const { return x == o.x && y == o.y; }
};

long long cross(const Pt& O, const Pt& A, const Pt& B) {
    return (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x);
}

vector<Pt> convexHull(vector<Pt> pts) {
    sort(pts.begin(), pts.end());
    pts.erase(unique(pts.begin(), pts.end()), pts.end());
    int n = pts.size();
    if (n <= 2) return pts;
    vector<Pt> h;
    for (int i = 0; i < n; ++i) {
        while (h.size() >= 2 && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    size_t lowerSz = h.size();
    for (int i = n - 2; i >= 0; --i) {
        while (h.size() > lowerSz && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    h.pop_back();
    return h;
}`,
      python: `def cross(o: tuple[int, int], a: tuple[int, int], b: tuple[int, int]) -> int:
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(pts: list[tuple[int, int]]) -> list[tuple[int, int]]:
    pts = sorted(set(pts))
    if len(pts) <= 2:
        return pts
    lower: list[tuple[int, int]] = []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    upper: list[tuple[int, int]] = []
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]`
    },
    references: [
      { topicId: 'bit-manipulation', label: 'Bit Manipulation', reason: 'Nim & Sprague-Grundy rely directly on bitwise XOR.' },
      { topicId: 'pattern-merge-intervals', label: 'Line Sweep Pattern', reason: 'Line Sweep solves closest pair and rectangle union area in geometry.' }
    ],
    problems: [
      {
        id: 'cf-166b',
        title: 'Polygons',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/166/B',
        rating: '2100',
        subtopic: 'Convex Hull Inclusion Test',
        hint: 'Merge points of polygon A and B, compute convex hull keeping collinear points, and verify no point of B appears on the hull!'
      },
      {
        id: 'atc-abc296-f',
        title: 'Convex Quadrilateral (ABC266 C)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc266/tasks/abc266_c',
        rating: 'ABC-C',
        subtopic: 'Cross Product Turn Orientation',
        hint: 'Check that all 4 consecutive cross products are strictly positive (all left turns).'
      },
      {
        id: 'cf-1194d',
        title: '1-2-K Game',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1194/D',
        rating: '1700',
        subtopic: 'Combinatorial Game Theory / Grundy Periodicity',
        hint: 'Compute small Win/Lose states for small N to spot the exact mod-3 or mod-(K+1) periodicity!'
      }
    ]
  }
];
