import { Topic } from '../../types/content';

export const cpPowerPatterns: Topic[] = [
  {
    id: 'pattern-meet-in-the-middle',
    section: 'patterns',
    category: 'CP Power Patterns',
    title: 'Meet in the Middle (MITM)',
    tagline: 'Splitting O(2^N) into two O(2^(N/2)) halves to crush N <= 40 subset & search problems.',
    difficulty: 'Advanced',
    interviewFrequency: 'CP-Focused',
    overview: [
      'When you see constraints like **`N <= 36..42`** with huge values (`A[i] <= 10^9`, ruling out Knapsack DP), `2^40 ≈ 10^12` is WAY too slow for brute force — yet **`2^(40/2) = 2^20 ≈ 10^6`** is lightning fast!',
      '**Meet in the Middle (MITM)** splits the input into two halves: Left (`N/2` elements) and Right (`N - N/2` elements). Enumerate all `2^(N/2)` subset results of Left into list `L` and all `2^(N/2)` subset results of Right into list `R`.',
      'Then sort `R` and combine: for each `x in L`, use **Binary Search** (`lower_bound` / `upper_bound`) or **Two Pointers** on `R` to find the optimal or counting match in `O(2^(N/2) * N)` time!'
    ],
    whenToUse: [
      'Dead giveaway constraint: **`N <= 40`** (too big for `2^N`, too small for polynomial, values up to `10^18`!).',
      'Subset Sum <= S, Subset Sum == S, Max Subset Sum mod M, or 4-Sum / Bidirectional shortest path.'
    ],
    commonPitfalls: [
      'Using `unordered_map` on `2^20` entries (slow hashing + high memory) instead of sorting a flat `vector<long long>` + Two Pointers / Binary Search!',
      'Not generating subset sums in sorted order (you can merge-generate `2^(N/2)` sums in O(2^(N/2)) without even calling `std::sort`, eliminating the extra `log` factor!).'
    ],
    subConcepts: [
      {
        title: 'Combining Left & Right Halves',
        summary: 'Exact match, upper-bounded max, or modular wrap-around.',
        details: [
          'Count subsets with sum == S: for `x in L`, add `upper_bound(R, S - x) - lower_bound(R, S - x)`.',
          'Max subset sum <= S: for `x in L` (`x <= S`), find largest `y in R` with `y <= S - x`.',
          'Max `(x + y) % M`: best candidate is either largest `y < M - x` (no wrap) OR `R.back()` (wrap-around)!'
        ]
      }
    ],
    complexities: [
      { operation: 'Meet in the Middle (Sort + BS)', average: 'O(N * 2^(N/2))', worst: 'O(N * 2^(N/2))', space: 'O(2^(N/2))' }
    ],
    pseudocodeTitle: 'Meet in the Middle — Max Subset Sum <= S (N <= 40)',
    pseudocode: `half = N / 2
L = all 2^half subset sums of A[0 .. half-1]
R = all 2^(N - half) subset sums of A[half .. N-1]
sort(R)
best = 0
for x in L:
    if x > S: continue
    it = upper_bound(R, S - x) - 1    // largest y in R with x + y <= S
    best = max(best, x + *it)
return best`,
    example: {
      title: 'Max Subset Sum <= 15 from [3, 9, 7, 11]',
      problemStatement: 'Find the maximum subset sum <= 15 using Meet in the Middle.',
      input: 'A = [3, 9, 7, 11], S = 15',
      output: '14 (3 + 11)',
      steps: [
        'Left [3, 9] -> L = [0, 3, 9, 12].',
        'Right [7, 11] -> R = [0, 7, 11, 18] (sorted).',
        'x=0: need <=15 -> y=11 -> sum=11.',
        'x=3: need <=12 -> y=11 -> sum=14.',
        'x=9: need <=6 -> y=0 -> sum=9.',
        'x=12: need <=3 -> y=0 -> sum=12. Max = 14!'
      ],
      explanation: 'At N = 40, this reduces 10^12 operations to just 10^6!'
    },
    code: {
      title: 'Meet in the Middle: Max Subset Sum <= S (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<long long> genSums(const vector<long long>& a, int l, int r) {
    vector<long long> res = {0};
    for (int i = l; i < r; ++i) {
        int sz = res.size();
        for (int j = 0; j < sz; ++j) res.push_back(res[j] + a[i]);
    }
    return res;
}

long long maxSubsetSumAtMostS(const vector<long long>& a, long long S) {
    int n = a.size(), mid = n / 2;
    auto L = genSums(a, 0, mid);
    auto R = genSums(a, mid, n);
    sort(R.begin(), R.end());
    long long best = 0;
    for (long long x : L) {
        if (x > S) continue;
        auto it = upper_bound(R.begin(), R.end(), S - x);
        if (it != R.begin()) best = max(best, x + *prev(it));
    }
    return best;
}`,
      python: `from bisect import bisect_right

def gen_sums(arr: list[int]) -> list[int]:
    res = [0]
    for x in arr:
        res += [s + x for s in res]
    return res

def max_subset_sum_at_most_s(a: list[int], S: int) -> int:
    mid = len(a) // 2
    L = gen_sums(a[:mid])
    R = sorted(gen_sums(a[mid:]))
    best = 0
    for x in L:
        if x > S:
            continue
        idx = bisect_right(R, S - x) - 1
        if idx >= 0:
            best = max(best, x + R[idx])
    return best`
    },
    references: [
      { topicId: 'recursion-backtracking', label: 'Recursion & Backtracking (Algo)', reason: 'MITM splits exponential backtracking into two halves.' },
      { topicId: 'sorting-searching', label: 'Sorting & Searching (Algo)', reason: 'Binary search matches complementary halves in O(log 2^(N/2)).' }
    ],
    problems: [
      {
        id: 'cf-888e',
        title: 'Maximum Subsequence',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/888/E',
        rating: '1800',
        subtopic: 'Meet in the Middle Modulo M',
        hint: 'N <= 35: generate all subset sums mod M for both halves; for each x in L, match largest y < M - x or R.back().'
      },
      {
        id: 'atc-abc184-f',
        title: 'Programming Contest',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc184/tasks/abc184_f',
        rating: 'ABC-F',
        subtopic: 'Classic MITM Subset Sum <= T',
        hint: 'Direct application of `maxSubsetSumAtMostS(A, T)` for N <= 40!'
      },
      {
        id: 'cf-1006f',
        title: 'Xor-Paths',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1006/F',
        rating: '2100',
        subtopic: '2D Grid Diagonal Meet in the Middle',
        hint: 'Grid 20x20: DFS from (0,0) to the main anti-diagonal `(r + c == N - 1)` and from (N-1,M-1) backwards to the same diagonal!'
      }
    ]
  },
  {
    id: 'pattern-sqrt-mo',
    section: 'patterns',
    category: 'CP Power Patterns',
    title: 'Square Root Decomposition & Mo\'s Algorithm',
    tagline: 'Block decomposition O(sqrt(N)), Mo\'s Offline Range Query Sorting O((N + Q) sqrt(N)), and Heavy-Light / Sqrt Casework.',
    difficulty: 'Advanced',
    interviewFrequency: 'CP-Focused',
    overview: [
      '**Square Root Decomposition** divides an array of size `N` into `sqrt(N)` blocks of size `B ≈ sqrt(N)`. Range queries span at most `2` partial boundary blocks (`O(B)`) plus `N / B` full blocks (`O(N / B)`), balancing total work at **`O(sqrt(N))`**!',
      '**Mo\'s Algorithm** answers `Q` **offline** static range queries `[L, R]` (like "count distinct elements in [L, R]" or "sum of `freq[x]^2 * x`" where Segment Trees CANNOT merge two halves!) in **`O((N + Q) * sqrt(N))`** by sorting queries by `(L / B, R)` and sliding two pointers `[curL, curR]` with O(1) `add(idx)` and `remove(idx)`!',
      '**Sqrt Casework (Heavy vs Light)**: Whenever total sum of sizes/degrees `<= N` (e.g., string lengths or graph degrees), there are at most `sqrt(N)` **Heavy** items (size `> sqrt(N)`) and all other items are **Light** (size `<= sqrt(N)`). Handle Light items by brute force and Heavy items by precomputation!'
    ],
    whenToUse: [
      'Offline static range queries on frequencies (`distinct count`, `mode`, `sum of freq^2 * val`) where Segment Tree merge fails -> **Mo\'s Algorithm**!',
      'Problem with sum of sizes `<= N` (sets, strings, vertex degrees, triangle counting) -> **Heavy/Light Sqrt Casework**!'
    ],
    commonPitfalls: [
      'In Mo\'s Algorithm: ALWAYS expand `[curL, curR]` BEFORE shrinking! (`while (curL > q.l) add(--curL); while (curR < q.r) add(++curR);` BEFORE the two `remove` loops) — shrinking first can cause `curL > curR` with negative frequencies!',
      'Using Mo\'s Algorithm when there are point updates without adding a 3rd time dimension (Mo\'s with updates uses block size `N^(2/3)`).'
    ],
    subConcepts: [
      {
        title: 'Mo\'s Zig-Zag (Odd/Even Block) Optimization',
        summary: 'Cuts Mo\'s runtime in HALF with 1 line of comparator code!',
        details: [
          'For even blocks `L / B`, sort `R` ASCENDING; for odd blocks `L / B`, sort `R` DESCENDING! This eliminates the `R` pointer snapping back from N to 0 at every block boundary.'
        ]
      }
    ],
    complexities: [
      { operation: 'Sqrt Block Update / Query', average: 'O(1) / O(sqrt(N))', worst: 'O(sqrt(N))', space: 'O(N)' },
      { operation: 'Mo\'s Algorithm (N, Q)', average: 'O((N + Q) sqrt(N))', worst: 'O((N + Q) sqrt(N))', space: 'O(N + Q)' }
    ],
    pseudocodeTitle: 'Mo\'s Algorithm (Offline Range Queries with O(1) Add/Remove)',
    pseudocode: `B = max(1, floor(N / sqrt(Q)))
sort queries by (q.l / B, (q.l / B is even) ? q.r : -q.r)

curL = 0, curR = -1
for q in queries:
    while curL > q.l: add(--curL)      // EXPAND FIRST!
    while curR < q.r: add(++curR)
    while curL < q.l: remove(curL++)   // SHRINK SECOND!
    while curR > q.r: remove(curR--)
    ans[q.id] = currentAnswer`,
    example: {
      title: 'Mo\'s Algorithm: Distinct Elements in [L, R]',
      problemStatement: 'Maintain `distinct` count under `add(idx)` and `remove(idx)` in O(1).',
      input: 'A = [1, 2, 1, 3, 2], queries = [(0,2), (1,4)]',
      output: '[2, 3]',
      steps: [
        'add(idx): if (++freq[A[idx]] == 1) distinct++;',
        'remove(idx): if (--freq[A[idx]] == 0) distinct--;',
        'Query (0,2): window [1,2,1] -> freq={1:2, 2:1}, distinct=2.',
        'Query (1,4): expand R to 4 (add 3, add 2), shrink L to 1 (remove 1) -> [2,1,3,2], distinct=3.'
      ],
      explanation: 'Because queries are ordered by block of `L` and monotonic `R`, `curL` moves O(Q * B) and `curR` moves O(N * (N/B)) = O((N + Q) sqrt(N)).'
    },
    code: {
      title: 'Mo\'s Algorithm Template — Distinct Count per Range (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Query { int l, r, id; };

vector<int> mosDistinct(const vector<int>& a, vector<Query> qs) {
    int n = a.size(), q = qs.size();
    int B = max(1, (int)(n / sqrt(max(1, q))));
    sort(qs.begin(), qs.end(), [&](const Query& x, const Query& y) {
        int bx = x.l / B, by = y.l / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? (x.r > y.r) : (x.r < y.r);
    });

    vector<int> freq(1000005, 0), ans(q);
    int distinct = 0, curL = 0, curR = -1;
    auto add = [&](int i) { if (++freq[a[i]] == 1) distinct++; };
    auto rem = [&](int i) { if (--freq[a[i]] == 0) distinct--; };

    for (auto& qr : qs) {
        while (curL > qr.l) add(--curL);
        while (curR < qr.r) add(++curR);
        while (curL < qr.l) rem(curL++);
        while (curR > qr.r) rem(curR--);
        ans[qr.id] = distinct;
    }
    return ans;
}`,
      python: `import math

def mos_distinct(a: list[int], queries: list[tuple[int, int]]) -> list[int]:
    n, q = len(a), len(queries)
    B = max(1, int(n / math.sqrt(max(1, q))))
    indexed = [(l, r, i) for i, (l, r) in enumerate(queries)]
    indexed.sort(key=lambda x: (x[0] // B, -x[1] if (x[0] // B) & 1 else x[1]))

    freq: dict[int, int] = {}
    distinct = 0
    cur_l, cur_r = 0, -1
    ans = [0] * q

    for l, r, idx in indexed:
        while cur_l > l:
            cur_l -= 1
            v = a[cur_l]
            freq[v] = freq.get(v, 0) + 1
            if freq[v] == 1: distinct += 1
        while cur_r < r:
            cur_r += 1
            v = a[cur_r]
            freq[v] = freq.get(v, 0) + 1
            if freq[v] == 1: distinct += 1
        while cur_l < l:
            v = a[cur_l]
            freq[v] -= 1
            if freq[v] == 0: distinct -= 1
            cur_l += 1
        while cur_r > r:
            v = a[cur_r]
            freq[v] -= 1
            if freq[v] == 0: distinct -= 1
            cur_r -= 1
        ans[idx] = distinct
    return ans`
    },
    references: [
      { topicId: 'segment-tree', label: 'Segment Trees (DS)', reason: 'Use Mo\'s Algorithm when the range aggregate cannot be merged across a Segment Tree.' },
      { topicId: 'arrays-strings', label: 'Arrays & Strings (DS)', reason: 'Flat frequency arrays keep Mo\'s add/remove strictly O(1).' }
    ],
    problems: [
      {
        id: 'cf-86d',
        title: 'Powerful array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/86/D',
        rating: '2200',
        subtopic: 'Classic Mo\'s Algorithm',
        hint: 'When `cnt[x]` increases by 1, `cnt[x]^2 * x` changes by `(2 * cnt[x] + 1) * x` in O(1)!'
      },
      {
        id: 'cf-220b',
        title: 'Little Elephant and Array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/220/B',
        rating: '1800',
        subtopic: 'Mo\'s Algorithm (Count x with freq[x] == x)',
        hint: 'Ignore values > N; update `matches` whenever `freq[x]` enters or leaves `x`.'
      },
      {
        id: 'atc-abc242-g',
        title: 'Range Pairing Query',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc242/tasks/abc242_g',
        rating: 'ABC-G',
        subtopic: 'Mo\'s Algorithm (Sum of floor(freq[x] / 2))',
        hint: 'On add: `pairs += (++freq[x] % 2 == 0)`; on remove: `pairs -= (freq[x]-- % 2 == 0)`.'
      }
    ]
  },
  {
    id: 'pattern-greedy-exchange',
    section: 'patterns',
    category: 'CP Power Patterns',
    title: 'Regret Greedy (Priority Queue Undo) & Exchange',
    tagline: 'Greedy with an "Undo" button via Min/Max Heap, Deadline Scheduling, and Stock Buy-Sell with Regret.',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      'Standard Greedy commits to choices permanently and fails when an early choice blocks a better future choice. **Regret Greedy** (also called **Greedy with Undo / Priority Queue Greedy**) fixes this by **allowing you to undo your worst past choice using a Heap!**',
      'Classic example (Course Schedule III / Potions Hard): Take EVERY item as you scan left-to-right, pushing its cost/penalty into a Heap. The moment a constraint is violated (health < 0, or total time > deadline), **regret (evict) the single worst item taken so far** from the Heap!',
      'This generalizes into the **Slope Trick** (maintaining piecewise-linear convex DP functions using two heaps) and solves famous problems like "Buy/Sell Stock Unlimited with Regret" (`cf-865d`: push each price `p` into a min-heap TWICE — once as a real buy, once as a virtual "undo previous sell" option!).'
    ],
    whenToUse: [
      'Maximize count of tasks/items under deadlines or running non-negative health/budget -> **Regret Greedy with Heap**!',
      'Maximize profit buying/selling at most 1 stock per day -> **Double-Push Regret Min-Heap**!'
    ],
    commonPitfalls: [
      'Forgetting to check `!pq.empty()` or forgetting to restore the budget/health when popping the regretted element.',
      'In Stock Regret (`Buy Low Sell High`): pushing `p` only ONCE instead of TWICE when `p > pq.top()` — the second push represents the right to later "cancel" selling at `p` and sell even higher!'
    ],
    subConcepts: [
      {
        title: 'Double-Push Stock Regret Trick (CF 865D)',
        summary: 'Allows `(sell at p2) - (buy at p1)` to later convert into `(sell at p3) - (buy at p1)` via `(p3 - p2) + (p2 - p1)`.',
        details: [
          'For each day\'s price `p`: if `!pq.empty() && pq.top() < p`, add `p - pq.top()` to profit, `pq.pop()`, and push `p` (virtual undo). Always push `p` (real buy option) too!'
        ]
      }
    ],
    complexities: [
      { operation: 'Regret Greedy (N items)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Regret Greedy — Max Tasks Completed Before Deadlines',
    pseudocode: `sort tasks by deadline ascending
curTime = 0
maxHeap taken = []
for (duration, deadline) in tasks:
    curTime += duration
    taken.push(duration)
    if curTime > deadline:
        curTime -= taken.pop()        // Regret the longest task taken so far!
return taken.size`,
    example: {
      title: 'Potions Regret Greedy on [4, -4, 1, -3, 1, -3]',
      problemStatement: 'Start with health 0. Drink maximum potions while keeping running health >= 0.',
      input: '[4, -4, 1, -3, 1, -3]',
      output: '5 potions (skip one -4 -> take [4, 1, -3, 1, -3] = 0)',
      steps: [
        'Drink 4: hp=4, minHeap=[].',
        'Drink -4: hp=0, minHeap=[-4].',
        'Drink 1: hp=1, minHeap=[-4].',
        'Drink -3: hp=-2 < 0! Pop most negative (-4): hp = -2 - (-4) = 2, minHeap=[-3].',
        'Drink 1: hp=3, minHeap=[-3].',
        'Drink -3: hp=0, minHeap=[-3, -3]. Total drank = 5!'
      ],
      explanation: 'Regretting `-4` swapped a 1-for-1 potion count while strictly increasing remaining health by `+4`.'
    },
    code: {
      title: 'Regret Greedy: Max Potions & Buy Low Sell High (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Max potions drank keeping prefix health >= 0
int maxPotions(const vector<long long>& a) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    long long hp = 0;
    int taken = 0;
    for (long long x : a) {
        hp += x;
        taken++;
        if (x < 0) pq.push(x);
        if (hp < 0) {
            hp -= pq.top(); pq.pop();
            taken--;
        }
    }
    return taken;
}

// CF 865D: Buy Low Sell High (Regret Min-Heap)
long long maxStockProfit(const vector<long long>& prices) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    long long profit = 0;
    for (long long p : prices) {
        if (!pq.empty() && pq.top() < p) {
            profit += p - pq.top();
            pq.pop();
            pq.push(p); // virtual undo option
        }
        pq.push(p);     // real buy option
    }
    return profit;
}`,
      python: `import heapq

def max_potions(a: list[int]) -> int:
    pq: list[int] = []
    hp = 0
    taken = 0
    for x in a:
        hp += x
        taken += 1
        if x < 0:
            heapq.heappush(pq, x)
        if hp < 0:
            hp -= heapq.heappop(pq)
            taken -= 1
    return taken

def max_stock_profit(prices: list[int]) -> int:
    pq: list[int] = []
    profit = 0
    for p in prices:
        if pq and pq[0] < p:
            profit += p - heapq.heappop(pq)
            heapq.heappush(pq, p)  # virtual undo
        heapq.heappush(pq, p)      # real buy
    return profit`
    },
    references: [
      { topicId: 'greedy', label: 'Greedy Algorithms (Algo)', reason: 'Explains Exchange Argument proofs behind greedy scheduling.' },
      { topicId: 'heaps-priority-queues', label: 'Heaps & Priority Queues (DS)', reason: 'Heaps extract the worst previous decision in O(log N).' }
    ],
    problems: [
      {
        id: 'cf-865d',
        title: 'Buy Low Sell High',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/865/D',
        rating: '2400',
        subtopic: 'Double-Push Regret Min-Heap',
        hint: 'Match each day p with the cheapest available buy/undo price in a min-heap, pushing p twice when matched.'
      },
      {
        id: 'cf-1526c2-p',
        title: 'Potions (Hard Version)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1526/C2',
        rating: '1600',
        subtopic: 'Regret Greedy on Prefix Sum >= 0',
        hint: 'Drink every potion; whenever health drops < 0, regret the most negative potion consumed so far.'
      },
      {
        id: 'cf-1196f',
        title: 'Work Scheduling (ABC137 D - Summer Vacation)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc137/tasks/abc137_d',
        rating: 'ABC-D',
        subtopic: 'Reverse-Day Max-Heap Greedy',
        hint: 'Iterate days backwards from M-1 down to 0, unlocking jobs with A_i <= remaining_days into a max-heap!'
      }
    ]
  },
  {
    id: 'pattern-constructive-invariants',
    section: 'patterns',
    category: 'CP Power Patterns',
    title: 'Constructive Algorithms, Invariants & Interactive',
    tagline: 'Finding parity/sum/XOR invariants, working backwards from the goal, induction construction, and interactive flush rules.',
    difficulty: 'Intermediate',
    interviewFrequency: 'CP-Focused',
    overview: [
      'Codeforces Div.2 A–D is packed with **Constructive** and **Ad-hoc Invariant** problems that don\'t fit a standard textbook DS — instead, they reward systematic mathematical thinking:',
      '1. **Invariants & Monovariants**: Identify a quantity that **NEVER changes** under allowed operations (total sum, parity `sum % 2`, XOR sum, inversion parity, `sum of (-1)^i * a[i]`, or `gcd` of differences). If the start and goal have different invariants, the answer is IMMEDIATELY `NO`!',
      '2. **Work Backwards & Solve Small Cases**: Reverse the operation (transform goal -> start), or write a 10-line brute-force script for `N = 2, 3, 4, 5` to discover the exact constructive pattern (alternating high/low, checkerboard 2-coloring, induction `N -> N + 2`).',
      '3. **Interactive Problems**: Your program exchanges queries with an online judge. ALWAYS flush stdout (`cout << flush` / `endl` in C++, `sys.stdout.flush()` in Python) after every query, and watch query budgets (`log2(N)` -> Binary Search; `2N` -> linear sweep).'
    ],
    whenToUse: [
      'Problem asks "Output ANY valid array/graph/sequence satisfying conditions, or -1 if impossible" -> Constructive + Invariant.',
      'Problem allows an unusual transformation ("pick two adjacent elements and add +1 to both") -> find the invariant (here, alternating sum `a[0] - a[1] + a[2] - ...` never changes!).',
      'Problem says "This is an interactive problem. You can make at most Q queries..." -> Interactive pattern.'
    ],
    commonPitfalls: [
      'Forgetting to flush stdout in Interactive problems -> guaranteed **Idleness Limit Exceeded (ILE)**! Never use `cin.tie(nullptr)` without manually flushing `cout << endl` after every query.',
      'Proving necessity of an invariant without checking sufficiency (always verify a concrete construction achieves the bound!).'
    ],
    subConcepts: [
      {
        title: 'Top 5 CP Invariants to Check First',
        summary: 'Your 30-second checklist on any transformation problem.',
        details: [
          '1. Total Sum `sum(A)` or `sum(A) mod K`.',
          '2. Alternating Sum `a_0 - a_1 + a_2 - a_3 ...` (invariant under adding +c to adjacent pairs!).',
          '3. Total XOR `a_0 ^ a_1 ^ ...` (invariant under replacing `a, b` with `a^x, b^x`).',
          '4. Parity of Inversions (every swap flips inversion parity!).',
          '5. Checkerboard `(r + c) % 2` coloring on grids (every orthogonal step flips color!).'
        ]
      },
      {
        title: 'Interactive Query Budget Hints',
        summary: 'The query limit `Q` literally tells you the intended algorithm!',
        details: [
          '`Q = ceil(log2(N))` (e.g., 20 for `10^6`, 30 for `10^9`) -> Standard Binary Search.',
          '`Q = 2 * log2(N)` -> Exponential Search + Binary Search or Ternary Search.',
          '`Q = N` or `N + 1` -> Anchor at index 1 and query `(1, i)` for all `i = 2..N`!'
        ]
      }
    ],
    complexities: [
      { operation: 'Invariant Check / Construction', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Interactive Binary Search', average: 'O(log N) queries', worst: 'O(log N) queries', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Interactive Binary Search Template (Always Flush!)',
    pseudocode: `lo = 1, hi = N
while lo < hi:
    mid = lo + (hi - lo) / 2
    print("? " + mid)
    FLUSH_STDOUT()
    response = readInput()
    if response == "<": hi = mid - 1
    else: lo = mid
print("! " + lo)
FLUSH_STDOUT()`,
    example: {
      title: 'Alternating-Sum Invariant on Adjacent +1 Operations',
      problemStatement: 'Can `[1, 4, 2]` become `[0, 0, 0]` by adding/subtracting 1 from any two adjacent elements?',
      input: 'A = [1, 4, 2]',
      output: 'NO (alternating sum is 1 - 4 + 2 = -1 != 0)',
      steps: [
        'Let I = a[0] - a[1] + a[2].',
        'Adding +c to (a[0], a[1]) changes I by (+c - c) = 0; adding +c to (a[1], a[2]) changes I by (-c + c) = 0!',
        'Thus I is invariant! Start has I = -1, goal [0,0,0] has I = 0 -> Impossible!'
      ],
      explanation: 'A 2-second invariant check immediately proves impossibility without exploring any search tree.'
    },
    code: {
      title: 'Interactive Problem Query Wrapper (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Safe interactive query helper (flushes every time!)
int ask(int mid) {
    cout << "? " << mid << endl; // endl automatically flushes!
    string res;
    cin >> res;
    return res == ">=" ? 1 : 0;
}

void solveInteractive(int n) {
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (ask(mid)) lo = mid;
        else hi = mid - 1;
    }
    cout << "! " << lo << endl;
}`,
      python: `import sys

def ask(mid: int) -> bool:
    sys.stdout.write(f"? {mid}\\n")
    sys.stdout.flush()  # CRITICAL: always flush in interactive problems!
    return sys.stdin.readline().strip() == ">="

def solve_interactive(n: int) -> None:
    lo, hi = 1, n
    while lo < hi:
        mid = lo + (hi - lo + 1) // 2
        if ask(mid):
            lo = mid
        else:
            hi = mid - 1
    sys.stdout.write(f"! {lo}\\n")
    sys.stdout.flush()`
    },
    references: [
      { topicId: 'math-number-theory', label: 'Math & Number Theory (Algo)', reason: 'Modular parity, GCD, and sum invariants power constructive proofs.' },
      { topicId: 'sorting-searching', label: 'Sorting & Searching (Algo)', reason: 'Binary search is the #1 interactive query strategy.' }
    ],
    problems: [
      {
        id: 'cf-1486c2',
        title: 'Guessing the Greatest (hard version)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1486/C2',
        rating: '1900',
        subtopic: 'Interactive Binary Search (20 Queries)',
        hint: 'Query `[1, N]` to locate the 2nd max `s`; query `[1, s]` to know which side of `s` holds the max, then binary search that side!'
      },
      {
        id: 'cf-1365c',
        title: 'Constructive Parity Practice (CF 1365B - Trouble Sort)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1365/B',
        rating: '1300',
        subtopic: 'Swap Invariant',
        hint: 'If BOTH types (0 and 1) exist, you can simulate ANY swap using a third opposite-type element as a temporary buffer!'
      },
      {
        id: 'atc-arc113-c',
        title: 'String Invasion',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/arc113/tasks/arc113_c',
        rating: 'ARC-C',
        subtopic: 'Working Backwards / Right-to-Left Invariant',
        hint: 'Scan right-to-left: whenever `s[i] == s[i+1]`, overwriting the entire suffix gives `(n - i - 2) - freq[s[i]]` operations!'
      }
    ]
  }
];
