import { Topic } from '../../types/content';

export const rangeStructuresTopics: Topic[] = [
  {
    id: 'dsu',
    section: 'ds-algo',
    category: 'Range Query & Advanced DS',
    title: 'Disjoint Set Union (DSU / Union-Find)',
    tagline: 'Path Compression, Union by Size/Rank, O(α(N)) nearly-constant time, Weighted/Bipartite DSU, and Rollback DSU.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Disjoint Set Union (DSU) maintains a partition of elements {0..N-1} into disjoint sets under two operations: `find(x)` (return the representative/root of x\'s set) and `unite(x, y)` (merge the sets containing x and y).',
      'Combining **Path Compression** (flattening tree paths during `find`) with **Union by Size/Rank** (always attaching the smaller tree under the larger tree\'s root) yields an amortized time complexity of O(α(N)) per operation — where α is the Inverse Ackermann Function, which is <= 4 for every N up to the number of atoms in the observable universe!',
      'Beyond Kruskal\'s MST and connected components, DSU solves dynamic connectivity (offline via reverse-time edge addition), bipartite/parity constraints (Weighted DSU), and interval painting (jump-pointer DSU).'
    ],
    whenToUse: [
      'Undirected dynamic connectivity (adding edges, checking if u and v are in the same component, tracking component sizes).',
      'Kruskal\'s Minimum Spanning Tree algorithm.',
      'Offline deletion problems: reverse time so deletions become insertions!',
      'Equivalence relations (e.g., a == b, a != b, or friend/enemy 2-coloring via Weighted DSU).'
    ],
    commonPitfalls: [
      'Merging raw x and y instead of their roots `rx = find(x), ry = find(y)` — catastrophic bug!',
      'Forgetting `if (rx == ry) return false;` before adding `sz[rx] += sz[ry]` (doubles component size on self-merge!).',
      'Using Path Compression with Rollback DSU: Rollback DSU MUST use Union by Size ONLY (no path compression), giving O(log N) per op with O(1) undo.'
    ],
    subConcepts: [
      {
        title: 'Path Compression & Union by Size',
        summary: 'The two heuristics that shrink tree height to effectively O(1).',
        details: [
          'Path Compression: `return parent[x] == x ? x : parent[x] = find(parent[x]);` points every visited node directly to the root.',
          'Union by Size: swap(rx, ry) if sz[rx] < sz[ry], then set parent[ry] = rx and sz[rx] += sz[ry].'
        ]
      },
      {
        title: 'Weighted / Parity DSU (Bipartite & Difference Constraints)',
        summary: 'Maintain relative offset/parity between each node and its DSU parent.',
        details: [
          'Store `diff[x]` = value(x) - value(parent[x]) (or XOR parity for 2-coloring).',
          'During path compression: `int r = find(p); diff[x] += diff[p]; parent[x] = r;`.',
          'Allows checking consistency of equations like `val[u] - val[v] = w` online in O(α(N))!'
        ]
      },
      {
        title: 'DSU with Rollback (Undo)',
        summary: 'Supports `unite` and `rollback()` in O(log N) for Divide & Conquer on Time.',
        details: [
          'Disable path compression; keep union by size so tree height <= log2(N).',
          'Push `(ry, sz[rx])` onto a history stack on each merge; rollback pops and restores `parent[ry] = ry; sz[rx] = old_sz;`.'
        ]
      }
    ],
    complexities: [
      { operation: 'Build (N elements)', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Find / Unite (Path Comp + Size)', average: 'O(α(N)) ≈ O(1)', worst: 'O(α(N)) amort.', space: 'O(1)' },
      { operation: 'Find / Unite / Rollback (No Path Comp)', average: 'O(log N)', worst: 'O(log N)', space: 'O(ops)' }
    ],
    pseudocodeTitle: 'DSU with Path Compression & Union by Size',
    pseudocode: `function find(x):
    if parent[x] == x: return x
    parent[x] = find(parent[x])
    return parent[x]

function unite(x, y):
    rx = find(x), ry = find(y)
    if rx == ry: return false
    if size[rx] < size[ry]: swap(rx, ry)
    parent[ry] = rx
    size[rx] += size[ry]
    components -= 1
    return true`,
    example: {
      title: 'Tracking Connected Components under Edge Additions',
      problemStatement: 'Start with 5 nodes {1,2,3,4,5}. Unite (1,2), (3,4), (2,4), then check if 1 and 3 are connected.',
      input: 'N = 5, edges = [(1,2), (3,4), (2,4)]',
      output: 'Connected = true, component size = 4, total components = 2',
      steps: [
        'Init: parent = [1,2,3,4,5], size = [1,1,1,1,1], comps = 5.',
        'unite(1, 2): parent[2] = 1, size[1] = 2, comps = 4.',
        'unite(3, 4): parent[4] = 3, size[3] = 2, comps = 3.',
        'unite(2, 4): find(2)=1, find(4)=3. parent[3] = 1, size[1] = 4, comps = 2.',
        'find(1) == 1 == find(3) -> connected! (And find(3) compresses parent[3] -> 1).'
      ],
      explanation: 'Every merge reduces total component count by 1 iff the endpoints belonged to different sets.'
    },
    code: {
      title: 'Clean Production/CP DSU Template (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> parent, sz;
    int components;

    DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    }

    bool unite(int x, int y) {
        x = find(x); y = find(y);
        if (x == y) return false;
        if (sz[x] < sz[y]) swap(x, y);
        parent[y] = x;
        sz[x] += sz[y];
        components--;
        return true;
    }

    bool same(int x, int y) { return find(x) == find(y); }
    int size(int x) { return sz[find(x)]; }
};`,
      python: `class DSU:
    """Disjoint Set Union with iterative path compression & union by size."""
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.sz = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            nxt = self.parent[x]
            self.parent[x] = root
            x = nxt
        return root

    def unite(self, x: int, y: int) -> bool:
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False
        if self.sz[rx] < self.sz[ry]:
            rx, ry = ry, rx
        self.parent[ry] = rx
        self.sz[rx] += self.sz[ry]
        self.components -= 1
        return True

    def same(self, x: int, y: int) -> bool:
        return self.find(x) == self.find(y)`
    },
    references: [
      { topicId: 'mst', label: 'Minimum Spanning Trees', reason: 'Kruskal\'s MST uses DSU to detect cycles in O(α(V)).' },
      { topicId: 'pattern-dsu-offline', label: 'Offline DSU & Reverse Time Pattern', reason: 'Turns edge deletions into DSU insertions by processing queries backwards.' }
    ],
    problems: [
      {
        id: 'cf-25d',
        title: 'Roads not only in Berland',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/25/D',
        rating: '1900',
        subtopic: 'DSU Cycle Detection & Reconnecting',
        hint: 'Edges where unite(u, v) returns false are redundant; use them to connect distinct component roots.'
      },
      {
        id: 'atc-abc177-d',
        title: 'Friends',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc177/tasks/abc177_d',
        rating: 'ABC-D',
        subtopic: 'Max Component Size in DSU',
        hint: 'Minimum number of groups equals the size of the largest connected component!'
      },
      {
        id: 'cc-dishown',
        title: 'Dish Owner',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/DISHOWN',
        rating: '1600',
        subtopic: 'DSU with Custom Representative',
        hint: 'Always attach the losing chef\'s root under the winning chef\'s root (do not swap by size!).'
      }
    ]
  },
  {
    id: 'fenwick-tree',
    section: 'ds-algo',
    category: 'Range Query & Advanced DS',
    title: 'Fenwick Tree (Binary Indexed Tree)',
    tagline: 'LSB trick (i & -i), O(log N) point update / prefix sum, range update via diff array, 2D BIT, and BIT Binary Lifting.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'A Fenwick Tree (Binary Indexed Tree / BIT) computes prefix sums and point updates on an array of size N in O(log N) time using ONLY N integers of memory and ~10 lines of code — 3–5x faster in constant factor than a Segment Tree.',
      'It exploits the binary representation of 1-based indices: `bit[i]` stores the sum of the range `(i - (i & -i), i]`, whose length equals the Lowest Set Bit of `i`.',
      'To query `prefixSum(i)`, repeatedly strip the lowest set bit (`i -= i & -i`). To update index `i`, repeatedly add the lowest set bit (`i += i & -i`) up to N. Range sum `[L, R]` is simply `query(R) - query(L - 1)`.'
    ],
    whenToUse: [
      'Point Update + Range Sum/XOR queries (whenever the operation has an inverse like + or ^).',
      'Counting inversions, 2D prefix sums with updates, dynamic frequency tables.',
      'Finding k-th smallest element (order statistic) in O(log N) via Binary Lifting on a frequency BIT!'
    ],
    commonPitfalls: [
      'Indexing from 0! Fenwick Tree MUST be 1-indexed because `0 & -0 == 0` causes an infinite loop!',
      'Trying to use Fenwick Tree for Range Minimum/Maximum Query on arbitrary [L, R] — min/max has NO inverse, so use a Segment Tree instead (BIT only works for prefix min/max).',
      'Forgetting `long long` for prefix sums when N = 2*10^5 and A[i] = 10^9.'
    ],
    subConcepts: [
      {
        title: 'Range Update + Point Query & Range Update + Range Query',
        summary: 'Combining Difference Arrays with 1 or 2 Fenwick Trees.',
        details: [
          'Range Add [L, R] += v, Point Query(i): Store difference array in BIT. `add(L, +v); add(R+1, -v);` Point value = `prefixSum(i)`.',
          'Range Add [L, R] += v, Range Sum [L, R]: Maintain two BITs (B1 for d[i], B2 for i * d[i]). Prefix sum up to x = x * sum(B1, x) - sum(B2, x).'
        ]
      },
      {
        title: 'Binary Lifting on BIT (O(log N) k-th Smallest)',
        summary: 'Finds smallest index `idx` with `prefixSum(idx) >= k` in ONE O(log N) pass (faster than O(log^2 N) binary search).',
        details: [
          'Walk powers of 2 from highest bit down to 0: if `pos + (1 << p) <= n` and `bit[pos + (1 << p)] < k`, subtract `bit[...]` from `k` and advance `pos += (1 << p)`.',
          'Answer is `pos + 1`.'
        ],
        keyTakeaway: 'Binary lifting on BIT beats PBDS ordered_set by 5x in runtime when values are bounded or coordinate-compressed.'
      }
    ],
    complexities: [
      { operation: 'Build (O(N) linear build)', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Point Update / Prefix Query', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' },
      { operation: 'k-th Element (Binary Lifting)', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' },
      { operation: '2D BIT Update / Query', average: 'O(log N * log M)', worst: 'O(log N * log M)', space: 'O(N * M)' }
    ],
    pseudocodeTitle: '1-Indexed Fenwick Tree Update, Query & Binary Lifting',
    pseudocode: `function add(i, delta):
    while i <= N:
        bit[i] += delta
        i += i & (-i)

function prefixSum(i):
    s = 0
    while i > 0:
        s += bit[i]
        i -= i & (-i)
    return s

function kthElement(k):  // smallest idx with prefixSum(idx) >= k
    pos = 0
    for p = floor(log2(N)) down to 0:
        nxt = pos + (1 << p)
        if nxt <= N and bit[nxt] < k:
            k -= bit[nxt]
            pos = nxt
    return pos + 1`,
    example: {
      title: 'Tracing prefixSum(7) on a 1-Indexed BIT',
      problemStatement: 'Show which buckets bit[i] are summed when calling prefixSum(7).',
      input: 'i = 7 (binary 111)',
      output: 'bit[7] + bit[6] + bit[4] covers [1..7]',
      steps: [
        'i = 7 (111_2): LSB = 1 -> bit[7] covers [7..7]. Next i = 7 - 1 = 6.',
        'i = 6 (110_2): LSB = 2 -> bit[6] covers [5..6]. Next i = 6 - 2 = 4.',
        'i = 4 (100_2): LSB = 4 -> bit[4] covers [1..4]. Next i = 4 - 4 = 0.',
        'Sum = bit[7] + bit[6] + bit[4] = sum of [1..7] in 3 additions!'
      ],
      explanation: 'Stripping the lowest set bit partitions [1..i] into at most popcount(i) <= log2(N) disjoint power-of-2 ranges.'
    },
    code: {
      title: 'Fenwick Tree with Range Query & Binary Lifting (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Fenwick {
    int n;
    vector<long long> bit;
    Fenwick(int n) : n(n), bit(n + 1, 0) {}

    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }

    long long sum(int i) const {
        long long s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }

    long long rangeSum(int l, int r) const {
        return sum(r) - sum(l - 1);
    }

    // Smallest index i in [1..n] such that sum(i) >= k (requires non-negative values)
    int kth(long long k) const {
        int pos = 0;
        for (int p = 1 << __lg(n); p > 0; p >>= 1) {
            if (pos + p <= n && bit[pos + p] < k) {
                k -= bit[pos + p];
                pos += p;
            }
        }
        return pos + 1;
    }
};`,
      python: `class Fenwick:
    """1-indexed Binary Indexed Tree with O(log N) kth-element binary lifting."""
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def prefix_sum(self, i: int) -> int:
        s = 0
        while i > 0:
            s += self.bit[i]
            i -= i & -i
        return s

    def range_sum(self, l: int, r: int) -> int:
        return self.prefix_sum(r) - self.prefix_sum(l - 1)

    def kth(self, k: int) -> int:
        pos = 0
        step = 1 << (self.n.bit_length() - 1)
        while step > 0:
            nxt = pos + step
            if nxt <= self.n and self.bit[nxt] < k:
                k -= self.bit[nxt]
                pos = nxt
            step >>= 1
        return pos + 1`
    },
    references: [
      { topicId: 'bit-manipulation', label: 'Bit Manipulation', reason: 'Fenwick Tree relies completely on the LSB trick `i & -i`.' },
      { topicId: 'segment-tree', label: 'Segment Trees', reason: 'Use Segment Tree when you need non-invertible range ops like RMQ or range assign.' }
    ],
    problems: [
      {
        id: 'cf-1354d',
        title: 'Multiset',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1354/D',
        rating: '1900',
        subtopic: 'BIT Binary Lifting (Strict Memory Limit)',
        hint: 'Memory limit is 28MB (too tight for PBDS); use a 10^6 Fenwick Tree with kth() binary lifting!'
      },
      {
        id: 'atc-abc190-f',
        title: 'Shift and Inversions',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc190/tasks/abc190_f',
        rating: 'ABC-F',
        subtopic: 'Inversion Count with BIT',
        hint: 'Compute initial inversions with a Fenwick Tree; each cyclic shift adjusts inversions by (N - 1 - 2 * a[i]) in O(1)!'
      },
      {
        id: 'cc-spread',
        title: 'Gravel',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/SPREAD',
        rating: '1700',
        subtopic: 'Range Update + Point Query BIT',
        hint: 'Classic difference-array Fenwick Tree: add(u, k), add(v+1, -k), point query is prefixSum(p).'
      }
    ]
  },
  {
    id: 'segment-tree',
    section: 'ds-algo',
    category: 'Range Query & Advanced DS',
    title: 'Segment Trees & Lazy Propagation',
    tagline: 'Recursive & Iterative Segment Trees, Range Queries, Lazy Propagation, Walking on SegTree, and Persistent SegTree.',
    difficulty: 'Advanced',
    interviewFrequency: 'Medium',
    overview: [
      'A Segment Tree is the Swiss Army knife of competitive programming: a binary tree over an array [0..N-1] where each node stores an associative aggregate (sum, min, max, GCD, max subarray sum, matrix product) of its interval [l, r].',
      'Because any query range [ql, qr] decomposes into at most O(log N) disjoint tree nodes (at most 2 per level), both point updates and arbitrary range queries execute in O(log N) time — even for non-invertible operations like min/max/GCD.',
      '**Lazy Propagation** extends Segment Trees to support RANGE updates (e.g., add +v to all elements in [ql, qr], or assign =v) in O(log N) by deferring updates to child nodes until a future traversal actually visits them.'
    ],
    whenToUse: [
      'Dynamic Range Minimum/Maximum/GCD/Max-Subarray-Sum queries with point or range updates.',
      'Finding first index >= L with A[i] >= X in O(log N) via Segment Tree Walk (binary search inside the tree).',
      'Historical/versioned range queries (e.g., k-th smallest in subarray [L, R]) -> Persistent Segment Tree.'
    ],
    commonPitfalls: [
      'Allocating only `2 * N` nodes for a recursive Segment Tree — recursive indexing `2*v` and `2*v+1` requires `4 * N` nodes! (Iterative bottom-up SegTree uses exactly `2 * N`).',
      'Forgetting to call `push(v, l, r)` BEFORE recursing into children during both `update` AND `query` in Lazy Propagation!',
      'Using wrong identity element for out-of-range return (0 for sum, +INF for min, -INF for max, 0 for GCD).'
    ],
    subConcepts: [
      {
        title: 'Lazy Propagation Mechanics',
        summary: 'Store pending updates in `lazy[v]` and push down only on demand.',
        details: [
          'When a node\'s interval [l, r] is completely inside update range [ql, qr]: update `tree[v]` immediately and accumulate the update into `lazy[v]`, then return without touching children.',
          'Whenever we descend into children of `v`, call `push(v, l, r)`: apply `lazy[v]` to `tree[2v]`, `lazy[2v]`, `tree[2v+1]`, `lazy[2v+1]`, and reset `lazy[v] = 0`.',
          'For combined range-multiply + range-add, maintain affine tag `(mul, add)` where applying `(m2, a2)` to `(m1, a1)` gives `(m1*m2, a1*m2 + a2)`.'
        ]
      },
      {
        title: 'Walking on Segment Tree (O(log N) Search)',
        summary: 'Avoids O(log^2 N) binary search + query by descending directly.',
        details: [
          'Example: Find leftmost index with A[i] >= X using a Max Segment Tree.',
          'At node v, if `tree[v] < X` return -1. If leaf return l. If `tree[2v] >= X` go left, else go right!'
        ]
      },
      {
        title: 'Persistent Segment Tree & Merge Sort Tree',
        summary: 'Advanced variants for offline/online 2D & k-th smallest range queries.',
        details: [
          'Persistent SegTree: Each point update creates only O(log N) new nodes along the root-to-leaf path, sharing all unchanged subtrees with the previous version. Answers k-th smallest in A[L..R] in O(log N)!',
          'Merge Sort Tree: Each node stores a sorted vector of its interval; answers "count elements <= K in [L, R]" in O(log^2 N) via binary search.'
        ]
      }
    ],
    complexities: [
      { operation: 'Build', average: 'O(N)', worst: 'O(N)', space: 'O(4N) rec / O(2N) iter' },
      { operation: 'Point Update / Range Query', average: 'O(log N)', worst: 'O(log N)', space: 'O(log N) stack' },
      { operation: 'Range Update (Lazy Prop)', average: 'O(log N)', worst: 'O(log N)', space: 'O(4N)' },
      { operation: 'Persistent Point Update', average: 'O(log N)', worst: 'O(log N)', space: 'O(log N) per update' }
    ],
    pseudocodeTitle: 'Lazy Propagation Segment Tree (Range Add & Range Sum)',
    pseudocode: `function push(v, l, r):
    if lazy[v] != 0:
        mid = (l + r) / 2
        tree[2*v]   += lazy[v] * (mid - l + 1)
        lazy[2*v]   += lazy[v]
        tree[2*v+1] += lazy[v] * (r - mid)
        lazy[2*v+1] += lazy[v]
        lazy[v] = 0

function rangeAdd(v, l, r, ql, qr, val):
    if qr < l or r < ql: return
    if ql <= l and r <= qr:
        tree[v] += val * (r - l + 1)
        lazy[v] += val
        return
    push(v, l, r)
    mid = (l + r) / 2
    rangeAdd(2*v, l, mid, ql, qr, val)
    rangeAdd(2*v+1, mid+1, r, ql, qr, val)
    tree[v] = tree[2*v] + tree[2*v+1]`,
    example: {
      title: 'Range Add +5 on [1, 3] then Query Sum [2, 4]',
      problemStatement: 'Array A = [1, 2, 3, 4, 5] (0-indexed). Add 5 to indices [1..3], then query sum of [2..4].',
      input: 'A = [1, 2, 3, 4, 5]; update([1,3], +5); query([2,4])',
      output: '22 (elements become [1, 7, 8, 9, 5], sum[2..4] = 8+9+5 = 22)',
      steps: [
        'Root [0..4] splits to [0..2] and [3..4].',
        'Update [1..3] hits [1..2] (full cover: tree += 5*2, lazy += 5) and [3..3] (full cover: tree += 5, lazy += 5). Pull up updates parent sums.',
        'Query [2..4] enters [1..2] -> calls push() which propagates +5 to [1..1] and [2..2], then returns [2..2] = 8.',
        'Query [2..4] also takes full [3..4] = 9 + 5 = 14. Total = 8 + 14 = 22.'
      ],
      explanation: 'Lazy tags stay paused at [1..2] until a query partially overlaps [1..2], keeping every operation O(log N).'
    },
    code: {
      title: 'Lazy Segment Tree (Range Add + Range Sum) in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct LazySegTree {
    int n;
    vector<long long> tree, lazy;

    LazySegTree(const vector<long long>& a) : n(a.size()), tree(4 * n), lazy(4 * n) {
        build(1, 0, n - 1, a);
    }

    void build(int v, int l, int r, const vector<long long>& a) {
        if (l == r) { tree[v] = a[l]; return; }
        int m = (l + r) / 2;
        build(2 * v, l, m, a);
        build(2 * v + 1, m + 1, r, a);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }

    void apply(int v, int l, int r, long long val) {
        tree[v] += val * (r - l + 1);
        lazy[v] += val;
    }

    void push(int v, int l, int r) {
        if (lazy[v] != 0) {
            int m = (l + r) / 2;
            apply(2 * v, l, m, lazy[v]);
            apply(2 * v + 1, m + 1, r, lazy[v]);
            lazy[v] = 0;
        }
    }

    void update(int v, int l, int r, int ql, int qr, long long val) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { apply(v, l, r, val); return; }
        push(v, l, r);
        int m = (l + r) / 2;
        update(2 * v, l, m, ql, qr, val);
        update(2 * v + 1, m + 1, r, ql, qr, val);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }

    long long query(int v, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[v];
        push(v, l, r);
        int m = (l + r) / 2;
        return query(2 * v, l, m, ql, qr) + query(2 * v + 1, m + 1, r, ql, qr);
    }
};`,
      python: `class LazySegTree:
    """Range Add + Range Sum Segment Tree with Lazy Propagation (0-indexed)."""
    def __init__(self, arr: list[int]):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, arr)

    def _build(self, v: int, l: int, r: int, arr: list[int]) -> None:
        if l == r:
            self.tree[v] = arr[l]
            return
        m = (l + r) // 2
        self._build(2 * v, l, m, arr)
        self._build(2 * v + 1, m + 1, r, arr)
        self.tree[v] = self.tree[2 * v] + self.tree[2 * v + 1]

    def _apply(self, v: int, l: int, r: int, val: int) -> None:
        self.tree[v] += val * (r - l + 1)
        self.lazy[v] += val

    def _push(self, v: int, l: int, r: int) -> None:
        if self.lazy[v] != 0:
            m = (l + r) // 2
            self._apply(2 * v, l, m, self.lazy[v])
            self._apply(2 * v + 1, m + 1, r, self.lazy[v])
            self.lazy[v] = 0

    def update(self, ql: int, qr: int, val: int, v: int = 1, l: int = 0, r: int = -1) -> None:
        if r == -1: r = self.n - 1
        if qr < l or r < ql: return
        if ql <= l and r <= qr:
            self._apply(v, l, r, val)
            return
        self._push(v, l, r)
        m = (l + r) // 2
        self.update(ql, qr, val, 2 * v, l, m)
        self.update(ql, qr, val, 2 * v + 1, m + 1, r)
        self.tree[v] = self.tree[2 * v] + self.tree[2 * v + 1]

    def query(self, ql: int, qr: int, v: int = 1, l: int = 0, r: int = -1) -> int:
        if r == -1: r = self.n - 1
        if qr < l or r < ql: return 0
        if ql <= l and r <= qr: return self.tree[v]
        self._push(v, l, r)
        m = (l + r) // 2
        return self.query(ql, qr, 2 * v, l, m) + self.query(ql, qr, 2 * v + 1, m + 1, r)`
    },
    references: [
      { topicId: 'fenwick-tree', label: 'Fenwick Tree (BIT)', reason: 'Simpler & faster alternative when only point-update + prefix-sum is needed.' },
      { topicId: 'sparse-table', label: 'Sparse Table & RMQ', reason: 'Faster O(1) query alternative for static (no-update) RMQ.' },
      { topicId: 'trees-binary-trees', label: 'Trees & Binary Trees', reason: 'Combine Segment Tree with Euler Tour or Heavy-Light Decomposition for tree path/subtree queries.' }
    ],
    problems: [
      {
        id: 'cf-339d',
        title: 'Xenia and Bit Operations',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/339/D',
        rating: '1700',
        subtopic: 'Point-Update Segment Tree',
        hint: 'Alternate OR and XOR by level height as you pull up from leaves to root.'
      },
      {
        id: 'cf-52c',
        title: 'Circular RMQ',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/52/C',
        rating: '2200',
        subtopic: 'Lazy Propagation (Range Add + Range Min)',
        hint: 'If l > r (wraps around), split into two ranges [l, n-1] and [0, r] on a Lazy Min SegTree.'
      },
      {
        id: 'atc-acl-j',
        title: 'Segment Tree (AtCoder Library Practice J)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/practice2/tasks/practice2_j',
        rating: 'ACL-J',
        subtopic: 'Segment Tree Binary Search Walk',
        hint: 'Use max-segtree walk to find smallest index >= X with A[i] >= V in O(log N).'
      }
    ]
  },
  {
    id: 'sparse-table',
    section: 'ds-algo',
    category: 'Range Query & Advanced DS',
    title: 'Sparse Table & RMQ',
    tagline: 'O(N log N) precomputation for O(1) Range Minimum/Maximum/GCD queries on static arrays.',
    difficulty: 'Intermediate',
    interviewFrequency: 'CP-Focused',
    overview: [
      'A Sparse Table answers Range Queries on an immutable (static) array in O(1) time for **idempotent** operations — operations where overlapping intervals do not affect the result: `op(x, x) == x` (min, max, GCD, bitwise AND, bitwise OR).',
      'We precompute `st[k][i]` = aggregate of subarray `[i, i + 2^k - 1]` for all `0 <= k <= floor(log2 N)`. Each level is built from the previous level in O(N): `st[k][i] = op(st[k-1][i], st[k-1][i + 2^(k-1)])`.',
      'To query `[L, R]` of length `len = R - L + 1`, let `k = floor(log2(len))`. Cover `[L, R]` with TWO overlapping power-of-2 blocks: `[L, L + 2^k - 1]` and `[R - 2^k + 1, R]`, returning `op(st[k][L], st[k][R - 2^k + 1])` in O(1)!'
    ],
    whenToUse: [
      'Static arrays (zero updates) with up to 10^6+ Range Min/Max/GCD/AND/OR queries.',
      'O(1) LCA queries via Euler Tour + RMQ Sparse Table!',
      'Binary searching the farthest index `r` where `gcd(L..r) == g` or `max(L..r) <= X` in O(log N) per query.'
    ],
    commonPitfalls: [
      'Using O(1) overlapping Sparse Table query for SUM or XOR — sum/XOR are NOT idempotent, so overlapping elements get double-counted! (Sum needs O(log N) disjoint decomposition or just Prefix Sums).',
      'Memory layout cache miss: store `st[k][i]` (k as outer index, i as inner index) rather than `st[i][k]` for dramatically faster build due to sequential memory access!'
    ],
    subConcepts: [
      {
        title: 'Idempotence Requirement',
        summary: 'Why min/max/GCD/AND/OR work in O(1) while sum/product do not.',
        details: [
          'Two blocks of length 2^k covering [L, R] may overlap in the middle.',
          'Because min(A, B) = min(A_left, A_overlap, B_right) = min(min(A_left, A_overlap), min(A_overlap, B_right)), overlap is harmless.'
        ]
      },
      {
        title: 'Precomputing floor(log2(len))',
        summary: 'Avoid floating-point `log2()` precision issues and overhead.',
        details: [
          'In C++: use `__lg(len)` or `31 - __builtin_clz(len)` (O(1) single CPU instruction).',
          'In Python: `len.bit_length() - 1`.'
        ]
      }
    ],
    complexities: [
      { operation: 'Build', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N log N)' },
      { operation: 'Idempotent Query (min/max/GCD/AND/OR)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Non-idempotent Query (sum)', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Sparse Table Build & O(1) RMQ',
    pseudocode: `// Build
