import { Topic } from '../../types/content';

export const searchOrderPatterns: Topic[] = [
  {
    id: 'pattern-binary-search-answer',
    section: 'patterns',
    category: 'Search & Ordering Patterns',
    title: 'Binary Search on Answer (Parametric Search)',
    tagline: 'Turning "Minimize the Maximum" or "Maximize the Minimum" into an O(N log MAX) monotonic feasibility check.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Binary Search on Answer is arguably the **single highest-ROI pattern** in both interviews and competitive programming. Whenever a problem asks to **Minimize the Maximum** (e.g., minimize max workload across K workers) or **Maximize the Minimum** (e.g., maximize minimum distance between K cows), you don\'t search an array — you binary search the **answer space `[lo, hi]`** directly!',
      'Write a boolean predicate `check(mid)`: "Is it possible to achieve an answer of `mid` (or better)?" If `check(mid)` is monotonic (`F F F T T T` for minimization, or `T T T F F F` for maximization), binary search finds the exact optimal boundary in `log2(hi - lo)` calls (~60 calls even for `hi = 10^18`!).',
      'Also handles **Fractional / Average Maximization** (Dinkelbach / `max sum(a_i)/sum(b_i) >= X` <=> `sum(a_i - X * b_i) >= 0`) and **K-th Smallest Pair/Sum** (`count(pairs <= mid) >= K`)!'
    ],
    whenToUse: [
      'Problem phrasing: "Minimize the maximum...", "Maximize the minimum...", "Find the K-th smallest...".',
      'Direct optimization looks hard, but verifying whether a fixed candidate value `X` is feasible is an easy O(N) greedy or BFS!',
      'Maximizing a ratio `sum(v_i) / sum(w_i)` -> binary search real `X` (80 iterations) checking `sum(v_i - X * w_i) >= 0`!'
    ],
    commonPitfalls: [
      'Setting `hi` too small! Always calculate the true worst-case upper bound (e.g., `sum(A)` or `1e18`), and watch for overflow inside `check(mid)`!',
      'Non-monotonic predicate: verify that if `X` is feasible, `X + 1` (for minimize) or `X - 1` (for maximize) is ALWAYS feasible.',
      'Floating-point Binary Search infinite loop: NEVER write `while (hi - lo > 1e-9)` — ALWAYS run a fixed `for (int iter = 0; iter < 100; ++iter)` loop!'
    ],
    subConcepts: [
      {
        title: 'Min-Max vs Max-Min Templates',
        summary: 'Two exact templates that eliminate off-by-one errors.',
        details: [
          'Minimize Answer (F...F T...T): `mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid; else lo = mid + 1;`.',
          'Maximize Answer (T...T F...F): `mid = lo + (hi - lo + 1) / 2; if (ok(mid)) lo = mid; else hi = mid - 1;`.'
        ]
      },
      {
        title: 'Binary Search for Real / Ratio Optimization',
        summary: '100 iterations shrinks `[0, 10^9]` to precision `10^9 / 2^100 < 10^-21`!',
        details: [
          'To maximize `sum(a_i) / sum(b_i)` over K chosen items: for fixed `mid`, score each item `a_i - mid * b_i`, pick top K, check if sum >= 0!'
        ]
      }
    ],
    complexities: [
      { operation: 'Integer Answer Space [0, R]', average: 'O(T_check * log R)', worst: 'O(T_check * log R)', space: 'O(1)' },
      { operation: 'Real Answer Space (100 iters)', average: 'O(100 * T_check)', worst: 'O(100 * T_check)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Minimize Maximum Partition Sum (Split Array into K Subarrays)',
    pseudocode: `function canSplit(A, K, maxAllowed):
    parts = 1, curSum = 0
    for x in A:
        if curSum + x > maxAllowed:
            parts += 1
            curSum = x
        else:
            curSum += x
    return parts <= K

function minMaxSubarraySum(A, K):
    lo = max(A), hi = sum(A)
    while lo < hi:
        mid = lo + (hi - lo) / 2
        if canSplit(A, K, mid): hi = mid
        else: lo = mid + 1
    return lo`,
    example: {
      title: 'Split [7, 2, 5, 10, 8] into K = 2 Subarrays Minimizing Max Sum',
      problemStatement: 'Partition [7, 2, 5, 10, 8] into 2 contiguous subarrays to minimize the largest subarray sum.',
      input: 'A = [7, 2, 5, 10, 8], K = 2',
      output: '18 ([7, 2, 5] = 14, [10, 8] = 18)',
      steps: [
        'lo = max(A) = 10, hi = sum(A) = 32.',
        'mid = 21: [7,2,5]=14, [10,8]=18 -> 2 parts <= 2 (True) -> hi = 21.',
        'mid = 15: [7,2,5]=14, [10]=10, [8]=8 -> 3 parts > 2 (False) -> lo = 16.',
        'mid = 18: [7,2,5]=14, [10,8]=18 -> 2 parts <= 2 (True) -> hi = 18.',
        'mid = 17: [7,2,5]=14, [10]=10, [8]=8 -> 3 parts > 2 (False) -> lo = 18. Return 18!'
      ],
      explanation: 'Checking if a cap `mid` fits in <= K subarrays is a trivial O(N) greedy scan.'
    },
    code: {
      title: 'Binary Search on Answer: Split Array / Aggressive Cows (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Maximize minimum distance between k placed items on sorted positions
long long maxMinDistance(vector<long long> pos, int k) {
    sort(pos.begin(), pos.end());
    auto ok = [&](long long d) {
        int placed = 1;
        long long last = pos[0];
        for (int i = 1; i < (int)pos.size(); ++i) {
            if (pos[i] - last >= d) {
                placed++;
                last = pos[i];
                if (placed >= k) return true;
            }
        }
        return false;
    };
    long long lo = 0, hi = pos.back() - pos.front();
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        if (ok(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}`,
      python: `def max_min_distance(pos: list[int], k: int) -> int:
    """Maximize the minimum distance between k chosen sorted positions."""
    pos = sorted(pos)

    def ok(d: int) -> bool:
        placed = 1
        last = pos[0]
        for p in pos[1:]:
            if p - last >= d:
                placed += 1
                last = p
                if placed >= k:
                    return True
        return False

    lo, hi = 0, pos[-1] - pos[0]
    while lo < hi:
        mid = lo + (hi - lo + 1) // 2
        if ok(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`
    },
    references: [
      { topicId: 'sorting-searching', label: 'Sorting & Searching (Algo)', reason: 'Provides the monotonic binary search invariant.' },
      { topicId: 'greedy', label: 'Greedy Algorithms (Algo)', reason: 'Most `check(mid)` feasibility functions are O(N) greedy scans.' }
    ],
    problems: [
      {
        id: 'cf-371c',
        title: 'Hamburgers',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/371/C',
        rating: '1600',
        subtopic: 'Binary Search on Max Count up to 10^13',
        hint: 'Check if making `mid` hamburgers costs <= budget r; binary search `mid` in `[0, 10^13]`.'
      },
      {
        id: 'cf-1117c',
        title: 'Magic Ship',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1117/C',
        rating: '1900',
        subtopic: 'Binary Search on Minimum Days',
        hint: 'After `d` days, wind moves you deterministically to `(wx, wy)`; you can reach `(x2, y2)` iff Manhattan distance `<= d`!'
      },
      {
        id: 'atc-abc144-e',
        title: 'Gluttony',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc144/tasks/abc144_e',
        rating: 'ABC-E',
        subtopic: 'Min-Max Binary Search + Rearrangement Greedy',
        hint: 'Pair largest A with smallest F; binary search max product `mid` and check total training reductions `<= K`.'
      }
    ]
  },
  {
    id: 'pattern-merge-intervals',
    section: 'patterns',
    category: 'Search & Ordering Patterns',
    title: 'Merge Intervals & Line Sweep',
    tagline: 'Interval merging, overlap counting, event sorting (`+1` at start, `-1` at end), and 2D coordinate sweep.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Interval problems ask about unions, intersections, gaps, or maximum simultaneous overlaps among segments `[L_i, R_i]`. Almost every interval problem begins by **sorting** either the intervals themselves or their **endpoint events**.',
      '**Merge Intervals**: Sort by `start` ascending. If `next.start <= cur.end`, merge via `cur.end = max(cur.end, next.end)`; otherwise emit `cur` and start a new merged interval.',
      '**Line Sweep (Event Sorting)**: Split each interval `[L, R]` into two events: `(L, +1)` (enter) and `(R, -1)` (leave). Sort all 2N events by coordinate and sweep left-to-right maintaining `active` count — solving Maximum Simultaneous Overlaps (Meeting Rooms II), Total Union Length, and 2D Rectangle Union Area (with Segment Tree)!'
    ],
    whenToUse: [
      'Merging overlapping ranges, inserting a new interval, finding free time gaps.',
      'Maximum overlapping intervals at any instant (Meeting Rooms II, max concurrent customers).',
      '1D/2D geometric intersection, Skyline problem, or offline range queries where events activate/deactivate at `L` and `R`.'
    ],
    commonPitfalls: [
      'Tie-breaking at equal coordinates in Line Sweep! Decide carefully: if `[1, 3]` and `[3, 5]` DO overlap at `3`, process `+1` BEFORE `-1`; if they do NOT overlap (half-open `[1, 3)` and `[3, 5)`), process `-1` BEFORE `+1`!',
      'Using `cur.end = next.end` instead of `cur.end = max(cur.end, next.end)` when one interval completely contains another (`[1, 10]` followed by `[2, 5]`)!'
    ],
    subConcepts: [
      {
        title: 'Closed vs Half-Open Tie-Breaking in Line Sweep',
        summary: 'One sign error in event sorting changes boundary overlap counts.',
        details: [
          'Half-open `[L, R)`: events `(L, +1)` and `(R, -1)`. Default pair sort puts `-1` before `+1` at equal x -> `[1, 3)` and `[3, 5)` do NOT overlap.',
          'Closed `[L, R]`: events `(L, +1)` and `(R + 1, -1)` (for integers) or `(L, -1)` / `(R, +1)` negated so starts come first!'
        ]
      },
      {
        title: 'Union Length of Intervals via Sweep',
        summary: 'Accumulate `x - prevX` whenever `active > 0` before applying the event delta.',
        details: [
          'Works directly even when coordinates are up to `10^18` without any array allocation!'
        ]
      }
    ],
    complexities: [
      { operation: 'Merge Intervals', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' },
      { operation: '1D Line Sweep (Events)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Line Sweep: Max Simultaneous Overlaps & Total Union Length',
    pseudocode: `events = []
for (L, R) in intervals:              // half-open [L, R)
    events.push((L, +1))
    events.push((R, -1))
sort(events)                         // at equal x, -1 comes before +1

active = 0, maxOverlap = 0, unionLen = 0, prevX = events[0].x
for (x, delta) in events:
    if active > 0:
        unionLen += (x - prevX)
    active += delta
    maxOverlap = max(maxOverlap, active)
    prevX = x`,
    example: {
      title: 'Meeting Rooms (Max Overlap) on [1, 4), [2, 5), [4, 7)',
      problemStatement: 'Find the maximum number of simultaneous meetings and total covered time.',
      input: '[1, 4), [2, 5), [4, 7)',
      output: 'maxOverlap = 2, unionLen = 6 ([1, 7))',
      steps: [
        'Sorted events: (1,+1), (2,+1), (4,-1), (4,+1), (5,-1), (7,-1).',
        '(1,+1): active=1, max=1, prev=1.',
        '(2,+1): union+=1, active=2, max=2, prev=2.',
        '(4,-1): union+=2 (3), active=1, prev=4.',
        '(4,+1): union+=0, active=2, max=2, prev=4.',
        '(5,-1): union+=1 (4), active=1, prev=5.',
        '(7,-1): union+=2 (6), active=0. Done!'
      ],
      explanation: 'Processing `(4, -1)` before `(4, +1)` accurately reflects that meeting 1 ended before meeting 3 began.'
    },
    code: {
      title: 'Merge Intervals & Line Sweep Event Processor (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, long long>> mergeIntervals(vector<pair<long long, long long>> ivs) {
    if (ivs.empty()) return {};
    sort(ivs.begin(), ivs.end());
    vector<pair<long long, long long>> res = {ivs[0]};
    for (int i = 1; i < (int)ivs.size(); ++i) {
        if (ivs[i].first <= res.back().second)
            res.back().second = max(res.back().second, ivs[i].second);
        else
            res.push_back(ivs[i]);
    }
    return res;
}

// Half-open [L, R): returns {maxOverlap, totalUnionLength}
pair<int, long long> lineSweep(const vector<pair<long long, long long>>& ivs) {
    vector<pair<long long, int>> ev;
    ev.reserve(ivs.size() * 2);
    for (auto [l, r] : ivs) { ev.push_back({l, +1}); ev.push_back({r, -1}); }
    sort(ev.begin(), ev.end());
    int active = 0, maxOv = 0;
    long long unionLen = 0, prevX = ev.empty() ? 0 : ev[0].first;
    for (auto [x, d] : ev) {
        if (active > 0) unionLen += (x - prevX);
        active += d;
        maxOv = max(maxOv, active);
        prevX = x;
    }
    return {maxOv, unionLen};
}`,
      python: `def merge_intervals(ivs: list[tuple[int, int]]) -> list[tuple[int, int]]:
    if not ivs:
        return []
    ivs = sorted(ivs)
    res = [list(ivs[0])]
    for l, r in ivs[1:]:
        if l <= res[-1][1]:
            if r > res[-1][1]:
                res[-1][1] = r
        else:
            res.append([l, r])
    return [(l, r) for l, r in res]

def line_sweep(ivs: list[tuple[int, int]]) -> tuple[int, int]:
    """Half-open [L, R): returns (max_overlap, total_union_length)."""
    events = []
    for l, r in ivs:
        events.append((l, 1))
        events.append((r, -1))
    events.sort()
    active = max_ov = union_len = 0
    prev_x = events[0][0] if events else 0
    for x, d in events:
        if active > 0:
            union_len += x - prev_x
        active += d
        if active > max_ov:
            max_ov = active
        prev_x = x
    return max_ov, union_len`
    },
    references: [
      { topicId: 'sorting-searching', label: 'Sorting & Searching (Algo)', reason: 'Event sorting is the O(N log N) backbone of Line Sweep.' },
      { topicId: 'greedy', label: 'Greedy Algorithms (Algo)', reason: 'Interval Scheduling and Interval Covering pair directly with interval sorting.' }
    ],
    problems: [
      {
        id: 'cf-1420c',
        title: 'Covered Points Count',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1000/C',
        rating: '1700',
        subtopic: 'Line Sweep over 10^18 Coordinates',
        hint: 'Add events `(l, +1)` and `(r + 1, -1)`; between consecutive events add `(x - prevX)` to `ans[active]`!'
      },
      {
        id: 'atc-abc256-d',
        title: 'Union of Interval',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc256/tasks/abc256_d',
        rating: 'ABC-D',
        subtopic: 'Merge Intervals',
        hint: 'Sort intervals by L and merge overlapping ranges in O(N log N).'
      },
      {
        id: 'cc-cletab',
        title: 'Overlapping Intervals / Sweep Practice (TADELIVE / INTERVAL)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/MSTICK',
        rating: '1600',
        subtopic: 'Interval Events & Range Bounds',
        hint: 'Combine interval reasoning with RMQ / sweep boundaries.'
      }
    ]
  },
  {
    id: 'pattern-monotonic-stack-queue',
    section: 'patterns',
    category: 'Search & Ordering Patterns',
    title: 'Monotonic Stack & Monotonic Deque',
    tagline: 'Next Greater/Smaller Element, Largest Rectangle in Histogram, Subarray Min/Max Sum Contribution, and O(N) Sliding Window Max.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'A **Monotonic Stack** maintains elements in strictly increasing or strictly decreasing order from bottom to top. When a new element `A[i]` violates the order, we pop all dominated elements — and **the exact moment an element is popped, `A[i]` is its Next Greater (or Smaller) Element!**',
      'Because every element is pushed ONCE and popped AT MOST ONCE, the entire traversal is strictly **O(N)**!',
      'A **Monotonic Deque** extends this to a fixed sliding window of size K: pop dominated elements from the **back**, and pop expired indices (`dq.front() <= i - K`) from the **front**. The front of the deque is ALWAYS the exact window minimum or maximum in **O(1)** amortized!'
    ],
    whenToUse: [
      'Finding Next/Previous Greater or Smaller Element for every index in O(N).',
      'Largest Rectangle in Histogram & Maximal Rectangle in a Binary Matrix.',
      'Sum of `min(subarray)` or `max(subarray)` over ALL subarrays -> Contribution Technique using Prev/Next Smaller Element!',
      'Sliding Window Maximum/Minimum in O(N) and Monotonic Queue DP Optimization.'
    ],
    commonPitfalls: [
      'Double-counting equal elements in Subarray Min/Max Contribution! If `A = [2, 2]`, BOTH 2s would claim `[2, 2]` if you use strict `<` on both sides. Fix: use strict `<` on ONE side (e.g. left) and non-strict `<=` on the OTHER side (right)!',
      'Storing VALUES instead of INDICES on the monotonic stack/deque — ALWAYS store INDICES so you can compute widths `r - l - 1` and check window expiration `dq.front() <= i - K`!'
    ],
    subConcepts: [
      {
        title: 'Largest Rectangle in Histogram (O(N))',
        summary: 'Each bar `h[i]` expands left to Previous Smaller `L[i]` and right to Next Smaller `R[i]`.',
        details: [
          'Area with `h[i]` as limiting height = `h[i] * (R[i] - L[i] - 1)`.',
          'Push a sentinel `0` at the end of the histogram to flush all remaining bars from the increasing stack in one pass!'
        ]
      },
      {
        title: 'Sum of Subarray Minimums (Contribution + Monotonic Stack)',
        summary: 'Element `A[i]` is the minimum of `(i - L[i]) * (R[i] - i)` subarrays.',
        details: [
          '`L[i]` = nearest index `< i` with `A[L[i]] < A[i]` (or -1).',
          '`R[i]` = nearest index `> i` with `A[R[i]] <= A[i]` (or N).',
          'Total sum of minimums = `sum_i A[i] * (i - L[i]) * (R[i] - i)` in O(N)!'
        ]
      }
    ],
    complexities: [
      { operation: 'Next Greater / Smaller for all N', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Largest Rectangle in Histogram', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Sliding Window Max/Min (Deque)', average: 'O(N)', worst: 'O(N)', space: 'O(K)' }
    ],
    pseudocodeTitle: 'Sliding Window Maximum (Monotonic Deque) & Histogram (Monotonic Stack)',
    pseudocode: `// Sliding Window Maximum of size K in O(N)
deque dq = []                        // stores indices; A[dq] is strictly decreasing
for i = 0 to N - 1:
    while dq not empty and dq.front() <= i - K:
        dq.pop_front()               // remove expired index
    while dq not empty and A[dq.back()] <= A[i]:
        dq.pop_back()                // remove dominated smaller elements
    dq.push_back(i)
    if i >= K - 1:
        output(A[dq.front()])`,
    example: {
      title: 'Sliding Window Maximum for [1, 3, -1, -3, 5, 3, 6], K = 3',
      problemStatement: 'Output the maximum of every contiguous window of size 3.',
      input: 'A = [1, 3, -1, -3, 5, 3, 6], K = 3',
      output: '[3, 3, 5, 5, 6]',
      steps: [
        'i=0 (1): dq=[0(1)]',
        'i=1 (3): pop 0(1), dq=[1(3)]',
        'i=2 (-1): dq=[1(3), 2(-1)] -> out 3',
        'i=3 (-3): dq=[1(3), 2(-1), 3(-3)] -> out 3',
        'i=4 (5): expire 1? 1<=1 yes pop_front; pop -3,-1; dq=[4(5)] -> out 5',
        'i=5 (3): dq=[4(5), 5(3)] -> out 5',
        'i=6 (6): pop 3, 5; dq=[6(6)] -> out 6.'
      ],
      explanation: 'At every step, `dq.front()` is the oldest unexpired element that has not been beaten by a larger element to its right.'
    },
    code: {
      title: 'Largest Rectangle in Histogram & Sliding Window Max (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long largestHistogram(vector<long long> h) {
    h.push_back(0); // sentinel flushes stack
    vector<int> st;
    long long best = 0;
    for (int i = 0; i < (int)h.size(); ++i) {
        while (!st.empty() && h[st.back()] > h[i]) {
            long long height = h[st.back()]; st.pop_back();
            int left = st.empty() ? -1 : st.back();
            best = max(best, height * (i - left - 1));
        }
        st.push_back(i);
    }
    return best;
}

vector<int> slidingWindowMax(const vector<int>& a, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)a.size(); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}`,
      python: `from collections import deque

def largest_histogram(heights: list[int]) -> int:
    h = heights + [0]
    st: list[int] = []
    best = 0
    for i, val in enumerate(h):
        while st and h[st[-1]] > val:
            height = h[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height * (i - left - 1))
        st.append(i)
    return best

def sliding_window_max(a: list[int], k: int) -> list[int]:
    dq: deque[int] = deque()
    res: list[int] = []
    for i, x in enumerate(a):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(a[dq[0]])
    return res`
    },
    references: [
      { topicId: 'stacks-queues', label: 'Stacks, Queues & Deques (DS)', reason: 'Monotonic patterns enforce an ordering invariant inside stacks and deques.' },
      { topicId: 'pattern-dp-sos-optimization', label: 'DP Optimizations Pattern', reason: 'Monotonic Deque optimizes sliding-window DP transitions from O(NK) to O(N).' }
    ],
    problems: [
      {
        id: 'cf-547b',
        title: 'Mike and Feet',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/547/B',
        rating: '1900',
        subtopic: 'Monotonic Stack (Prev/Next Smaller)',
        hint: 'Each a[i] is the minimum of a maximal window of length `R[i] - L[i] - 1`; update `ans[len] = max(ans[len], a[i])` and suffix-max!'
      },
      {
        id: 'cf-817d',
        title: 'Imbalanced Array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/817/D',
        rating: '1900',
        subtopic: 'Sum of (Max - Min) Over All Subarrays',
        hint: 'Compute `sum(max) - sum(min)` using two monotonic stacks with strict `<` on left and `<=` on right.'
      },
      {
        id: 'atc-abc189-c',
        title: 'Mandarin Orange',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc189/tasks/abc189_c',
        rating: 'ABC-C',
        subtopic: 'Largest Rectangle in Histogram',
        hint: 'Direct application of Largest Rectangle in Histogram in O(N)!'
      }
    ]
  },
  {
    id: 'pattern-top-k-two-heaps',
    section: 'patterns',
    category: 'Search & Ordering Patterns',
    title: 'Top-K Elements, K-Way Merge & Two Heaps',
    tagline: 'O(N log K) Top-K selection, O(N log K) K-Way Sorted Merge, and Dual-Heap Running Median.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Three high-frequency interview & CP patterns revolve around Priority Queues (Heaps):',
      '1. **Top-K Elements**: Keep a **Min-Heap** of size K to find the K **LARGEST** elements in O(N log K) time and O(K) space (evict the smallest whenever size exceeds K — opposite heap orientation!).',
      '2. **K-Way Merge**: Merge K sorted arrays/lists (or find K-th smallest element in a sorted matrix) by pushing the head of each list into a Min-Heap, popping the global minimum, and pushing the next element from that same list -> O(N log K).',
      '3. **Two Heaps (Running Median)**: Maintain a **Max-Heap** `lo` (smaller half) and a **Min-Heap** `hi` (larger half) with invariant `0 <= lo.size() - hi.size() <= 1`. The median is ALWAYS `lo.top()` (odd) or `(lo.top() + hi.top()) / 2` (even) in **O(1)**!'
    ],
    whenToUse: [
      'Streaming Top-K largest/smallest elements or K closest points.',
      'Merging K sorted streams, K-th smallest pair sum across two sorted arrays.',
      'Maintaining running median or dynamic k-th percentile of a stream.'
    ],
    commonPitfalls: [
      'Using a Max-Heap instead of a Min-Heap for Top-K Largest — a Max-Heap doesn\'t let you evict the weakest of the K candidates in O(log K)!',
      'In Two Heaps: forgetting to ALWAYS route a new element through `lo` -> move `lo.top()` to `hi` -> rebalance back to `lo` if `hi.size() > lo.size()` (this 4-line idiom guarantees `lo.top() <= hi.top()` without messy `if/else`!).'
    ],
    subConcepts: [
      {
        title: 'Two Heaps Rebalance Idiom',
        summary: '4 bug-free lines maintain both size balance AND ordering `max(lo) <= min(hi)`.',
        details: [
          '1. `lo.push(x)`',
          '2. `hi.push(lo.top()); lo.pop();`',
          '3. `if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }`',
          'Done! `lo.size()` is always equal to `hi.size()` or `hi.size() + 1`, and every element in `lo` <= every element in `hi`.'
        ]
      }
    ],
    complexities: [
      { operation: 'Top-K from N elements', average: 'O(N log K)', worst: 'O(N log K)', space: 'O(K)' },
      { operation: 'K-Way Merge (Total N elements)', average: 'O(N log K)', worst: 'O(N log K)', space: 'O(K)' },
      { operation: 'Two-Heap Running Median (Insert / Query)', average: 'O(log N) / O(1)', worst: 'O(log N) / O(1)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Two Heaps Running Median',
    pseudocode: `maxHeap lo, minHeap hi
function addNum(x):
    lo.push(x)
    hi.push(lo.pop())
    if hi.size > lo.size:
        lo.push(hi.pop())

function getMedian():
    if lo.size > hi.size: return lo.top()
    return (lo.top() + hi.top()) / 2.0`,
    example: {
      title: 'Running Median on Stream [5, 2, 10, 4]',
      problemStatement: 'Output median after each insertion.',
      input: '[5, 2, 10, 4]',
      output: '[5, 3.5, 5, 4.5]',
      steps: [
        'Add 5: lo=[5], hi=[] -> med = 5.',
        'Add 2: lo=[2], hi=[5] -> med = (2+5)/2 = 3.5.',
        'Add 10: lo=[5,2], hi=[10] -> med = 5.',
        'Add 4: lo=[4,2], hi=[5,10] -> med = (4+5)/2 = 4.5.'
      ],
      explanation: 'Every insertion does at most 3 heap operations (O(log N)), and median queries are O(1).'
    },
    code: {
      title: 'Two-Heap Running Median (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct MedianFinder {
    priority_queue<long long> lo; // max-heap (smaller half)
    priority_queue<long long, vector<long long>, greater<long long>> hi; // min-heap

    void add(long long x) {
        lo.push(x);
        hi.push(lo.top()); lo.pop();
        if (hi.size() > lo.size()) {
            lo.push(hi.top()); hi.pop();
        }
    }

    double median() const {
        if (lo.size() > hi.size()) return lo.top();
        return (lo.top() + hi.top()) / 2.0;
    }
};`,
      python: `import heapq

class MedianFinder:
    def __init__(self) -> None:
        self.lo: list[int] = []  # max-heap via negated values
        self.hi: list[int] = []  # min-heap

    def add(self, x: int) -> None:
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def median(self) -> float:
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2.0`
    },
    references: [
      { topicId: 'heaps-priority-queues', label: 'Heaps & Priority Queues (DS)', reason: 'Directly implements Top-K, K-Way Merge, and Two Heaps.' },
      { topicId: 'bst-balanced-trees', label: 'BST & PBDS Ordered Set (DS)', reason: 'Alternative when you also need arbitrary deletion + arbitrary k-th order statistic.' }
    ],
    problems: [
      {
        id: 'atc-abc234-d',
        title: 'Prefix K-th Max',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc234/tasks/abc234_d',
        rating: 'ABC-D',
        subtopic: 'Min-Heap of Size K',
        hint: 'Maintain a Min-Heap of the K largest elements seen so far; its top is always the K-th largest!'
      },
      {
        id: 'atc-abc127-f',
        title: 'Absolute Minima',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc127/tasks/abc127_f',
        rating: 'ABC-F',
        subtopic: 'Two Heaps Running Median + Sum of |x - a_i|',
        hint: 'The minimizer of sum |x - a_i| is the median! Track sum(lo) and sum(hi) alongside the Two Heaps.'
      },
      {
        id: 'cf-1935c',
        title: 'Messenger in MAC',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1935/C',
        rating: '1800',
        subtopic: 'Sorting + Max-Heap Budget Maintenance',
        hint: 'Sort by b_i, fix left endpoint l, sweep r keeping smallest a_i values in a max-heap while sum + (b_r - b_l) <= L.'
      }
    ]
  }
];
