import { DeepDiveSection } from '../../types/content';

export const patternDeepDives: Record<string, DeepDiveSection[]> = {
  'pattern-two-pointers': [
    {
      heading: 'The Elimination Invariant: Why Moving One Pointer Never Misses the Answer',
      paragraphs: [
        'Every O(N) Two Pointers algorithm works because of ONE mathematical property: **Safe Elimination**. Consider opposite-ends Two Pointers on a sorted array for Two-Sum (`A[l] + A[r] == target`). If `A[l] + A[r] < target`, notice that `A[r]` is ALREADY the LARGEST remaining element! Therefore `A[l] + A[j] <= A[l] + A[r] < target` for EVERY `j < r` — proving `A[l]` can NEVER participate in any valid pair, so advancing `l++` eliminates an entire row of N pairs in O(1)!',
        'Similarly, in Container With Most Water (`area = min(h[l], h[r]) * (r - l)`): moving the TALLER wall inward can NEVER increase height (still capped by the shorter wall) while strictly shrinking width! Moving the SHORTER wall inward is therefore the ONLY move that could possibly yield a larger area. Always write out this 1-sentence elimination proof before trusting Two Pointers.'
      ],
      callout: '3-Way Decision Rule: Use Opposite-Ends when the array is sorted (or you want symmetric/water-container bounds); use Same-Direction when partitioning/deduplicating in-place; use Two-Array Merge when combining two sorted sequences.'
    },
    {
      heading: 'Interview & CP Extensions: K-Sum, Counting Pairs & Functional Graphs',
      paragraphs: [
        'For **K-Sum** (3Sum, 4Sum), sort the array first, fix `K - 2` outer indices recursively (skipping adjacent duplicates), and solve the innermost 2Sum in O(N) -> total `O(N^(K-1))`.',
        'In CP, **Floyd\'s Tortoise & Hare** isn\'t just for Linked Lists — it solves ANY **Functional Graph** (`x -> f(x)` where every node has out-degree 1, like modular pseudo-random generators or permutation jumps) in O(μ + λ) time and **O(1) memory**, finding the exact tail length `μ` and cycle length `λ` so you can jump `10¹⁸` steps via `μ + (K - μ) % λ`!'
      ]
    }
  ],
  'pattern-sliding-window': [
    {
      heading: 'Monotonicity Proof & Why Negative Numbers Break Standard Sliding Window',
      paragraphs: [
        'Sliding Window is a specialized Two Pointers invariant on contiguous subarrays `[l, r]`: for every right endpoint `r`, define `L*(r)` as the SMALLEST left index such that `[L*(r), r]` is valid. Sliding Window is 100% valid iff **`L*(r)` is monotonically non-decreasing** (`L*(r + 1) >= L*(r)`), meaning `l` NEVER needs to move backwards!',
        'Why do negative numbers break `sum(l..r) <= K`? Suppose `A = [5, 5, -10, 1]` and `K = 6`. At `r = 1`, `[0, 1]` has sum 10 > 6 so `l` advances to `1`. At `r = 2`, adding `-10` drops `[0, 2]`\'s sum back to `0 <= 6`, meaning `L*(2) = 0 < L*(1) = 1`! Monotonicity failed! For arrays with negative numbers, switch to **Prefix Sum + Hash Map** (exact sum) or **Monotonic Deque on Prefix Sums** (shortest subarray with sum ≥ K).'
      ],
      callout: 'Mental Template for Counting Subarrays: Whenever a problem asks "count subarrays with EXACTLY K distinct / K odd numbers / K zeros", NEVER try to shrink a single window for exact K (you miss overlapping valid prefixes). ALWAYS write `atMost(K) - atMost(K - 1)` where each step adds `(r - l + 1)`!'
    },
    {
      heading: 'Non-Shrinking Optimization (For "Longest Valid Window" Only)',
      paragraphs: [
        'When you ONLY need the **maximum length** of a valid window (e.g., Longest Repeating Character Replacement), you don\'t even need a `while (invalid)` loop! Replace `while (invalid)` with `if (invalid) { remove(A[l]); l++; }`. Because the window width `r - l + 1` never shrinks, it simply slides rightward at its best width seen so far and expands whenever valid -> final `n - l` is the exact maximum length!'
      ]
    }
  ],
  'pattern-prefix-diff': [
    {
      heading: 'Discrete Calculus: Prefix Sum as Integration, Difference Array as Derivative',
      paragraphs: [
        'Think of Prefix Sums and Difference Arrays as exact discrete analogues of Calculus: Prefix Sum is discrete **integration** (converting point values to cumulative areas so range `[L, R]` is `F(R) - F(L-1)` in O(1)), while Difference Array is discrete **differentiation** (converting a constant range shift `+v` on `[L, R]` into two point impulses `+v` at `L` and `-v` at `R + 1` in O(1)!).',
        'Even better: you can stack them! Need to add an **Arithmetic Progression** `[a, a+d, a+2d, …]` to range `[L, R]` offline? Take the **SECOND-order Difference Array** (difference of differences): an AP has a constant first difference `d`, so its second difference is just 4 O(1) point updates! After all Q updates, run TWO O(N) prefix sums to materialize the exact array!'
      ],
      callout: 'When to Upgrade: Static queries only -> Prefix Sum O(1); Offline range updates then read -> Difference Array O(1); Interleaved dynamic updates + queries -> upgrade to Fenwick Tree (BIT) or Segment Tree O(log N)!'
    },
    {
      heading: 'Prefix Sums Modulo K & Coordinate Compression Synergy',
      paragraphs: [
        'Two classic interview/CP transformations: (1) **Subarray Sum Divisible by K**: `sum(l..r) % K == 0` iff `pref[r+1] % K == pref[l] % K` -> count matching remainders `((pref % K) + K) % K` in O(N)! (2) **Equal 0s and 1s**: replace every `0` with `-1`, then "equal 0s and 1s" becomes "subarray sum == 0" -> Prefix Sum + Hash Map!',
        'When coordinates span `[-10⁹, 10⁹]` with `Q <= 2×10⁵` range updates, collect all `L` and `R + 1` endpoints, sort + deduplicate into a compressed array `coords[]` of size `≤ 2Q`, run your Difference Array on compressed indices, and weight each gap by `coords[i+1] - coords[i]`!'
      ]
    }
  ],
  'pattern-cyclic-sort-inplace': [
    {
      heading: 'Permutation Cycle Decomposition & Why Cyclic Sort Runs in Strictly O(N)',
      paragraphs: [
        'A nested `while (A[i] != i + 1)` inside `for (i = 0..N-1)` looks quadratic at first glance, yet executes AT MOST `N - 1` swaps in total! Why? Every single swap places `A[i]` into its FINAL home index `A[i] - 1` and NEVER moves an already-placed element again. Since at most N elements can be placed into their home slot once, total swaps ≤ N -> strictly O(N) time and O(1) space!',
        'Viewing any permutation `P` as a directed graph `i -> P[i]` decomposes it into disjoint simple cycles. This explains why: (1) Minimum swaps to sort `P` = `N - (# of cycles)`, (2) Applying `P` `K` times maps each node `x` along its own cycle by `K % cycleLength` in O(1), and (3) `P` is an even permutation iff `N - (# of cycles)` is even!'
      ],
      callout: 'Boyer-Moore Majority Generalization (> N / K): To find ALL elements appearing strictly more than `N / K` times in O(N·K) time and O(K) space, maintain at most `K - 1` `(candidate, count)` pairs; when a new element matches none and all `K - 1` slots are full, decrement ALL `K - 1` counts by 1 (canceling K distinct elements simultaneously!). Then verify the ≤ K - 1 survivors in a second pass.'
    },
    {
      heading: 'Kadane\'s DP Intuition & Maximum Subarray Variants',
      paragraphs: [
        'Kadane\'s Algorithm is literally 1D space-optimized Dynamic Programming where `dp[i]` = max subarray sum ENDING at index `i`: `dp[i] = max(A[i], dp[i - 1] + A[i])`.',
        'Key variants: (1) **Max Product Subarray**: because multiplying by a negative number flips sign, track BOTH `curMax` AND `curMin` ending at `i`! (2) **Circular Max Subarray**: either the best subarray does not wrap (`maxKadane`), OR it wraps around (`totalSum - minKadane`, unless all numbers are negative).'
      ]
    }
  ],
  'pattern-binary-search-answer': [
    {
      heading: 'Transforming Hard Optimization into Easy Feasibility (The Decision Flip)',
      paragraphs: [
        'Direct optimization ("Find the minimum possible maximum load across K machines") often feels impossible because you don\'t know how to partition greedily when the target cap is unknown. **Binary Search on Answer flips the question upside down**: instead of solving the optimization directly, fix a concrete guess `X` and ask the YES/NO decision question: *"Can I finish the job with max load ≤ X?"*',
        'Once `X` is fixed as a hard ceiling, partitioning becomes trivial: greedily pack items into the current machine until adding the next item would exceed `X`, then open a new machine! Check if `machinesUsed <= K`. Because `ok(X)` is monotonic (`False, False, …, True, True`), binary searching `X ∈ [lo, hi]` finds the exact optimum in just `log₂(hi - lo)` calls!'
      ],
      callout: 'Fractional / Average Maximization Trick (Dinkelbach): Need to choose a subset/path maximizing `sum(a_i) / sum(b_i)`? Notice `sum(a_i) / sum(b_i) >= X  <=>  sum(a_i - X · b_i) >= 0`! Binary search real `X` for 80–100 iterations, set each item\'s weight to `a_i - X · b_i`, and check if the maximum-weight subset/path has weight ≥ 0!'
    },
    {
      heading: 'K-th Smallest Value via Binary Search on Answer',
      paragraphs: [
        'Whenever a problem asks for the **K-th smallest** element in a huge implicit matrix/table (e.g., K-th smallest `A[i] + B[j]`, K-th smallest `i * j` in an N×M multiplication table where `N, M <= 10⁵`): binary search the answer value `mid` and count `count(elements <= mid)` in O(N) or O(N log N). The K-th smallest element is literally the FIRST `mid` where `count(<= mid) >= K`!'
      ]
    }
  ],
  'pattern-merge-intervals': [
    {
      heading: 'Why Event Sorting (Line Sweep) Unifies 1D Intervals and 2D Geometry',
      paragraphs: [
        'Rather than comparing every interval against every other interval in O(N²), **Line Sweep** imagines a vertical scanline sweeping from `x = -∞` to `+∞`. The system state ONLY changes at discrete critical coordinates (interval starts, interval ends, query points). Sorting all `2N` events takes O(N log N) and processing each event takes O(1) or O(log N)!',
        'In **2D Geometry**, Line Sweep with a Segment Tree solves **Union Area of N Axis-Aligned Rectangles** in O(N log N): each rectangle `(x1, y1, x2, y2)` creates two vertical events `(x1, +1, y1, y2)` and `(x2, -1, y1, y2)`. Between consecutive x-events `dx = x - prevX`, add `dx * totalCoveredYLength` (maintained by a Segment Tree over compressed Y-coordinates!).'
      ],
      callout: 'Golden Rule of Interval Sorting: Merging overlapping intervals or covering `[0, L]` -> sort by START ascending. Selecting maximum non-overlapping intervals -> sort by END ascending. Counting simultaneous overlaps -> split into `(L, +1)` and `(R, -1)` events!'
    },
    {
      heading: 'Offline Range Queries via Sweep Line + Fenwick Tree',
      paragraphs: [
        'Many hard 2D/range problems ("count distinct values in [L, R]", "count elements > K in [L, R]") become trivial with a Sweep Line! Example: sort queries by right endpoint `R`; sweep `i = 1..N`, updating `lastPos[A[i]]` in a Fenwick Tree (`add(prev, -1); add(i, +1);`), and answer each query `[L, R]` as `bit.rangeSum(L, R)` in O(log N)!'
      ]
    }
  ],
  'pattern-monotonic-stack-queue': [
    {
      heading: 'The Dominance Principle: Why Popped Elements Are Permanently Useless',
      paragraphs: [
        'Why is it 100% safe to permanently discard elements popped from a Monotonic Stack or Deque? Suppose we are scanning left-to-right for the **Nearest Smaller Element to the Left** and we arrive at `A[i]`. For any earlier index `j < i` with `A[j] >= A[i]`: `A[i]` is BOTH **closer** (further right) AND **smaller** than `A[j]`! Therefore, NO future element `k > i` will EVER pick `A[j]` over `A[i]` — `A[j]` is strictly dominated and can be discarded forever!',
        'Because each of the N elements is pushed onto the stack ONCE and popped AT MOST ONCE, the inner `while` loop executes at most N total pops across the entire outer `for` loop -> strictly O(N) worst-case time!'
      ],
      callout: 'Equal-Elements Tie-Breaking Rule (Avoid Double Counting!): When computing `sum(min(subarray))` or `sum(max(subarray))` over all subarrays, if `A = [3, 3]`, both 3s tie as the minimum of `[3, 3]`. Break ties asymmetrically: find Prev STRICTLY Smaller (`<`) on the left, and Next Smaller-or-Equal (`<=`) on the right. Every subarray then has a UNIQUE leftmost minimum!'
    },
    {
      heading: 'Monotonic Deque for Sliding Window Min/Max & DP Optimization',
      paragraphs: [
        'In a fixed window of size K, dominance works identically from the back of the deque (`pop_back` while `A[back] <= A[i]` for max), while window expiration removes indices from the front (`pop_front` if `front <= i - K`). This same 6-line deque turns `dp[i] = min_{i-K <= j < i} (dp[j] + C(j)) + D(i)` from `O(N·K)` down to pure `O(N)`!'
      ]
    }
  ],
  'pattern-top-k-two-heaps': [
    {
      heading: 'Exact Complexity Tradeoffs: Sorting vs Heap vs QuickSelect for Top-K',
      paragraphs: [
        'When asked for Top-K largest elements in an interview, compare all three approaches to show senior-level command: (1) Full Sort: `O(N log N)` time, O(1) space. (2) Min-Heap of size K: `O(N log K)` time, `O(K)` space — **optimal for unbounded streams** where N is unknown or doesn\'t fit in RAM! (3) QuickSelect (`std::nth_element`): `O(N)` expected time, O(1) space — fastest when the full array is already in memory and K is large.',
        'In **K-Way Merge**, keeping a Min-Heap of size K (one active head pointer per sorted list) extracts each of the N total elements in `O(log K)` -> `O(N log K)` total, far beating concatenating and sorting in `O(N log N)` when K << N.'
      ],
      callout: 'Two Heaps + Sum Tracking (Minimizing `sum |x - a_i|`): The point `x` minimizing `sum |x - a_i|` is ALWAYS the median! By tracking `sumLo` (sum of elements in Max-Heap `lo`) and `sumHi` (sum of elements in Min-Heap `hi`), you compute the exact minimum Manhattan cost in O(1): `(med * lo.size() - sumLo) + (sumHi - med * hi.size())`!'
    },
    {
      heading: 'Sliding Window Median (Two Heaps + Lazy Deletion)',
      paragraphs: [
        'To maintain the median of a sliding window of size K as elements enter AND leave, pair Two Heaps (`lo`, `hi`) with a `delayed[val]` hash map counting pending deletions (and track *logical* sizes `loSize`, `hiSize` separately from raw `.size()`), pruning dead elements whenever they surface at `.top()`. Every slide step runs in amortized `O(log K)`!'
      ]
    }
  ],
  'pattern-tree-dfs-rerooting': [
    {
      heading: 'In-Out (Rerooting) DP: Decomposing Every Node\'s View into Subtree + Outside',
      paragraphs: [
        'For any node `u` in an unrooted tree, rooting the tree arbitrarily at node `1` splits all other nodes relative to `u` into TWO disjoint pieces: (1) **`down[u]`** — everything INSIDE `u`\'s subtree (computed bottom-up in `dfs1`), and (2) **`up[u]`** — everything OUTSIDE `u`\'s subtree, i.e., reachable by going through `u`\'s parent `p` (computed top-down in `dfs2`).',
        'Combining `down[u]` and `up[u]` gives the exact answer as if `u` were the root! When computing `up[v]` for child `v` of `u`, `up[v]` combines `up[u]` with `down[sibling]` for ALL siblings of `v`. If the combine operator has an inverse (like `+`), `siblings = down[u] - contrib(v)` in O(1). If it has NO inverse (like `max`, `min`, or `product mod composite M`), precompute `pref[i]` and `suff[i]` across `u`\'s children list in O(deg(u)) — total across all nodes is `sum deg(u) = 2(N - 1) = O(N)`!'
      ],
      callout: 'Universal Rerooting Checklist: (1) Write `dfs1` for fixed root `1` first and verify it on sample cases. (2) Write `dfs2(u, p)` passing `up[u]` down to each child `v`. (3) Combine `down[u]` and `up[u]` to get `ans[u]`. Always O(N)!'
    },
    {
      heading: 'Tree Knapsack O(N²) Trick (Looks O(N³), Actually O(N²)!)',
      paragraphs: [
        'In Tree DP where you merge child knapsack arrays `dp[u][0..sz[u]]` and `dp[v][0..sz[v]]`, the nested loop `for i = 0..sz[u]: for j = 0..sz[v]:` looks like O(N³) — YET IT IS STRICTLY **O(N²)** across the entire tree! Proof: every inner iteration `(i, j)` corresponds to a pair of nodes `(x ∈ u_so_far, y ∈ v)` whose Lowest Common Ancestor is `u`. Since every pair of nodes has a UNIQUE LCA, each of the `N(N-1)/2` pairs is counted AT MOST ONCE!'
      ]
    }
  ],
  'pattern-bfs-shortest-state': [
    {
      heading: 'Implicit State-Space Graphs: Modeling Constraints as Extra Dimensions',
      paragraphs: [
        'Most BFS interview/CP problems don\'t give you an adjacency list — they give you a puzzle, a grid with keys/doors, or a set of transformations. The key insight is to define a **State Tuple** containing the MINIMUM information needed to know which moves are legal from here (e.g. `(row, col, keysMask)` or `(r, c, wallsBroken)`).',
        'Before coding, ALWAYS calculate `Total States = product of dimension sizes` and `Edges per State`. As long as `Total States × Edges ≤ 5×10⁶`, standard BFS (or 0-1 BFS) is guaranteed to find the exact minimum-step solution well within 1 second!'
      ],
      callout: 'Reverse-Graph Multi-Source BFS Trick: If a problem asks "from EVERY node u, find the shortest distance to the NEAREST special node (hospital/even-node/exit)", do NOT run N separate BFS calls! Reverse all directed edges and run ONE single Multi-Source BFS starting simultaneously from all special nodes!'
    },
    {
      heading: 'Bidirectional BFS & Meet-in-the-Middle Wavefronts',
      paragraphs: [
        'When both the Start state and Target state are uniquely known and the branching factor `b` is large (e.g., Word Ladder or 15-puzzle where `b^d` explodes), expand BFS from BOTH ends — always expanding the frontier with FEWER nodes! When the two frontiers touch, `distStart[u] + distEnd[u]` is the exact shortest path, slashing `b^d` down to `2 · b^(d/2)`!'
      ]
    }
  ],
  'pattern-dsu-offline': [
    {
      heading: 'Offline Thinking: Why Seeing All Queries Up Front Unlocks DSU',
      paragraphs: [
        'An **Online** algorithm must answer query `i` before reading query `i + 1`. An **Offline** algorithm reads ALL Q queries into memory first, giving you two superpowers: (1) **Time Reversal** — running queries backwards turns edge/vertex deletions into DSU insertions! (2) **Threshold Sorting** — sorting both edges and queries by weight/timestamp lets a single monotonic pointer feed edges into DSU without ever rolling back!',
        'What if a graph problem has BOTH insertions AND deletions of edges AND connectivity queries interleaved? Use **Divide & Conquer on Time + Rollback DSU**: each edge is alive during a time interval `[t_add, t_del]`, stored in a Segment Tree over time `[1..Q]`. DFS the time Segment Tree, uniting edges on entry and rolling back on exit -> answers ALL dynamic connectivity queries offline in `O((Q + E) log Q log N)`!'
      ],
      callout: 'Small-to-Large (Sack / DSU on Tree) Proof: Suppose every time you merge two sets A and B, you iterate over the SMALLER one and insert into the LARGER one. Every time an element `x` is moved, the size of `x`\'s set at least DOUBLES (`|new| >= 2 * |old|`). Since a set can double at most `log₂ N` times before reaching size N, every element is moved ≤ `log₂ N` times -> `O(N log N)` total moves!'
    },
    {
      heading: 'Implementing Small-to-Large Without Accidental O(N²) Copies',
      paragraphs: [
        'In C++, ALWAYS swap containers via `std::swap(a, b)` (which swaps 3 internal pointers in O(1)) — NEVER write `a = b` (which copies every element in O(N)!). In Python, `a, b = b, a` swaps references in O(1). Combine Small-to-Large with a global `maxFreq` / `dominantSum` per node to solve subtree mode/distinct queries in ~20 lines of code!'
      ]
    }
  ],
  'pattern-shortest-path-layered': [
    {
      heading: 'State-Space Dijkstra: Turning Constrained Shortest Paths into Layered Graphs',
      paragraphs: [
        'Whenever a shortest-path problem adds a small discrete resource or mode (K discount coupons, K edge skips, walking vs bus, fuel capacity C, even/odd path parity), visualize creating `K + 1` identical copies (layers) of the original graph stacked vertically. Moving inside layer `k` uses normal edges; consuming 1 resource jumps from layer `k` to layer `k + 1`!',
        'Crucially, you NEVER need to physically allocate `K + 1` copies of the adjacency list! Keep the original adjacency list `adj[u]`, store a 2D distance table `dist[u][k]`, and push `(d, u, k)` tuples into Dijkstra\'s priority queue. Because all weights are ≥ 0, Dijkstra settles `(u, k)` states in globally optimal order!'
      ],
      callout: 'Virtual Hub / Super-Node Trick: If all vertices sharing a property (e.g. same bus line, same color, or same grid row/column) can travel between each other at cost `W`, NEVER add O(N²) clique edges! Create ONE virtual hub node `H`, add `u -> H` (weight `W`) and `H -> u` (weight `0`). That models the entire clique with just `2N` edges!'
    },
    {
      heading: 'Forward + Reverse Dijkstra Meet-in-the-Middle Trick',
      paragraphs: [
        'For "shortest path from S to T that MUST use edge (u, v)" or "shortest path with 1 special edge modified", you often don\'t even need 2 layers: run Dijkstra ONCE from S on the forward graph (`distS[]`), ONCE from T on the reversed graph (`distT[]`), and then evaluate every candidate edge `(u, v, w)` in O(1) as `distS[u] + newWeight(u, v) + distT[v]`!'
      ]
    }
  ],
  'pattern-dp-knapsack-subsequence': [
    {
      heading: 'Why Loop Direction Controls 0/1 vs Unbounded & Combinations vs Permutations',
      paragraphs: [
        'In 1D space-optimized Knapsack `dp[w] = max(dp[w], dp[w - wt] + val)`: iterating `w` **BACKWARDS** (`W` down to `wt`) guarantees that `dp[w - wt]` still holds the value from the PREVIOUS row `i - 1` (item `i` used at most ONCE -> **0/1 Knapsack**). Iterating `w` **FORWARDS** (`wt` up to `W`) reads the ALREADY-UPDATED value from the CURRENT row `i` (item `i` can be reused unlimited times -> **Unbounded Knapsack**)!',
        'Similarly, in counting ways to make sum `S`: putting **items in the OUTER loop** enforces a fixed canonical order of items (e.g. all 1-coins, then 2-coins, then 5-coins -> counts **Combinations**). Putting **sum `s` in the OUTER loop** allows any coin to be appended last at every step -> counts **Permutations**!'
      ],
      callout: 'Value-Axis Swap Trick (AtCoder EDPC E): Standard 0/1 Knapsack is `O(N · W)`. When `W <= 10⁹` makes `dp[W]` impossible, check `sum(val_i)`: if `sum(val_i) <= 10⁵`, flip the axes! Let `dp[v]` = MINIMUM weight needed to achieve total value `v` -> runs in `O(N · sum(val))`!'
    },
    {
      heading: 'LIS in O(N log N) + Exact Sequence Reconstruction',
      paragraphs: [
        'Patience-sorting LIS maintains `tails[len]` = smallest ending value of an increasing subsequence of length `len + 1`. Note that `tails[]` itself is NOT always a valid subsequence — only its LENGTH is guaranteed! To reconstruct the ACTUAL LIS in O(N log N), store `tailsIdx[len]` (the array index of that tail) and `parent[i] = tailsIdx[pos - 1]` when placing `A[i]` at `pos`, then backtrack from `tailsIdx.back()`!'
      ]
    }
  ],
  'pattern-dp-grid-interval': [
    {
      heading: 'Why Interval DP Must Iterate by Length & The "Last Operation" Decomposition',
      paragraphs: [
        'In Interval DP (`dp[l][r]` = optimal answer for subarray `A[l..r]`), `dp[l][r]` depends on strictly SHORTER sub-intervals `[l, k]` and `[k+1, r]` (or `[l+1, r-1]`). Iterating `len = 2..N` in the outer loop guarantees that when computing ANY interval of length `len`, EVERY interval of length `< len` is already finalized!',
        'When a problem deletes elements from `[l, r]` (Burst Balloons, Zuma, Remove Boxes), choosing the FIRST element to delete couples the left and right sides because their neighbors suddenly touch! Instead, branch on the **LAST** element `k` to be deleted in `[l, r]`: until `k` is deleted, `k` acts as an impenetrable wall keeping `[l, k-1]` and `[k+1, r]` 100% independent!'
      ],
      callout: 'Circular Array Interval DP Trick: If the problem is on a CIRCLE (e.g., merging stones around a ring), duplicate the array `B = A + A` of length `2N`, run standard Interval DP on `B`, and take `min_{0 <= i < N} dp[i][i + N - 1]`!'
    },
    {
      heading: 'Multi-Agent Grid DP Synchronization (4D -> 3D State Compression)',
      paragraphs: [
        'When two robots/paths walk from `(0, 0)` to `(R-1, C-1)` collecting cherries (each cell counted once), a naive state is 4D `(r1, c1, r2, c2)` -> `O(N⁴)` TLE! Notice that if both robots move 1 step per turn, after `k` steps `r1 + c1 == r2 + c2 == k` ALWAYS holds! So `c1 = k - r1` and `c2 = k - r2` are uniquely determined — collapsing state to 3D `(k, r1, r2)` in `O(N³)`!'
      ]
    }
  ],
  'pattern-dp-bitmask-digit': [
    {
      heading: 'Bitmask DP Topology, SOS DP Intuition & Memory Tricks',
      paragraphs: [
        'Every transition in Bitmask DP flips a 0-bit to a 1-bit (`nextMask = mask | (1 << j)`), so `nextMask > mask` strictly! Therefore iterating `mask` from `0` to `(1 << N) - 1` is ALWAYS a valid bottom-up topological order without recursion.',
        'When `N = 20`, `2^20 ≈ 10⁶`, so `O(N · 2^N) ≈ 2×10⁷` passes easily while `O(N² · 2^N) ≈ 4×10⁸` is borderline. Look for symmetry reductions: in Bipartite Matching, `i = popcount(mask)` removes the `i` dimension completely; in Subset Partitioning, always force the lowest unset bit `first = __builtin_ctz(~mask)` to be included in the next group to avoid counting the same partition `K!` times!'
      ],
      callout: 'Digit DP Universal State Blueprint: `dfs(pos, tight, started, problemState)`. Remember: (1) `tight = true` only while every chosen digit matches the upper bound `R[pos]`. (2) `started = false` means we are still placing leading zeros (do NOT count leading zeros toward digit rules!). (3) Only memoize when `tight == false` (or include `tight` in memo and clear between `solve(R)` and `solve(L - 1)`).'
    },
    {
      heading: 'Solving `[L, R]` Range Queries in Digit DP for 10,000-Digit Strings',
      paragraphs: [
        'For huge string bounds `L` and `R` (e.g., `10¹⁰⁰⁰⁰`), subtracting 1 from `L` as a string is error-prone. Instead, compute `(solve(R) - solve(L) + MOD) % MOD` and add `+ 1` if `L` itself satisfies the property (checked in a 5-line linear pass over `L`!).'
      ]
    }
  ],
  'pattern-dp-sos-optimization': [
    {
      heading: 'Contribution Technique & Linearity of Expectation (CP\'s Ultimate Shortcut)',
      paragraphs: [
        'When a problem asks for the sum of `f(S)` over all `N²` subarrays or `2^N` subsets, computing `f(S)` for each `S` is too slow. **Swap the Order of Summation**: write `f(S) = sum_{e} indicator(e contributes to S)`, then `sum_S f(S) = sum_e (value(e) * count of S where e contributes)`!',
        'The exact same trick powers **Expected Value** problems via **Linearity of Expectation**: `E[X₁ + X₂ + … + X_n] = E[X₁] + E[X₂] + … + E[X_n]` — and remarkably, **this holds EVEN WHEN `X_i` ARE DEPENDENT!** Example: expected number of fixed points in a random permutation of N elements is `sum_{i=1}^N P(P[i] == i) = N * (1/N) = 1` in 1 second!'
      ],
      callout: 'DP Optimization Ladder: (1) Sum over contiguous window `[j-L, j]` -> Prefix Sum DP (`O(1)` transition). (2) Min/Max over sliding window `[j-L, j]` -> Monotonic Deque DP (`O(1)` amort.). (3) Min/Max over prefix of arbitrary keys -> Fenwick/SegTree DP (`O(log N)`). (4) Linear cost `min_j (m_j · x_i + b_j)` -> Convex Hull Trick / Li Chao Tree!'
    },
    {
      heading: 'Divide & Conquer DP Optimization & Knuth\'s Optimization (Overview)',
      paragraphs: [
        'When partitioning an array into `K` segments (`dp[k][i] = min_{j < i} (dp[k-1][j] + cost(j+1, i))`), naive time is `O(K · N²)`. If the optimal split point `opt[k][i]` is monotonic (`opt[k][i] <= opt[k][i+1]`, guaranteed when `cost` satisfies the Quadrangle Inequality), **Divide & Conquer DP** computes `mid = (l + r)/2` first, finds its best split `opt`, and recurses left with `[optL, opt]` and right with `[opt, optR]` -> dropping `O(K · N²)` straight down to **`O(K · N log N)`**!'
      ]
    }
  ],
  'pattern-meet-in-the-middle': [
    {
      heading: 'Why Splitting N in Half Turns Impossible 10¹² into Instant 10⁶',
      paragraphs: [
        'Exponential functions shrink quadratically when you halve the exponent: `2^40 = 1,099,511,627,776` (impossible in a human lifetime of 1s judge time), whereas `2^(40/2) = 2^20 = 1,048,576` (takes ~15 milliseconds in C++!).',
        'Meet in the Middle applies whenever a global objective `f(S)` splits **additively** (or invertibly, like XOR or matrix multiplication) across two halves: `f(S_left ∪ S_right) = combine(f(S_left), f(S_right))`. Enumerate Left independently (`L`), enumerate Right independently (`R`), sort `R`, and match each `x ∈ L` against `R` via Binary Search or Two Pointers!'
      ],
      callout: 'Bonus Speedup — Merge-Generating Sorted Halves: Instead of generating `2^(N/2)` sums and calling `std::sort` in `O(N · 2^(N/2))`, notice that adding element `a[i]` to an ALREADY-sorted list `S` creates a second sorted list `S + a[i]`. Merging them with `std::merge` builds the sorted list in pure `O(2^(N/2))` — removing the log factor completely!'
    },
    {
      heading: 'Beyond 1D Arrays: Grid Diagonal MITM & Bidirectional State Search',
      paragraphs: [
        'Meet in the Middle isn\'t limited to 1D arrays! On a `20 × 20` grid walking Right/Down from `(0, 0)` to `(19, 19)`, there are `C(38, 19) ≈ 3.5 × 10¹⁰` total paths (TLE!). Split every path at the **main anti-diagonal** `(r + c == N - 1)`: there are at most `2^19 = 524,288` paths from `(0, 0)` to the diagonal AND `2^19` paths from `(19, 19)` backwards to the diagonal -> combine at each diagonal cell via a hash map in `O(2^N)`!'
      ]
    }
  ],
  'pattern-sqrt-mo': [
    {
      heading: 'Balancing Two Costs at √N & Why Mo\'s Query Order Achieves O((N + Q)√N)',
      paragraphs: [
        'Every Square Root trick balances two competing costs `A · B` and `N / B` by setting block size `B = √N` so both equal `√N`. In **Mo\'s Algorithm**, we group queries by `L / B` (left block index) and sort by `R` within each block:',
        '- **Total `curR` movement**: Inside each of the `N / B` blocks, `R` moves monotonically across `[0..N-1]` -> at most `N` steps per block × `(N / B)` blocks = `O(N² / B)`.',
        '- **Total `curL` movement**: Between consecutive queries in the SAME block, `L` moves at most `B` steps -> `O(Q · B)` across all Q queries (plus `O(N)` crossing block boundaries).',
        'Setting `B = N / √Q` balances `N² / B == Q · B`, yielding the exact optimal complexity **`O(N · √Q)`** (or `O((N + Q)√N)` when `N ≈ Q`)!'
      ],
      callout: 'Heavy-Light Sqrt Casework (No Data Structures Needed!): Suppose you have sets/strings/degrees with `sum(size_i) <= M`. Call an object **Heavy** if `size > √M` and **Light** if `size <= √M`. There can be AT MOST `√M` Heavy objects! Handle Light objects by brute-force iteration (`<= √M` ops) and Heavy objects by precomputed lookup tables (`<= √M` tables) -> guaranteed `O(M √M)`!'
    },
    {
      heading: 'Mo\'s on Trees (Euler Tour Flattening) & Hilbert Curve Ordering',
      paragraphs: [
        'Mo\'s Algorithm even answers offline **tree path queries** (like "distinct colors on path `(u, v)`")! Record each node `u` TWICE in an Euler Tour (at `tin[u]` and `tout[u]`): every node appearing ONCE in `[tout[u], tin[v]]` lies on the exact `u -> v` path (plus `LCA(u, v)`), while nodes appearing TWICE cancel out via a toggle `vis[x] ^= 1`!'
      ]
    }
  ],
  'pattern-greedy-exchange': [
    {
      heading: 'Why Regret Greedy Works: Exchange Argument with Dynamic Undo',
      paragraphs: [
        'Standard greedy fails when an early item looks good now but later blocks a more valuable/shorter item. **Regret Greedy** solves this by maintaining an invariant over prefix `1..i`: *"We have selected the MAXIMUM possible number of items from `1..i`, and among all max-cardinality selections, ours has the MINIMUM total cost/duration (or MAXIMUM remaining health)!"*',
        'When processing item `i`: we optimistically take it. If the budget/deadline/health breaks, we must drop ONE item from our selected set to restore feasibility. Dropping the single most expensive (or most negative) item via a Heap restores feasibility in O(log N) while strictly preserving maximum cardinality AND optimal remaining headroom!'
      ],
      callout: 'Recognizing Regret Greedy in Contests: Whenever a problem asks to maximize COUNT of accepted tasks/potions/items under a running prefix constraint (`prefixSum >= 0` or `totalTime <= deadline_i`), AND `N <= 2×10⁵` rules out O(N²) DP, immediately think **Regret Greedy + Priority Queue**!'
    },
    {
      heading: 'Slope Trick Intuition (Convex Piecewise-Linear DP via Two Heaps)',
      paragraphs: [
        'Advanced Regret Greedy generalizes to the **Slope Trick**: when a DP function `f_i(x)` is convex and piecewise-linear with integer slopes (like "minimum cost to make array non-decreasing by ±1 operations"), store the slope-change breakpoints in a Max-Heap `L` (negative slopes) and Min-Heap `R` (positive slopes). Adding `|x - a|` simply pushes `a` into the heap and pops the top — reducing O(N²) DP to **O(N log N)** in 8 lines of code!'
      ]
    }
  ],
  'pattern-constructive-invariants': [
    {
      heading: 'A Systematic Playbook for Unstructured Ad-Hoc & Constructive Problems',
      paragraphs: [
        'When a Codeforces Div.2 B/C/D problem doesn\'t look like DP, Graphs, or Segment Trees, beginners freeze. Strong competitive programmers run a structured 4-step discovery loop:',
        '1. **Hunt for Invariants & Monovariants**: Compute `sum`, `sum % 2`, `alternating sum`, `XOR`, `GCD`, `min/max`, and `inversion parity` before and after ONE operation. Anything unchanged immediately gives a necessary condition (and often the exact answer!).',
        '2. **Work Backwards from the Goal**: Reversing the operation often reveals a unique forced last move (e.g., stamping a grid -> the last stamp must appear completely intact!).',
        '3. **Solve Extremes & Small Cases (`N = 1, 2, 3, 4`)**: Build base cases by hand and look for an inductive step `N -> N + 2` or a canonical pattern (checkerboard, alternating big/small, sorting + pairing extremes).',
        '4. **Prove Both Necessity & Sufficiency**: Never stop at a necessary bound `ans >= B`; explicitly construct a valid configuration that achieves `B`!'
      ],
      callout: 'Interactive Debugging Rule: In interactive problems, ALWAYS wrap your query in a single helper `ask(...)` that increments a `queriesUsed` counter, asserts `queriesUsed <= MAX_Q`, prints the query, and calls `cout << flush` (C++) / `sys.stdout.flush()` (Python). Never flush with `\\n` alone!'
    },
    {
      heading: 'Common Constructive Building Blocks',
      paragraphs: [
        'Keep these 5 constructive patterns in your pocket: (1) **Alternating High-Low** (`1, N, 2, N-1, …`) maximizes adjacent differences or creates distinct consecutive sums; (2) **Checkerboard `(r + c) % 2`** bipartitions any grid so no two same-colored cells touch; (3) **Powers of 2** (`1, 2, 4, 8, …`) form every integer via binary representation; (4) **Degree-1 Leaf Peeling** builds or decomposes trees from leaves inward; (5) **Swap-via-Buffer** uses a single opposite-type element to simulate arbitrary permutations.'
      ]
    }
  ]
};