for i = 0 to N - 1: st[0][i] = A[i]
for k = 1 to floor(log2(N)):
    for i = 0 to N - (1 << k):
        st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))])

// Query [L, R] in O(1)
function query(L, R):
    k = floor(log2(R - L + 1))
    return min(st[k][L], st[k][R - (1 << k) + 1])`,
    example: {
      title: 'O(1) Range Minimum Query on [7, 2, 3, 0, 5, 10, 3, 12]',
      problemStatement: 'Query minimum in [1, 6] using a Sparse Table.',
      input: 'A = [7, 2, 3, 0, 5, 10, 3, 12], L = 1, R = 6',
      output: '0',
      steps: [
        'Length = 6 - 1 + 1 = 6. k = floor(log2(6)) = 2 (2^2 = 4).',
        'Left block [1..4]: st[2][1] = min(2, 3, 0, 5) = 0.',
        'Right block [3..6]: st[2][3] = min(0, 5, 10, 3) = 0.',
        'Return min(st[2][1], st[2][3]) = min(0, 0) = 0.'
      ],
      explanation: 'Notice indices 3 and 4 are covered by both blocks, which is completely safe because min is idempotent.'
    },
    code: {
      title: 'Sparse Table for O(1) RMQ (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct SparseTable {
    int n, K;
    vector<vector<int>> st;

    SparseTable(const vector<int>& a) : n(a.size()), K(__lg(n) + 1), st(K, vector<int>(n)) {
        st[0] = a;
        for (int k = 1; k < K; ++k)
            for (int i = 0; i + (1 << k) <= n; ++i)
                st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    }

    int query(int l, int r) const { // 0-indexed inclusive [l, r]
        int k = __lg(r - l + 1);
        return min(st[k][l], st[k][r - (1 << k) + 1]);
    }
};`,
      python: `class SparseTable:
    """O(N log N) build, O(1) Range Minimum Query on static array."""
    def __init__(self, arr: list[int]):
        n = len(arr)
        K = n.bit_length()
        self.st = [arr[:]]
        for k in range(1, K):
            prev = self.st[k - 1]
            half = 1 << (k - 1)
            row = [min(prev[i], prev[i + half]) for i in range(n - (1 << k) + 1)]
            self.st.append(row)

    def query(self, l: int, r: int) -> int:
        k = (r - l + 1).bit_length() - 1
        return min(self.st[k][l], self.st[k][r - (1 << k) + 1])`
    },
    references: [
      { topicId: 'segment-tree', label: 'Segment Trees', reason: 'Use Segment Tree instead if the array receives updates.' },
      { topicId: 'trees-binary-trees', label: 'Trees & Binary Trees', reason: 'Binary Lifting on trees uses the exact same 2^k doubling table idea.' }
    ],
    problems: [
      {
        id: 'cf-475d',
        title: 'CGCDSSQ',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/475/D',
        rating: '2000',
        subtopic: 'GCD Sparse Table + Binary Search',
        hint: 'For fixed L, gcd(L..r) changes at most log2(A[L]) times as r increases; binary search each jump with a GCD Sparse Table!'
      },
      {
        id: 'cf-1548b',
        title: 'Integers Have Friends',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1548/B',
        rating: '1800',
        subtopic: 'Difference Array + GCD Sparse Table',
        hint: 'Longest subarray where all elements are equal mod m (m >= 2) <=> longest subarray of |a[i+1]-a[i]| with GCD >= 2!'
      },
      {
        id: 'cc-frq',
        title: 'Chef and Array (FRMQ)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/FRMQ',
        rating: '1800',
        subtopic: 'Classic O(1) RMQ with 10^8 Queries',
        hint: 'M = 10^8 queries means O(log N) SegTree TLEs — O(1) Sparse Table is mandatory!'
      }
    ]
  }
];
