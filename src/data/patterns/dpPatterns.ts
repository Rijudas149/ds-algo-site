import { Topic } from '../../types/content';

export const dpPatterns: Topic[] = [
  {
    id: 'pattern-dp-knapsack-subsequence',
    section: 'patterns',
    category: 'Dynamic Programming Patterns',
    title: 'Knapsack, Subset Sum & Subsequence DP',
    tagline: '0/1, Unbounded, Bounded (Binary Splitting), Value-Axis Swap Knapsack, LCS, Edit Distance, and O(N log N) LIS.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Knapsack and Subsequence DP are the most frequently tested DP patterns in both FAANG interviews and Codeforces/AtCoder contests.',
      '**Knapsack Variations**: (1) **0/1 Knapsack**: each item used at most once -> iterate `w` **BACKWARDS** (`W` down to `wt[i]`); (2) **Unbounded Knapsack** (Coin Change): unlimited copies -> iterate `w` **FORWARDS** (`wt[i]` up to `W`); (3) **Bounded Knapsack** (up to `c_i` copies): split `c_i` into powers of 2 (`1, 2, 4, ..., rem`) so `c_i` copies become `O(log c_i)` 0/1 items!; (4) **Value-Axis Swap**: when `W <= 10^9` is huge but `sum(val) <= 10^5` is small, define `dp[v]` = MINIMUM weight needed to achieve value `v`!',
      '**Subsequence DP**: Two-string alignment (`dp[i][j]` on prefixes `s[0..i-1], t[0..j-1]`) solves LCS, Edit Distance, Shortest Common Supersequence, and Wildcard/Regex Matching in O(NM).'
    ],
    whenToUse: [
      'Choosing a subset of items under a capacity/budget/sum constraint -> Knapsack / Subset Sum.',
      'Counting ways to form sum `S`: **Combinations** (order doesn\'t matter: outer loop = coins, inner loop = sum) vs **Permutations** (order matters: outer loop = sum, inner loop = coins)!',
      'Comparing or transforming two sequences -> 2D prefix DP `dp[i][j]`.'
    ],
    commonPitfalls: [
      'Mixing up Combinations vs Permutations in Coin Change II: outer loop over COINS gives combinations (`1+2` == `2+1`); outer loop over SUM gives permutations (`1+2` != `2+1`)!',
      'Not noticing huge `W = 10^9` with small `sum(val) = 10^5` (AtCoder EDPC E — Knapsack 2) -> swap state and value!',
      'Using O(N * W) boolean Subset Sum when `W = 10^6` and `N = 1000` -> use C++ `std::bitset<1000005> bs; bs |= (bs << x);` for a 64x speedup!'
    ],
    subConcepts: [
      {
        title: 'Combinations vs Permutations Loop Order',
        summary: 'Swapping two `for` loops completely changes what you are counting!',
        details: [
          'Combinations (Unordered, e.g., {1,2} counted once): `for coin in coins: for s in coin..S: dp[s] += dp[s - coin]`.',
          'Permutations (Ordered, e.g., 1+2 and 2+1 both counted): `for s in 1..S: for coin in coins: dp[s] += dp[s - coin]`.'
        ]
      },
      {
        title: 'Bounded Knapsack via Binary Splitting',
        summary: 'Reduces `c_i` copies to `O(log c_i)` 0/1 items.',
        details: [
          'Break `c` into `1, 2, 4, ..., 2^k, rem`. Every integer in `[0..c]` can be formed as a subset sum of these bundles!'
        ]
      },
      {
        title: 'Subset Sum Bitset Trick (O(N * W / 64))',
        summary: '3 lines of C++ solve N = 1000, W = 10^6 Subset Sum in 5ms.',
        details: [
          '`bitset<MAXW> dp; dp[0] = 1; for (int x : a) dp |= (dp << x);`'
        ]
      }
    ],
    complexities: [
      { operation: '0/1 or Unbounded Knapsack', average: 'O(N * W)', worst: 'O(N * W)', space: 'O(W)' },
      { operation: 'Value-Axis Swapped Knapsack', average: 'O(N * sum(V))', worst: 'O(N * sum(V))', space: 'O(sum(V))' },
      { operation: 'Bitset Subset Sum', average: 'O(N * W / 64)', worst: 'O(N * W / 64)', space: 'O(W / 8) bytes' },
      { operation: 'LCS / Edit Distance', average: 'O(N * M)', worst: 'O(N * M)', space: 'O(min(N, M))' }
    ],
    pseudocodeTitle: 'Value-Axis Swapped Knapsack (W <= 10^9, sum(V) <= 10^5)',
    pseudocode: `maxV = sum(val)
dp[0..maxV] = INF
dp[0] = 0
for i = 0 to N - 1:
    for v = maxV down to val[i]:
        dp[v] = min(dp[v], dp[v - val[i]] + wt[i])
return largest v such that dp[v] <= W`,
    example: {
      title: 'Edit Distance between "horse" and "ros"',
      problemStatement: 'Minimum insertions, deletions, or replacements to convert "horse" to "ros".',
      input: 's = "horse", t = "ros"',
      output: '3 (horse -> rorse -> rose -> ros)',
      steps: [
        'Base: dp[i][0] = i, dp[0][j] = j.',
        'If s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1] (0 cost).',
        'Else: dp[i][j] = 1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace)).',
        'Final dp[5][3] = 3.'
      ],
      explanation: 'Every cell compares the 3 single-character edit operations on prefixes.'
    },
    code: {
      title: 'Edit Distance & Coin Change Combinations (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

int editDistance(const string& s, const string& t) {
    int n = s.size(), m = t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; ++i) dp[i][0] = i;
    for (int j = 0; j <= m; ++j) dp[0][j] = j;
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j)
            dp[i][j] = (s[i - 1] == t[j - 1])
                ? dp[i - 1][j - 1]
                : 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
    return dp[n][m];
}

