import { Topic } from '../../types/content';

export const arrayPatterns: Topic[] = [
  {
    id: 'pattern-two-pointers',
    section: 'patterns',
    category: 'Array & Sequence Patterns',
    title: 'Two Pointers Pattern',
    tagline: 'Opposite-ends convergence, same-direction reader/writer, merging two sorted arrays, and Fast & Slow cycle detection.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'The Two Pointers pattern replaces nested O(N^2) loops with a single O(N) linear scan by exploiting **monotonicity** or **structural ordering** so that two indices `l` and `r` each move monotonically across the array at most N times total.',
      'It comes in four distinct sub-patterns: (1) **Opposite Ends** (`l = 0, r = n - 1` moving inward on sorted arrays: 2Sum/3Sum, Container With Most Water, Palindrome check), (2) **Same Direction** (`slow` writes valid items while `fast` scans: deduplication, partitioning), (3) **Two-Array Merge** (`i` on A, `j` on B), and (4) **Fast & Slow (Floyd\'s Tortoise & Hare)** for cycle detection in linked lists and functional graphs.',
      'The core invariant proof: whenever you advance `l` or decrement `r`, you MUST be 100% certain that all skipped pairs are strictly suboptimal or invalid.'
    ],
    whenToUse: [
      'Sorted array (or sortable array) asking for pairs/triplets summing to target or bounded by K.',
      'In-place O(1) space array filtering, deduplication, or Dutch National Flag partitioning.',
      'Finding cycles or midpoints in Linked Lists or functional graphs (`f(x)` iterated sequences).'
    ],
    commonPitfalls: [
      'Applying opposite-ends Two Pointers on an UNSORTED array (or forgetting that sorting changes original indices — store `{val, origIdx}` if indices are needed!).',
      'Missing duplicate skips in 3Sum/4Sum: after finding a match, skip equal adjacent values for BOTH `l` and `r` and the outer loop `i`.',
      'Using `while (l <= r)` vs `while (l < r)`: for distinct pair indices `i < j`, ALWAYS use `l < r`!'
    ],
    subConcepts: [
      {
        title: 'Opposite Ends (Converging Pointers)',
        summary: 'In sorted array A: if `A[l] + A[r] < target`, `A[l]` can NEVER pair with anything <= `A[r]`, so `l++` is safe!',
        details: [
          'For 3Sum: sort O(N log N), fix `i`, then run opposite-ends Two Pointers on `[i+1 .. n-1]` -> O(N^2) total.',
          'For counting pairs with `A[l] + A[r] <= X`: when `A[l] + A[r] <= X`, ALL `(r - l)` elements `A[l+1..r]` pair validly with `A[l]`, so `ans += (r - l); l++;`!'
        ]
      },
      {
        title: 'Same-Direction (Read / Write) & Two-Sequence Merge',
        summary: 'Partitioning in-place or counting valid pairs across two sorted sequences.',
        details: [
          'Merge two sorted arrays in O(N + M) by advancing whichever pointer has the smaller element.',
          'Count pairs `(i, j)` with `A[i] < B[j]` in O(N + M) using one pointer per sorted array.'
        ]
      },
      {
        title: 'Fast & Slow Pointers (Floyd\'s Cycle Finding)',
        summary: 'Finds cycle entry and cycle length in O(N) time, O(1) memory.',
        details: [
          'Move `slow = next(slow)` and `fast = next(next(fast))` until they meet.',
          'Reset `slow = head` and advance both 1 step at a time — they meet at the EXACT cycle entry node!'
        ]
      }
    ],
    complexities: [
      { operation: 'Two Pointers Scan (already sorted)', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'With Initial Sort (2Sum / Pairs)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(1)' },
      { operation: '3Sum (Outer loop + 2P)', average: 'O(N^2)', worst: 'O(N^2)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Counting Pairs with Sum <= X in O(N log N)',
    pseudocode: `function countPairsAtMostX(A, X):
    sort(A)
    l = 0, r = N - 1, ans = 0
    while l < r:
        if A[l] + A[r] <= X:
            ans += (r - l)   // A[l] pairs validly with EVERY index in [l+1 .. r]
            l += 1
        else:
            r -= 1
    return ans`,
    example: {
      title: 'Count Pairs with Sum <= 7 in [1, 2, 4, 5, 6]',
      problemStatement: 'Count pairs `(i < j)` with `A[i] + A[j] <= 7`.',
      input: 'A = [1, 2, 4, 5, 6], X = 7',
      output: '6 pairs',
      steps: [
        'l=0 (1), r=4 (6): 1+6=7 <= 7 -> ans += 4 (pairs with 2,4,5,6), l=1.',
        'l=1 (2), r=4 (6): 2+6=8 > 7 -> r=3.',
        'l=1 (2), r=3 (5): 2+5=7 <= 7 -> ans += 2 (pairs with 4,5), l=2.',
        'l=2 (4), r=3 (5): 4+5=9 > 7 -> r=2. Loop ends (l == r). Total = 6.'
      ],
      explanation: 'Every iteration strictly shrinks `r - l` by 1, guaranteeing at most N - 1 iterations.'
    },
    code: {
      title: 'Count Pairs in Range [L, R] via Two Pointers (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Count pairs (i < j) with a[i] + a[j] <= limit in O(N) on sorted array
long long countAtMost(const vector<long long>& a, long long limit) {
    long long cnt = 0;
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        if (a[l] + a[r] <= limit) {
            cnt += (r - l);
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// Pairs with L <= a[i] + a[j] <= R
long long countInRange(vector<long long> a, long long L, long long R) {
    sort(a.begin(), a.end());
    return countAtMost(a, R) - countAtMost(a, L - 1);
}`,
      python: `def count_at_most(a: list[int], limit: int) -> int:
    cnt = 0
    l, r = 0, len(a) - 1
    while l < r:
        if a[l] + a[r] <= limit:
            cnt += r - l
            l += 1
        else:
            r -= 1
    return cnt

def count_in_range(a: list[int], L: int, R: int) -> int:
    a = sorted(a)
    return count_at_most(a, R) - count_at_most(a, L - 1)`
    },
    references: [
      { topicId: 'arrays-strings', label: 'Arrays & Strings (DS)', reason: 'Contiguous O(1) indexing makes Two Pointers cache-optimal.' },
      { topicId: 'linked-lists', label: 'Linked Lists (DS)', reason: 'Fast & Slow pointers detect linked list cycles in O(1) space.' },
      { topicId: 'sorting-searching', label: 'Sorting & Searching (Algo)', reason: 'Sorting establishes the monotonicity required by converging pointers.' }
    ],
    problems: [
      {
        id: 'cf-1538c',
        title: 'Number of Pairs',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1538/C',
        rating: '1300',
        subtopic: 'Opposite-Ends Pair Counting',
        hint: 'Sort the array and compute countAtMost(R) - countAtMost(L - 1) in O(N).'
      },
      {
        id: 'cf-279b',
        title: 'Books',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/279/B',
        rating: '1400',
        subtopic: 'Same-Direction Two Pointers',
        hint: 'Expand right pointer while sum <= t; shrink left pointer when sum > t.'
      },
      {
        id: 'atc-abc353-c',
        title: 'Sigma Problem',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc353/tasks/abc353_c',
        rating: 'ABC-C',
        subtopic: 'Two Pointers Wrap-Around Count',
        hint: 'Every pair adds (A[i]+A[j]), minus 10^8 for each pair with A[i]+A[j] >= 10^8 — count those pairs with Two Pointers!'
      }
    ]
  },
  {
    id: 'pattern-sliding-window',
    section: 'patterns',
    category: 'Array & Sequence Patterns',
    title: 'Sliding Window Pattern',
    tagline: 'Fixed-size windows, variable-size shrinkable windows, "at most K" minus "at most K-1" trick for exact-K subarrays.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'Sliding Window maintains a contiguous subarray/substring `[l, r]` and updates its state incrementally in O(1) (or O(log N)) as `r` expands rightward and `l` shrinks rightward. Because both `l` and `r` only move forward, total work across all N elements is strictly **O(N)**!',
      'It requires **Monotonicity of Validity**: if window `[l, r]` is valid (e.g., sum <= K or distinct chars <= K), every sub-window inside it is also valid; if `[l, r]` becomes invalid, expanding `r` further can only keep it invalid (so we MUST shrink `l`).',
      'IMPORTANT: Standard Sliding Window BREAKS when negative numbers are present in sum constraints (because adding a negative number could shrink the sum back below K!). For negative numbers, switch to **Prefix Sum + Hash Map** or **Monotonic Deque on Prefix Sums**.'
    ],
    whenToUse: [
      'Contiguous subarray or substring problems with non-negative elements or frequency constraints.',
      'Fixed-length K subarray aggregates (max sum, distinct count, anagram matches).',
      'Longest/shortest subarray satisfying a monotonic condition (at most K distinct, sum >= S, at most K zero-flips).',
      'Counting subarrays with EXACTLY K distinct elements -> `atMost(K) - atMost(K - 1)`!'
    ],
    commonPitfalls: [
      'Using Sliding Window for "subarray sum <= K" when elements can be NEGATIVE -> FAILS! Monotonicity breaks with negatives.',
      'Updating answer BEFORE restoring validity (for "longest valid") or AFTER breaking validity (for "shortest valid").',
      'Forgetting to decrement/erase zero-count keys from the frequency map when tracking `distinct == freq.size()`.'
    ],
    subConcepts: [
      {
        title: 'Fixed-Size Window Template',
        summary: 'Add `A[r]`, remove `A[r - K]` once `r >= K`, record state when `r >= K - 1`.',
        details: [
          'Exactly N - K + 1 windows exist. Each element enters once and leaves once -> O(N).'
        ]
      },
      {
        title: 'Variable-Size Window (Longest vs Shortest)',
        summary: 'Two mirrored `while` loops for maximizing vs minimizing window length.',
        details: [
          'Longest valid window: expand `r`, `while (INVALID) { remove A[l]; l++; }`, then `ans = max(ans, r - l + 1)`.',
          'Shortest valid window: expand `r`, `while (VALID) { ans = min(ans, r - l + 1); remove A[l]; l++; }`.'
        ]
      },
      {
        title: 'Exact-K Counting Trick: exact(K) = atMost(K) - atMost(K - 1)',
        summary: 'Converts non-monotonic "exact K" counting into two trivial monotonic Sliding Windows.',
        details: [
          'Inside `atMost(K)`: once `[l, r]` is valid, EVERY subarray ending at `r` starting anywhere in `[l..r]` is valid -> add `(r - l + 1)` to total!'
        ],
        keyTakeaway: 'When you see "count subarrays with EXACTLY K ...", immediately think `atMost(K) - atMost(K - 1)`!'
      }
    ],
    complexities: [
      { operation: 'Fixed / Variable Window (Array/Hash)', average: 'O(N)', worst: 'O(N)', space: 'O(Alphabet / K)' },
      { operation: 'Window with Ordered Set / Multiset', average: 'O(N log K)', worst: 'O(N log K)', space: 'O(K)' }
    ],
    pseudocodeTitle: 'Variable Sliding Window — Longest Subarray & Count At Most K Distinct',
    pseudocode: `function countSubarraysAtMostKDistinct(A, K):
    if K < 0: return 0
    freq = empty map; distinct = 0; l = 0; total = 0
    for r = 0 to N - 1:
        if freq[A[r]] == 0: distinct += 1
        freq[A[r]] += 1
        while distinct > K:
            freq[A[l]] -= 1
            if freq[A[l]] == 0: distinct -= 1
            l += 1
        total += (r - l + 1)          // all valid subarrays ending at r
    return total`,
    example: {
      title: 'Longest Subarray with At Most 2 Distinct Elements in [1, 2, 1, 3, 2, 2]',
      problemStatement: 'Find the length of the longest contiguous subarray containing at most K = 2 distinct integers.',
      input: 'A = [1, 2, 1, 3, 2, 2], K = 2',
      output: '3 ([1, 2, 1] or [3, 2, 2])',
      steps: [
        'r=0 (1): [1], dist=1 -> best=1.',
        'r=1 (2): [1,2], dist=2 -> best=2.',
        'r=2 (1): [1,2,1], dist=2 -> best=3.',
        'r=3 (3): [1,2,1,3], dist=3 > 2 -> shrink l=0(1), l=1(2), l=2(1) -> [1,3]? After removing 1,2, freq[1]=1, freq[2]=0 -> dist=2 at l=2: [1,3] len=2.',
        'r=4 (2): [1,3,2], dist=3 -> shrink l=2(1) -> [3,2], dist=2, len=2.',
        'r=5 (2): [3,2,2], dist=2 -> len=3. Best = 3.'
      ],
      explanation: 'Each element is inserted once at `r` and removed at most once at `l`, yielding O(N) total operations.'
    },
    code: {
      title: 'Count Subarrays with Exactly K Distinct Elements (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long atMostKDistinct(const vector<int>& a, int k) {
    if (k < 0) return 0;
    unordered_map<int, int> freq;
    int l = 0, distinct = 0;
    long long ans = 0;
    for (int r = 0; r < (int)a.size(); ++r) {
        if (++freq[a[r]] == 1) distinct++;
        while (distinct > k) {
            if (--freq[a[l]] == 0) distinct--;
            l++;
        }
        ans += (r - l + 1);
    }
    return ans;
}

long long exactlyKDistinct(const vector<int>& a, int k) {
    return atMostKDistinct(a, k) - atMostKDistinct(a, k - 1);
}`,
      python: `from collections import defaultdict

def at_most_k_distinct(a: list[int], k: int) -> int:
    if k < 0:
        return 0
    freq: dict[int, int] = defaultdict(int)
    l = 0
    distinct = 0
    ans = 0
    for r, x in enumerate(a):
        if freq[x] == 0:
            distinct += 1
        freq[x] += 1
        while distinct > k:
            freq[a[l]] -= 1
            if freq[a[l]] == 0:
                distinct -= 1
            l += 1
        ans += r - l + 1
    return ans

def exactly_k_distinct(a: list[int], k: int) -> int:
    return at_most_k_distinct(a, k) - at_most_k_distinct(a, k - 1)`
    },
    references: [
      { topicId: 'arrays-strings', label: 'Arrays & Strings (DS)', reason: 'Sliding window operates on contiguous array/string slices.' },
      { topicId: 'hashing-hash-tables', label: 'Hashing & Hash Tables (DS)', reason: 'Frequency maps maintain window element counts in O(1).' }
    ],
    problems: [
      {
        id: 'cf-616d',
        title: 'Longest k-Good Segment',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/616/D',
        rating: '1600',
        subtopic: 'Variable Sliding Window (At Most K Distinct)',
        hint: 'Use a frequency array (values <= 10^6) and expand r / shrink l to track the longest window with <= K distinct values.'
      },
      {
        id: 'atc-abc229-d',
        title: 'Longest X',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc229/tasks/abc229_d',
        rating: 'ABC-D',
        subtopic: 'Sliding Window with At Most K Flips',
        hint: 'Find the longest contiguous substring containing at most K dots (\'.\').'
      },
      {
        id: 'cc-shivigod',
        title: 'Maximum Average Subarray (Practice)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/SHIVIGOD',
        rating: '1500',
        subtopic: 'Fixed-Size Sliding Window',
        hint: 'Try each window length L in [A..B] using O(N) sliding window sum.'
      }
    ]
  },
  {
    id: 'pattern-prefix-diff',
    section: 'patterns',
    category: 'Array & Sequence Patterns',
    title: 'Prefix Sums, 2D Prefix & Difference Arrays',
    tagline: 'O(1) static range sum/XOR, 2D rectangle sums, O(1) offline range updates via Difference Arrays, and Coordinate Compression.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      '**Prefix Sums** precompute `P[i + 1] = P[i] + A[i]` in O(N) so ANY static range sum `sum(L..R)` is answered in **O(1)** via `P[R + 1] - P[L]`. The exact same trick works for **Prefix XOR** (`X[R + 1] ^ X[L]`) and **2D Rectangle Sums** via Inclusion-Exclusion!',
      '**Difference Arrays** are the exact mathematical inverse (discrete derivative) of Prefix Sums: to add `+v` to EVERY element in `[L, R]`, simply execute `D[L] += v; D[R + 1] -= v;` in **O(1)**! After all Q updates, one O(N) prefix sum reconstructs the final array!',
      '**Coordinate Compression** maps huge sparse coordinates (up to `10^9` or `10^18`) into dense indices `0..K-1` (`sort + unique + lower_bound`) so Prefix Sums, Difference Arrays, and Fenwick Trees can run on them.'
    ],
    whenToUse: [
      'Static array with Q <= 10^6 range sum / range XOR / character count queries -> Prefix Sums.',
      'Q <= 10^6 offline range-add updates `[L, R] += v` followed by reading the final array -> Difference Array.',
      '2D Grid submatrix sum queries or 2D range-add updates -> 2D Prefix Sum / 2D Difference Array.'
    ],
    commonPitfalls: [
      'Forgetting 1-based padding (`P[0] = 0` of size `N + 1`) — padding eliminates `if (L == 0)` boundary checks completely!',
      'Using `int` instead of `long long` for prefix sums (overflows whenever `N * max(A) > 2*10^9`).',
      'Difference Array out-of-bounds on `D[R + 1] -= v` — always allocate size `N + 2`!'
    ],
    subConcepts: [
      {
        title: '2D Prefix Sums (Inclusion-Exclusion)',
        summary: 'O(N*M) build, O(1) arbitrary sub-rectangle sum query.',
        details: [
          'Build (1-indexed): `P[r][c] = A[r][c] + P[r-1][c] + P[r][c-1] - P[r-1][c-1]`.',
          'Query `(r1, c1)` to `(r2, c2)`: `P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]`.'
        ]
      },
      {
        title: '2D Difference Array',
        summary: 'O(1) rectangle add `+(r1, c1, r2, c2, v)` before a single 2D prefix sum pass.',
        details: [
          '`D[r1][c1] += v; D[r1][c2+1] -= v; D[r2+1][c1] -= v; D[r2+1][c2+1] += v;`.',
          'Then take 2D prefix sum of `D` to materialize every cell!'
        ]
      },
      {
        title: 'Prefix Min/Max & Prefix-Suffix Split',
        summary: 'When you need aggregate of everything EXCEPT index `i` (e.g., Product Except Self, GCD Except One).',
        details: [
          'Build `pref[i]` from left and `suff[i]` from right. Answer excluding `i` is `op(pref[i-1], suff[i+1])` — works even when division/inverse does not exist (like 0s or GCD)!'
        ]
      }
    ],
    complexities: [
      { operation: '1D Prefix Build / Range Query', average: 'O(N) / O(1)', worst: 'O(N) / O(1)', space: 'O(N)' },
      { operation: '1D Difference Range Add / Materialize', average: 'O(1) / O(N)', worst: 'O(1) / O(N)', space: 'O(N)' },
      { operation: '2D Prefix Build / Submatrix Query', average: 'O(NM) / O(1)', worst: 'O(NM) / O(1)', space: 'O(NM)' }
    ],
    pseudocodeTitle: '1D Difference Array & 2D Prefix Sum',
    pseudocode: `// Difference Array (0-indexed [l, r] += v)
D[0..N] = 0
for each update (l, r, v):
    D[l] += v
    D[r + 1] -= v
for i = 0 to N - 1:
    if i > 0: D[i] += D[i - 1]
    A[i] += D[i]`,
    example: {
      title: 'Applying 3 Range Adds with a Difference Array',
      problemStatement: 'Start with A = [0, 0, 0, 0, 0]. Apply [1, 3] += 2, [0, 2] += 5, [2, 4] += 1.',
      input: 'N = 5; updates: (1,3,+2), (0,2,+5), (2,4,+1)',
      output: '[5, 7, 8, 3, 1]',
      steps: [
        'Init D = [0, 0, 0, 0, 0, 0] (size N+1).',
        '(1,3,+2): D[1]+=2, D[4]-=2 -> [0, 2, 0, 0, -2, 0].',
        '(0,2,+5): D[0]+=5, D[3]-=5 -> [5, 2, 0, -5, -2, 0].',
        '(2,4,+1): D[2]+=1, D[5]-=1 -> [5, 2, 1, -5, -2, -1].',
        'Prefix sum of D[0..4]: [5, 7, 8, 3, 1].'
      ],
      explanation: 'Even with 10^6 updates, total work is O(Q + N) instead of O(Q * N).'
    },
    code: {
      title: '2D Prefix Sum & 1D Difference Array (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// 2D Prefix Sum (1-indexed queries)
struct Prefix2D {
    vector<vector<long long>> p;
    Prefix2D(const vector<vector<int>>& g) {
        int r = g.size(), c = g[0].size();
        p.assign(r + 1, vector<long long>(c + 1, 0));
        for (int i = 1; i <= r; ++i)
            for (int j = 1; j <= c; ++j)
                p[i][j] = g[i - 1][j - 1] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1];
    }
    long long query(int r1, int c1, int r2, int c2) const { // 1-indexed inclusive
        return p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1];
    }
};`,
      python: `class Prefix2D:
    """O(R*C) build, O(1) 1-indexed inclusive submatrix sum query."""
    def __init__(self, grid: list[list[int]]):
        r, c = len(grid), len(grid[0])
        self.p = [[0] * (c + 1) for _ in range(r + 1)]
        for i in range(1, r + 1):
            row_p = self.p[i]
            prev_p = self.p[i - 1]
            row_g = grid[i - 1]
            for j in range(1, c + 1):
                row_p[j] = row_g[j - 1] + prev_p[j] + row_p[j - 1] - prev_p[j - 1]

    def query(self, r1: int, c1: int, r2: int, c2: int) -> int:
        return (self.p[r2][c2] - self.p[r1 - 1][c2]
                - self.p[r2][c1 - 1] + self.p[r1 - 1][c1 - 1])`
    },
    references: [
      { topicId: 'arrays-strings', label: 'Arrays & Strings (DS)', reason: 'Prefix sums and difference arrays operate directly on 1D/2D arrays.' },
      { topicId: 'fenwick-tree', label: 'Fenwick Tree (DS)', reason: 'Upgrade from static Prefix Sum to dynamic Fenwick Tree when updates and queries are interleaved!' }
    ],
    problems: [
      {
        id: 'cf-816b',
        title: 'Karen and Coffee',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/816/B',
        rating: '1400',
        subtopic: 'Difference Array + Prefix Sum Combo',
        hint: 'Use a Difference Array to count recipes covering each temperature, mark >= k as 1, then build a Prefix Sum to answer [a, b] queries in O(1)!'
      },
      {
        id: 'cf-295a',
        title: 'Greg and Array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/295/A',
        rating: '1400',
        subtopic: 'Two-Level Difference Array',
        hint: 'First Difference Array counts how many times each operation runs; second Difference Array applies those weighted updates to the array.'
      },
      {
        id: 'atc-abc125-c',
        title: 'GCD on Blackboard',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc125/tasks/abc125_c',
        rating: 'ABC-C',
        subtopic: 'Prefix + Suffix GCD Split',
        hint: 'Precompute prefix GCD and suffix GCD; replacing element i gives gcd(pref[i-1], suff[i+1]).'
      }
    ]
  },
  {
    id: 'pattern-cyclic-sort-inplace',
    section: 'patterns',
    category: 'Array & Sequence Patterns',
    title: 'Cyclic Sort & In-Place Array Patterns',
    tagline: 'Permutation cycle decomposition, Cyclic Sort O(N)/O(1), Dutch National Flag (3-way), Boyer-Moore Majority Vote, and Kadane\'s Algorithm.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'When an interview or CP problem demands **O(N) time and O(1) extra space** on an array, four classic in-place patterns cover 95% of questions:',
      '1. **Cyclic Sort & Permutation Cycles**: When elements lie in `[1..N]` (or `[0..N-1]`), each value `v` belongs at index `v - 1`. Swapping elements to their home index decomposes ANY permutation into disjoint cycles in O(N) total swaps — solving Missing Number, First Missing Positive, Duplicate Detection, and Minimum Swaps to Sort!',
      '2. **Dutch National Flag (3-Way Partitioning)**: Partition array into `< pivot`, `== pivot`, `> pivot` in one O(N) pass with 3 pointers (`low, mid, high`). 3. **Boyer-Moore Majority Vote**: Find element occurring > N/2 (or > N/k) times in O(N) time, O(1) space. 4. **Kadane\'s Algorithm**: Maximum contiguous subarray sum in O(N), O(1) space.'
    ],
    whenToUse: [
      'Array contains numbers in `[1..N]` or is a permutation -> Cyclic Sort / Cycle Decomposition.',
      'Sorting 3 distinct values or 3-way QuickSort partitioning -> Dutch National Flag.',
      'Finding majority element (> N/2 or > N/3) in O(1) space -> Boyer-Moore Voting.',
      'Maximum subarray sum (including circular subarray via `max(maxKadane, totalSum - minKadane)`) -> Kadane\'s Algorithm.'
    ],
    commonPitfalls: [
      'In Dutch National Flag: when swapping `a[mid]` with `a[high]`, do NOT increment `mid` (the newly swapped element from `high` has not been inspected yet!).',
      'In Boyer-Moore Voting: if a majority element is NOT guaranteed to exist, you MUST do a second O(N) pass to verify the candidate\'s actual count > N/2!',
      'In Circular Kadane: if ALL elements are negative, `totalSum - minKadane == 0` (empty subarray) — return `maxKadane` instead!'
    ],
    subConcepts: [
      {
        title: 'Permutation Cycle Decomposition',
        summary: 'Minimum swaps to sort a permutation of length N equals `N - (number of cycles)`.',
        details: [
          'Every cycle of length `L` takes exactly `L - 1` swaps to place all `L` elements into their sorted positions.',
          'Summing `(L_i - 1)` over `C` disjoint cycles gives `N - C`.'
        ]
      },
      {
        title: 'Kadane\'s Algorithm & Circular Extension',
        summary: 'cur = max(x, cur + x); best = max(best, cur).',
        details: [
          'If running prefix sum `cur` becomes negative, starting fresh at `x` is strictly better.',
          'Works even when all numbers are negative if initialized to `best = a[0], cur = a[0]` (NOT 0!).'
        ]
      }
    ],
    complexities: [
      { operation: 'Cyclic Sort / Cycle Decomposition', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Dutch National Flag (3-Way)', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Boyer-Moore Majority Vote', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Kadane\'s Algorithm', average: 'O(N)', worst: 'O(N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'First Missing Positive (Cyclic Sort) & Kadane\'s Algorithm',
    pseudocode: `// First Missing Positive in O(N) time, O(1) space
for i = 0 to N - 1:
    while 1 <= A[i] <= N and A[A[i] - 1] != A[i]:
        swap(A[i], A[A[i] - 1])
for i = 0 to N - 1:
    if A[i] != i + 1: return i + 1
return N + 1

// Kadane's Maximum Subarray Sum
cur = best = A[0]
for i = 1 to N - 1:
    cur = max(A[i], cur + A[i])
    best = max(best, cur)
return best`,
    example: {
      title: 'Minimum Swaps to Sort Permutation [4, 3, 2, 1]',
      problemStatement: 'Find minimum swaps to sort [4, 3, 2, 1] using cycle decomposition.',
      input: '[4, 3, 2, 1]',
      output: '2 swaps',
      steps: [
        '1-indexed mapping: 1->4->1 (cycle of length 2: 1 swap).',
        '2->3->2 (cycle of length 2: 1 swap).',
        'Total cycles C = 2, N = 4 -> min swaps = N - C = 4 - 2 = 2.'
      ],
      explanation: 'Swapping (4, 1) and (3, 2) immediately sorts the array in 2 swaps.'
    },
    code: {
      title: 'Kadane\'s + Boyer-Moore Majority + Cyclic Sort (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long kadane(const vector<long long>& a) {
    long long cur = a[0], best = a[0];
    for (int i = 1; i < (int)a.size(); ++i) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int boyerMooreMajority(const vector<int>& a) {
    int cand = 0, votes = 0;
    for (int x : a) {
        if (votes == 0) cand = x;
        votes += (x == cand ? 1 : -1);
    }
    int cnt = count(a.begin(), a.end(), cand);
    return cnt > (int)a.size() / 2 ? cand : -1;
}`,
      python: `def kadane(a: list[int]) -> int:
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

def boyer_moore_majority(a: list[int]) -> int | None:
    cand, votes = 0, 0
    for x in a:
        if votes == 0:
            cand = x
        votes += 1 if x == cand else -1
    return cand if a.count(cand) > len(a) // 2 else None`
    },
    references: [
      { topicId: 'arrays-strings', label: 'Arrays & Strings (DS)', reason: 'In-place algorithms mutate arrays directly with O(1) auxiliary space.' }
    ],
    problems: [
      {
        id: 'cf-1899c',
        title: 'Yarik and Array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1899/C',
        rating: '1100',
        subtopic: 'Modified Kadane\'s Algorithm',
        hint: 'Run Kadane\'s algorithm, resetting `cur = a[i]` whenever adjacent elements have the same parity!'
      },
      {
        id: 'cf-1249b2',
        title: 'Books Exchange (hard version)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1249/B2',
        rating: '1300',
        subtopic: 'Permutation Cycle Decomposition',
        hint: 'Every element returns to itself after `cycle_length` days; decompose the permutation into cycles in O(N).'
      },
      {
        id: 'atc-abc250-d',
        title: 'Permutation Cycle Practice (ABC350 C - Sort)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc350/tasks/abc350_c',
        rating: 'ABC-C',
        subtopic: 'Cyclic Sort in <= N-1 Swaps',
        hint: 'Track `pos[val]` and swap each `i` directly with `pos[i]` in O(N).'
      }
    ]
  }
];