// Coin Change Combinations mod 1e9+7
long long coinCombinations(int S, const vector<int>& coins) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(S + 1, 0);
    dp[0] = 1;
    for (int c : coins)
        for (int s = c; s <= S; ++s)
            dp[s] = (dp[s] + dp[s - c]) % MOD;
    return dp[S];
}`,
      python: `def edit_distance(s: str, t: str) -> int:
    n, m = len(s), len(t)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): dp[i][0] = i
    for j in range(m + 1): dp[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[n][m]

def coin_combinations(S: int, coins: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (S + 1)
    dp[0] = 1
    for c in coins:
        for s in range(c, S + 1):
            dp[s] = (dp[s] + dp[s - c]) % mod
    return dp[S]`
    },
    references: [
      { topicId: 'dynamic-programming', label: 'Dynamic Programming (Algo)', reason: 'Core DP methodology, base cases, and space optimization.' },
      { topicId: 'bit-manipulation', label: 'Bit Manipulation (DS/Algo)', reason: 'C++ std::bitset accelerates Subset Sum by 64x.' }
    ],
    problems: [
      {
        id: 'atc-dp-e',
        title: 'Knapsack 2 (AtCoder EDPC E)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_e',
        rating: 'EDPC-E',
        subtopic: 'Value-Axis Swapped Knapsack',
        hint: 'W <= 10^9 is too large, but sum(v_i) <= 10^5 -> let dp[v] be minimum weight to reach value v!'
      },
      {
        id: 'atc-dp-f',
        title: 'LCS (AtCoder EDPC F)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_f',
        rating: 'EDPC-F',
        subtopic: 'LCS + Backtracking Reconstruction',
        hint: 'Build dp[i][j] then walk backwards from (n, m) to reconstruct the actual LCS string.'
      },
      {
        id: 'cf-19b',
        title: 'Checkout Assistant',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/19/B',
        rating: '1900',
        subtopic: '0/1 Knapsack with Clamped Capacity',
        hint: 'Buying item i covers `t_i + 1` items total; run 0/1 min-cost knapsack to cover at least N items!'
      }
    ]
  },
  {
    id: 'pattern-dp-grid-interval',
    section: 'patterns',
    category: 'Dynamic Programming Patterns',
    title: 'Grid Paths & Interval (Range) DP',
    tagline: '2D Grid path counting/optimization, multi-agent grid DP, and O(N^3) Interval DP (`dp[l][r]` iterating by length).',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      '**Grid DP** solves path optimization/counting on an `R x C` grid where movement is acyclic (typically Right & Down). For two simultaneous agents walking from `(0,0)` to `(R-1, C-1)`, synchronize them by step count `k = r1 + c1 = r2 + c2` so state compresses from 4D `(r1, c1, r2, c2)` down to **3D `(k, r1, r2)`**!',
      '**Interval (Range) DP** solves problems on a contiguous subarray `A[l..r]` where operations **merge adjacent segments**, **split a range at pivot `k`**, or **remove the last remaining element in `[l, r]`** (Matrix Chain Multiplication, Burst Balloons, Palindrome Insertion, Slime Merging).',
      'The golden rule of bottom-up Interval DP: **iterate by interval LENGTH `len = 2..N` in the OUTER loop**, and `l = 0..N-len` (`r = l + len - 1`) inside — so every smaller sub-interval `[l, k]` and `[k+1, r]` is ALREADY computed!'
    ],
    whenToUse: [
      'Grid paths with obstacles, costs, or two simultaneous traversals -> Grid DP.',
      'Constraints `N <= 500`, combining adjacent items (slimes, stones), multiplying matrices, triangulating polygons, or deleting palindromes -> Interval DP (`O(N^3)`).'
    ],
    commonPitfalls: [
      'Writing `for l = 0..N-1: for r = l..N-1:` in bottom-up Interval DP -> WRONG! When computing `dp[l][r]`, `dp[l+1][r]` has NOT been computed yet! Always loop by `len = 2..N` (or `l` backwards from `N-1` down to `0`)!',
      'In Burst Balloons / Removal Interval DP: thinking about the FIRST element removed creates non-independent subproblems; instead, think about the **LAST** element `k` removed in `[l, r]` — then `[l, k-1]` and `[k+1, r]` are 100% independent!'
    ],
    subConcepts: [
      {
        title: 'Interval DP — "Last Action" Trick',
        summary: 'Deciding the LAST split/merge decouples left and right intervals completely.',
        details: [
          'Merge Slimes / Stones: `dp[l][r] = min_{l <= k < r} (dp[l][k] + dp[k+1][r]) + sum(l..r)`.',
          'Burst Balloons: Pad with 1s at both ends; `dp[l][r] = max_{l < k < r} (dp[l][k] + dp[k][r] + a[l]*a[k]*a[r])` where `k` is the LAST balloon burst in `(l, r)`!'
        ]
      }
    ],
    complexities: [
      { operation: '2D Grid DP', average: 'O(R * C)', worst: 'O(R * C)', space: 'O(C) rolling' },
      { operation: 'Interval / Range DP', average: 'O(N^3)', worst: 'O(N^3)', space: 'O(N^2)' }
    ],
    pseudocodeTitle: 'Bottom-Up Interval DP Template (Merge Adjacent Slimes)',
    pseudocode: `// Base case: single elements cost 0
for i = 0 to N - 1: dp[i][i] = 0

// MUST iterate by length ascending!
for len = 2 to N:
    for l = 0 to N - len:
        r = l + len - 1
        dp[l][r] = INF
        rangeSum = pref[r + 1] - pref[l]
        for k = l to r - 1:
            dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + rangeSum)
return dp[0][N - 1]`,
    example: {
      title: 'Merging Slimes [10, 20, 30] with Minimum Total Cost',
      problemStatement: 'Merging two adjacent slimes of sizes x, y costs x + y and leaves one slime of size x + y. Minimize total cost.',
      input: '[10, 20, 30]',
      output: '90 (merge 10+20=30 [cost 30], then 30+30=60 [cost 60] -> 90)',
      steps: [
        'len=1: dp[0][0]=dp[1][1]=dp[2][2]=0.',
        'len=2: dp[0][1]=30, dp[1][2]=50.',
        'len=3: dp[0][2] = min(dp[0][0]+dp[1][2], dp[0][1]+dp[2][2]) + 60 = min(50, 30) + 60 = 90.'
      ],
      explanation: 'Notice merging (20+30) first gives 50+60=110, whereas (10+20) first gives 30+60=90.'
    },
    code: {
      title: 'Interval DP — Minimum Cost to Merge Adjacent Slimes (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long minMergeSlimes(const vector<long long>& a) {
    int n = a.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];

    const long long INF = 4e18;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 2; len <= n; ++len) {
        for (int l = 0; l + len - 1 < n; ++l) {
            int r = l + len - 1;
            dp[l][r] = INF;
            long long segSum = pref[r + 1] - pref[l];
            for (int k = l; k < r; ++k)
                dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + segSum);
        }
    }
    return dp[0][n - 1];
}`,
      python: `def min_merge_slimes(a: list[int]) -> int:
    n = len(a)
    pref = [0] * (n + 1)
    for i, x in enumerate(a):
        pref[i + 1] = pref[i] + x

    INF = 10**18
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for l in range(n - length + 1):
            r = l + length - 1
            seg_sum = pref[r + 1] - pref[l]
            best = INF
            for k in range(l, r):
                cand = dp[l][k] + dp[k + 1][r] + seg_sum
                if cand < best:
                    best = cand
            dp[l][r] = best
    return dp[0][n - 1]`
    },
    references: [
      { topicId: 'dynamic-programming', label: 'Dynamic Programming (Algo)', reason: 'Explains DP state design and transition tables.' },
      { topicId: 'pattern-prefix-diff', label: 'Prefix Sums Pattern', reason: 'Provides O(1) `sum(l..r)` inside Interval DP transitions.' }
    ],
    problems: [
      {
        id: 'atc-dp-n',
        title: 'Slimes (AtCoder EDPC N)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_n',
        rating: 'EDPC-N',
        subtopic: 'Classic O(N^3) Interval DP',
        hint: 'Direct implementation of `dp[l][r] = min(dp[l][k] + dp[k+1][r]) + sum(l..r)`.'
      },
      {
        id: 'cf-607b',
        title: 'Zuma',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/607/B',
        rating: '1900',
        subtopic: 'Palindrome Deletion Interval DP',
        hint: 'If `a[l] == a[r]`, `dp[l][r]` can inherit `dp[l+1][r-1]` for FREE (deleted together with the inner palindrome)!'
      },
      {
        id: 'atc-dp-h',
        title: 'Grid 1 (AtCoder EDPC H)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_h',
        rating: 'EDPC-H',
        subtopic: '2D Grid Path Counting with Obstacles',
        hint: '`dp[r][c] = (dp[r-1][c] + dp[r][c-1]) % MOD` for open cells, 0 for walls.'
      }
    ]
  },
  {
    id: 'pattern-dp-bitmask-digit',
    section: 'patterns',
    category: 'Dynamic Programming Patterns',
    title: 'Bitmask DP & Digit DP',
    tagline: 'Subset-state DP for N <= 20 (TSP, Assignment, Hamiltonian Paths) and Digit-Automaton DP for counting in [L, R] up to 10^18.',
    difficulty: 'Advanced',
    interviewFrequency: 'CP-Focused',
    overview: [
      '**Bitmask DP** encodes a visited subset of `N <= 20` items as an integer `mask` in `[0 .. 2^N - 1]`. Classic states: `dp[mask]` (minimum cost / number of ways to match/cover `mask`) or `dp[mask][last]` (TSP / Hamiltonian path ending at `last`). Because `mask` always strictly increases when adding a new bit, iterating `mask = 0 .. (1 << N) - 1` is automatically a valid topological order!',
      '**Digit DP** counts integers in `[L, R]` (where `R <= 10^18` or even `10^10000`!) satisfying a digit property (e.g., digit sum divisible by D, no two adjacent equal digits, contains digit 7). Compute `solve(R) - solve(L - 1)` by building the number digit-by-digit from MSB to LSB with state `(pos, tight, started, extraState)`.',
      'In Digit DP, `tight` (boolean) tracks whether the prefix so far equals `R`\'s prefix (if `tight == true`, next digit is capped at `R[pos]`, otherwise `0..9`), and `started` (boolean) handles leading zeros cleanly!'
    ],
    whenToUse: [
      'Constraint `N <= 20` asking for optimal assignment, TSP, Hamiltonian path, or partitioning -> Bitmask DP.',
      'Constraint `L, R <= 10^18` (or 1000-digit string) asking "how many numbers in [L, R] satisfy property P?" -> Digit DP.'
    ],
    commonPitfalls: [
      'In Digit DP: caching memo states when `tight == true` across DIFFERENT upper bounds (R vs L-1) — clear memo between `solve(R)` and `solve(L - 1)` (or only memoize when `tight == false`)!',
      'In Digit DP with `L` as a 10000-digit string: subtracting 1 from `L` is annoying; instead compute `solve(R) - solve(L) + isValid(L)`!',
      'In Bitmask DP: `dp[1 << N][N]` uses `2^20 * 20 * 8 = 160 MB` — watch memory limits and use `int` when possible.'
    ],
    subConcepts: [
      {
        title: 'Bitmask DP Symmetry Optimization (Matching)',
        summary: 'Drops `O(N^2 * 2^N)` down to `O(N * 2^N)` by fixing the element assigned to `popcount(mask)`.',
        details: [
          'Example (AtCoder EDPC O — Matching): To match N men to N women, `manIdx = __builtin_popcount(mask)` is FIXED by `mask`! So state is just `dp[mask]` (no second dimension!), transitioning over unused woman `j` in `O(N * 2^N)`!'
        ]
      },
      {
        title: 'Digit DP Automaton (`pos, tight, started, state`)',
        summary: 'Top-down memoization makes Digit DP clean and almost bug-proof.',
        details: [
          'Base case: `if (pos == digits.size()) return valid(state);`.',
          'Upper limit: `limit = tight ? digits[pos] : 9`. Loop `d = 0..limit`: `nextTight = tight && (d == limit)`.',
          'Handle leading zeros with `nextStarted = started || (d != 0)`.'
        ]
      }
    ],
    complexities: [
      { operation: 'Bitmask DP (`dp[mask]`)', average: 'O(N * 2^N)', worst: 'O(N * 2^N)', space: 'O(2^N)' },
      { operation: 'TSP Bitmask DP (`dp[mask][last]`)', average: 'O(N^2 * 2^N)', worst: 'O(N^2 * 2^N)', space: 'O(N * 2^N)' },
      { operation: 'Digit DP (`D` digits, `S` states)', average: 'O(D * S * 10)', worst: 'O(D * S * 10)', space: 'O(D * S)' }
    ],
    pseudocodeTitle: 'Digit DP Template (Count Numbers <= S with Digit Sum % D == 0)',
    pseudocode: `function dfs(pos, rem, tight):
    if pos == len(S):
        return (rem == 0) ? 1 : 0
    if not tight and memo[pos][rem] != -1:
        return memo[pos][rem]
    limit = tight ? (S[pos] - '0') : 9
    ways = 0
    for d = 0 to limit:
        ways = (ways + dfs(pos + 1, (rem + d) % D, tight and (d == limit))) % MOD
    if not tight: memo[pos][rem] = ways
    return ways`,
    example: {
      title: 'Bipartite Matching Ways via Bitmask DP (N = 3)',
      problemStatement: 'Count perfect matchings between 3 men and 3 women given compatibility matrix.',
      input: 'compat = [[1,1,0], [0,1,1], [1,0,1]]',
      output: '2 matchings: (0->0,1->1,2->2) and (0->1,1->2,2->0)',
      steps: [
        'dp[000] = 1.',
        'mask=000 (man 0): can take woman 0 -> dp[001]+=1, woman 1 -> dp[010]+=1.',
        'mask=001 (man 1): can take woman 1 -> dp[011]+=1, woman 2 -> dp[101]+=1.',
        'mask=010 (man 1): can take woman 2 -> dp[110]+=1.',
        'man 2: dp[011]->woman 2 => dp[111]+=1; dp[110]->woman 0 => dp[111]+=1. Total dp[111] = 2!'
      ],
      explanation: 'Using `man = popcount(mask)` avoids redundant permutations of men, reducing complexity by a factor of N.'
    },
    code: {
      title: 'Bitmask DP (TSP) & Digit DP (Digit Sum % D == 0) in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Bitmask TSP: min cost visiting all N cities starting at 0 in O(N^2 * 2^N)
long long tsp(const vector<vector<long long>>& cost) {
    int n = cost.size(), full = (1 << n) - 1;
    const long long INF = 4e18;
    vector<vector<long long>> dp(1 << n, vector<long long>(n, INF));
    dp[1][0] = 0;
    for (int mask = 1; mask <= full; ++mask) {
        for (int u = 0; u < n; ++u) {
            if (dp[mask][u] == INF) continue;
            for (int v = 0; v < n; ++v) {
                if (!(mask & (1 << v)))
                    dp[mask | (1 << v)][v] = min(dp[mask | (1 << v)][v], dp[mask][u] + cost[u][v]);
            }
        }
    }
    return *min_element(dp[full].begin(), dp[full].end());
}`,
      python: `from functools import lru_cache

def count_digit_sum_divisible(S: str, D: int, mod: int = 10**9 + 7) -> int:
    """Counts integers in [1, S] whose digit sum is divisible by D."""
    digits = [int(c) for c in S]
    n = len(digits)

    @lru_cache(maxsize=None)
    def dfs(pos: int, rem: int, tight: bool) -> int:
        if pos == n:
            return 1 if rem == 0 else 0
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            total += dfs(pos + 1, (rem + d) % D, tight and d == limit)
        return total % mod

    return (dfs(0, 0, True) - 1) % mod  # subtract 0`
    },
    references: [
      { topicId: 'bit-manipulation', label: 'Bit Manipulation & Bitmasks (DS)', reason: 'Bitmask DP uses bitwise ops and O(3^N) submask enumeration.' },
      { topicId: 'dynamic-programming', label: 'Dynamic Programming (Algo)', reason: 'Top-down memoization powers Digit DP.' }
    ],
    problems: [
      {
        id: 'atc-dp-o',
        title: 'Matching (AtCoder EDPC O)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_o',
        rating: 'EDPC-O',
        subtopic: 'O(N * 2^N) Bitmask DP',
        hint: 'Match man `popcount(mask)` to any unused compatible woman `j`.'
      },
      {
        id: 'atc-dp-s',
        title: 'Digit Sum (AtCoder EDPC S)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_s',
        rating: 'EDPC-S',
        subtopic: 'Classic Digit DP (10000-digit K)',
        hint: 'Direct implementation of `dfs(pos, rem, tight)` counting numbers in `[1, K]` with digit sum `% D == 0`.'
      },
      {
        id: 'cf-1036c',
        title: 'Classy Numbers',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1036/C',
        rating: '1900',
        subtopic: 'Digit DP (At Most 3 Non-Zero Digits)',
        hint: 'State `(pos, nonZeroCount <= 3, tight)` solves `L, R <= 10^18` in microseconds!'
      }
    ]
  },
  {
    id: 'pattern-dp-sos-optimization',
    section: 'patterns',
    category: 'Dynamic Programming Patterns',
    title: 'Counting DP, Contribution Technique & DP Optimizations',
    tagline: 'Linearity of Expectation / Contribution-to-Total, Prefix-Sum DP, Monotonic Queue DP, and Convex Hull Trick intuition.',
    difficulty: 'Expert',
    interviewFrequency: 'CP-Focused',
    overview: [
      'When a naive DP runs in `O(N^2)` or `O(N * K^2)` and TLEs, three master techniques drop a full factor of N or K:',
      '1. **Contribution Technique (Swap the Sum)**: Instead of summing `f(subarray)` over all `N^2` subarrays (or `2^N` subsets), ask **"For each element `A[i]`, in how many subarrays/subsets does `A[i]` contribute?"** Multiply `A[i] * count(i)` and sum over `i = 1..N` in O(N)! Works identically for **Expected Value** via Linearity of Expectation `E[sum X_i] = sum E[X_i]` (even when `X_i` are dependent!).',
      '2. **Prefix-Sum DP Optimization**: When `dp[i][j] = sum_{k = j - L}^{j} dp[i-1][k]`, build a 1D prefix sum of `dp[i-1]` so each transition drops from O(K) to **O(1)**!',
      '3. **Monotonic Queue DP Optimization**: When `dp[i][j] = min_{j - L <= k <= j} (dp[i-1][k] + C(k)) + D(j)`, maintain a sliding window Monotonic Deque of `dp[i-1][k] + C(k)` to drop transition from O(K) to **O(1) amortized**!'
    ],
    whenToUse: [
      'Problem asks for "Sum of f(S) over all subarrays/subsets/trees" or "Expected value of total score" -> Contribution Technique / Linearity of Expectation!',
      'DP transition sums over a contiguous range `[j - L, j]` -> Prefix-Sum DP!',
      'DP transition takes `min/max` over a sliding window `[j - L, j]` -> Monotonic Deque DP!'
    ],
    commonPitfalls: [
      'Forgetting modulo normalization `((pref[r+1] - pref[l]) % MOD + MOD) % MOD` in Prefix-Sum DP!',
      'Thinking Linearity of Expectation requires independence — IT DOES NOT! `E[X + Y] = E[X] + E[Y]` holds for ALL random variables regardless of correlation!'
    ],
    subConcepts: [
      {
        title: 'Prefix-Sum DP Optimization (Candies / Bounded Sum)',
        summary: 'Drops `O(N * K^2)` to `O(N * K)` in 4 lines.',
        details: [
          'For each row `i`, compute `pref[0] = 0; pref[j+1] = (pref[j] + dp[j]) % MOD`.',
          'Then `new_dp[j] = (pref[j + 1] - pref[max(0, j - a[i])] + MOD) % MOD` in O(1)!'
        ]
      },
      {
        title: 'Convex Hull Trick (CHT) Intuition',
        summary: 'Optimizes `dp[i] = min_{j < i} (m_j * x_i + b_j)` from O(N^2) to O(N) or O(N log N).',
        details: [
          'Each earlier state `j` defines a line `y = m_j * x + b_j`. Maintain the lower envelope of lines using a deque (if slopes `m_j` and queries `x_i` are monotonic -> O(N)) or a Li Chao Segment Tree (arbitrary slopes -> O(N log MAX_X)).'
        ]
      }
    ],
    complexities: [
      { operation: 'Contribution Technique', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Prefix-Sum DP Optimization', average: 'O(N * K)', worst: 'O(N * K)', space: 'O(K)' },
      { operation: 'Monotonic Deque DP Optimization', average: 'O(N * K)', worst: 'O(N * K)', space: 'O(K)' }
    ],
    pseudocodeTitle: 'Prefix-Sum Optimized DP (Distribute K Candies to N Kids, kid i gets <= a[i])',
    pseudocode: `dp[0..K] = 0; dp[0] = 1
for i = 0 to N - 1:
    pref[0] = 0
    for j = 0 to K:
        pref[j + 1] = (pref[j] + dp[j]) % MOD
    for j = 0 to K:
        l = max(0, j - a[i])
        dp[j] = (pref[j + 1] - pref[l] + MOD) % MOD
return dp[K]`,
    example: {
      title: 'Contribution Technique: Sum of All Subarray Sums of [3, 1, 2]',
      problemStatement: 'Compute sum of all contiguous subarrays of [3, 1, 2] in O(N).',
      input: 'A = [3, 1, 2]',
      output: '19',
      steps: [
        'Element A[i] appears in `(i + 1) * (N - i)` subarrays (choices for left start * choices for right end).',
        'i=0 (3): 1 * 3 = 3 subarrays -> 3 * 3 = 9.',
        'i=1 (1): 2 * 2 = 4 subarrays -> 1 * 4 = 4.',
        'i=2 (2): 3 * 1 = 3 subarrays -> 2 * 3 = 6. Total = 9 + 4 + 6 = 19 (matches [3]+[1]+[2]+[3,1]+[1,2]+[3,1,2] = 19).'
      ],
      explanation: 'Swapping the sum from "per subarray" to "per element" collapses O(N^2) to O(N) in one line.'
    },
    code: {
      title: 'Prefix-Sum DP (AtCoder EDPC M: Candies) in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long countCandyDistributions(int K, const vector<int>& a) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(K + 1, 0), pref(K + 2, 0);
    dp[0] = 1;
    for (int limit : a) {
        pref[0] = 0;
        for (int j = 0; j <= K; ++j) pref[j + 1] = (pref[j] + dp[j]) % MOD;
        for (int j = 0; j <= K; ++j) {
            int l = max(0, j - limit);
            dp[j] = (pref[j + 1] - pref[l] + MOD) % MOD;
        }
    }
    return dp[K];
}`,
      python: `def count_candy_distributions(K: int, limits: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (K + 1)
    dp[0] = 1
    for limit in limits:
        pref = [0] * (K + 2)
        for j in range(K + 1):
            pref[j + 1] = (pref[j] + dp[j]) % mod
        dp = [(pref[j + 1] - pref[max(0, j - limit)]) % mod for j in range(K + 1)]
    return dp[K]`
    },
    references: [
      { topicId: 'dynamic-programming', label: 'Dynamic Programming (Algo)', reason: 'Builds directly on bottom-up DP state tables.' },
      { topicId: 'pattern-prefix-diff', label: 'Prefix Sums Pattern', reason: 'Prefix sums eliminate the inner transition loop.' },
      { topicId: 'pattern-monotonic-stack-queue', label: 'Monotonic Stack & Queue Pattern', reason: 'Monotonic Deque optimizes min/max sliding-window DP transitions.' }
    ],
    problems: [
      {
        id: 'atc-dp-m',
        title: 'Candies (AtCoder EDPC M)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_m',
        rating: 'EDPC-M',
        subtopic: 'Prefix-Sum DP Optimization',
        hint: 'Use prefix sums of the previous DP row to compute each transition in O(1).'
      },
      {
        id: 'cf-1777c',
        title: 'Frog 3 (AtCoder EDPC Z)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_z',
        rating: 'EDPC-Z',
        subtopic: 'Convex Hull Trick (CHT) DP',
        hint: 'Expand `(h_i - h_j)^2 + C` into `(-2 h_j) * h_i + (dp[j] + h_j^2) + h_i^2 + C` -> lines with monotonic slopes!'
      },
      {
        id: 'cf-1696e',
        title: 'Sum of Subarray Distinct Counts (ABC290 E / CF 1788E)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1788/E',
        rating: '2200',
        subtopic: 'Fenwick/SegTree DP Optimization',
        hint: 'Coordinate-compress prefix sums `P[i]` and query max `(dp[j] - j)` over all `P[j] <= P[i]` using a Fenwick Tree!'
      }
    ]
  }
];
