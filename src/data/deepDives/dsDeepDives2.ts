import { DeepDiveSection } from '../../types/content';

export const dsDeepDives2: Record<string, DeepDiveSection[]> = {
  'dsu': [
    {
      heading: 'Forest Representation, Inverse Ackermann α(N) & Why Both Heuristics Matter',
      paragraphs: [
        'DSU represents each disjoint set as a rooted tree stored in a single flat array `parent[]`, where the root satisfies `parent[r] == r`. Without heuristics, uniting trees blindly can build a chain of depth N -> O(N) per `find()`.',
        'Adding **Union by Size (or Rank)** alone guarantees tree height ≤ log₂(N) (because whenever a tree\'s height increases by 1, its size at least doubles!), giving O(log N) WORST-CASE per operation. Adding **Path Compression** alone gives O(log N) amortized. Combining BOTH achieves **O(α(N)) amortized**, where α(N) is the Inverse Ackermann function — growing so unimaginably slowly that α(10^{80}) ≤ 4! In practice, DSU operations behave as O(1).'
      ],
      callout: 'Critical Distinction: Path Compression mutates tree structure destructively, so you CANNOT undo a compressed `find()`. Whenever you need **Rollback DSU** (for Divide & Conquer on Time / dynamic edge deletion), turn OFF path compression and keep Union by Size — you get O(log N) find/unite AND O(1) rollback!'
    },
    {
      heading: 'Weighted/Parity DSU & Interval-Painting Jump Trick',
      paragraphs: [
        '**Weighted DSU** stores `weight[x]` = offset from `x` to `parent[x]`. During path compression (`int r = find(p); weight[x] += weight[p]; parent[x] = r;`), offsets sum cleanly along the path to the root! This solves online systems of difference constraints (`A[u] - A[v] = d`) and online bipartiteness checking (using XOR parity mod 2).',
        '**DSU Jump-Pointer Trick**: Suppose you paint ranges `[L, R]` of an array (each cell painted at most once, e.g., "find the next unpainted cell ≥ i"). Set `parent[i] = i`; when cell `i` is painted, call `parent[find(i)] = find(i + 1)`! Every painted cell is skipped in O(α(N)) forever — solving Q range-paint queries in O((N + Q) α(N)) without a Lazy Segment Tree!'
      ]
    }
  ],
  'fenwick-tree': [
    {
      heading: 'Exact Binary Geometry of Fenwick Trees (Why i & -i Works)',
      paragraphs: [
        'Every positive integer i can be written uniquely as a sum of distinct powers of 2. In a Fenwick Tree, `bit[i]` is responsible for the half-open interval `(i - LSB(i), i]`, where `LSB(i) = i & -i`. For example, `bit[12]` (1100₂, LSB = 4) stores the sum of `(8, 12] = [9..12]`; `bit[8]` (1000₂, LSB = 8) stores `[1..8]`.',
        'Why does `query(i)` walk `i -= i & -i`? Stripping the lowest set bit jumps directly from `12` to `8`, then `8` to `0`, partitioning `[1..12]` into disjoint ranges `[9..12] ∪ [1..8]`. Why does `update(i, delta)` walk `i += i & -i`? Adding the lowest set bit flips the lowest 1-bit to the next higher enclosing range that strictly contains index `i` (e.g., `9 (1001) -> 10 (1010) -> 12 (1100) -> 16 (10000)`). Both loops execute at most `⌊log₂ N⌋ + 1` iterations!'
      ],
      callout: 'Fenwick vs Segment Tree Decision Rule: If your operation is invertible (+, -, XOR) and you only need Point Update + Range Query (or Range Add + Point Query / Range Add + Range Sum), ALWAYS pick Fenwick Tree — it is 10 lines of code, uses 4× less memory, and runs 3–5× faster than a Segment Tree!'
    },
    {
      heading: 'O(N) Linear Build, Range-Add Range-Sum (2 BITs) & Binary Lifting',
      paragraphs: [
        'Instead of calling `add(i, a[i])` N times in O(N log N), you can build a Fenwick Tree in pure **O(N)**: copy `bit[i] = a[i]`, then for `i = 1..N`: `int p = i + (i & -i); if (p <= N) bit[p] += bit[i];` (each node pushes its sum once to its immediate parent!).',
        'For **Binary Lifting on BIT** (finding smallest `idx` with `prefixSum(idx) >= k`), notice that `bit[pos + 2^p]` ALREADY equals the exact sum of `(pos, pos + 2^p]` whenever `pos` is a multiple of `2^(p+1)`! Stepping from the highest power of 2 downward lets you binary search inside the BIT in ONE O(log N) pass instead of O(log² N).'
      ]
    }
  ],
  'segment-tree': [
    {
      heading: 'Interval Decomposition Proof: Why Every Query Visits ≤ 4 log₂ N Nodes',
      paragraphs: [
        'A Segment Tree recursively halves `[0, N-1]` into `[l, m]` and `[m+1, r]`, creating a binary tree of height `⌈log₂ N⌉` with at most `2N - 1` nodes (requiring `4N` array slots for 1-based `2v / 2v+1` heap indexing).',
        'Why is a range query `[ql, qr]` strictly O(log N) and NOT O(N)? At ANY depth level of the tree, at most TWO nodes can be partially overlapped by `[ql, qr]` (the node containing `ql` and the node containing `qr`). Every node strictly between them is completely covered and returns immediately in O(1) without recursing, and every node outside returns immediately. Since there are `log₂ N` levels and at most 2 partial nodes per level spawn 2 children each, total visited nodes ≤ `4 log₂ N`!'
      ],
      callout: 'Non-Trivial Monoid Nodes (Max Subarray Sum on [L, R]): A Segment Tree node doesn\'t have to store a single number! By storing `{totalSum, maxPrefix, maxSuffix, maxSubarray}` at each node, you can merge two halves in O(1) (`best = max(L.best, R.best, L.suff + R.pref)`), answering dynamic Maximum Subarray Sum queries in O(log N)!'
    },
    {
      heading: 'Lazy Propagation Invariant & Composition of Multiple Lazy Tags',
      paragraphs: [
        'The golden invariant of Lazy Propagation is: **`tree[v]` is ALWAYS up-to-date for node `v`, while `lazy[v]` holds pending updates that have ALREADY been applied to `tree[v]` and still need to be pushed to `v`\'s children.**',
        'When combining two types of range updates (e.g., Range Set `= x` AND Range Add `+ y`, or Range Multiply `* m` AND Range Add `+ a`), be careful about composition order! Represent every affine update as `x -> m·x + a`. Applying a new `(m2, a2)` on top of existing `(m1, a1)` yields `m2·(m1·x + a1) + a2 = (m1·m2)·x + (a1·m2 + a2)`. This single unified tag cleanly handles set (`m=0, a=v`), add (`m=1, a=v`), and multiply (`m=k, a=0`) without messy boolean flags!'
      ]
    }
  ],
  'sparse-table': [
    {
      heading: 'Idempotence vs Associativity & Why Sparse Table Beats SegTree on Static RMQ',
      paragraphs: [
        'Any associative binary operation `op(a, op(b, c)) == op(op(a, b), c)` can be queried on a Sparse Table in O(log N) by decomposing length `R - L + 1` into disjoint powers of 2 (similar to binary representation).',
        'However, when `op` is ALSO **idempotent** (`op(x, x) == x`, true for `min`, `max`, `gcd`, `&`, `|`), we don\'t need disjoint blocks! Two overlapping blocks of length `2^k` (where `2^k <= len < 2^{k+1}`) are guaranteed to cover `[L, R]` completely because `2^k + 2^k = 2^{k+1} > len`. Answering RMQ in TWO array lookups + ONE `min` instruction takes ~3 nanoseconds — beating Segment Tree by 10–20× when Q = 10⁷!'
      ],
      callout: 'CP Trick — O(1) LCA via Euler Tour + Sparse Table: Record the depth of every node visited during an Euler Tour (length 2N - 1, recording u on entry AND after each child returns). Then LCA(u, v) is literally the node of MINIMUM depth in `[first[u], first[v]]` — answered in O(1) via Sparse Table!'
    },
    {
      heading: 'GCD / AND / OR Subarray Trick (Only O(log MAXV) Distinct Values)',
      paragraphs: [
        'For any fixed left endpoint L, as R increases from L to N-1, `gcd(A[L..R])` (or `AND(A[L..R])`) is monotonically non-increasing, and EVERY time it strictly decreases, it drops by at least a factor of 2 (or clears at least one 1-bit).',
        'Therefore, for fixed L, there are AT MOST `log₂(MAXV) ≤ 30` distinct GCD/AND/OR values across ALL `N - L` right endpoints! Using a Sparse Table + Binary Search to jump to the next change point enumerates ALL distinct subarray GCDs/ANDs across the entire array in O(N log N log MAXV)!'
      ]
    }
  ],
  'graph-representations-traversals': [
    {
      heading: 'BFS Shortest-Path Proof, DFS Edge Classification & Stack Safety',
      paragraphs: [
        'Why does BFS ALWAYS find the shortest unweighted path? Proof by induction on queue invariant: at every instant, the queue contains vertices of distance `d` followed only by vertices of distance `d + 1`. Popping all distance-`d` nodes discovers every reachable distance-`(d+1)` node before any distance-`(d+2)` node is ever touched. Marking `dist[v]` when PUSHING (not popping) guarantees each vertex enters the queue at most once -> O(V + E).',
        'DFS on a directed graph partitions all edges into 4 structural types based on `(tin, tout)` intervals: **Tree edges** (discover new node), **Back edges** (to an active ancestor on the current recursion stack — proof of a cycle!), **Forward edges** (to a finished descendant), and **Cross edges** (between unrelated subtrees). A directed graph is a DAG iff DFS finds ZERO Back edges!'
      ],
      callout: '0-1 BFS Proof: A deque where 0-weight edges push to FRONT and 1-weight edges push to BACK maintains the exact same monotonicity invariant as BFS (all elements in the deque have distance `d` or `d + 1`), making it a specialized O(V + E) Dijkstra with zero heap overhead!'
    },
    {
      heading: 'Graph Modeling: Turning Non-Graph Problems into Graphs',
      paragraphs: [
        'In interviews and CP, the hardest step is often recognizing that a problem IS a graph problem in disguise: words differing by 1 letter (Word Ladder), grid cells with portals/keys (State-Space BFS), currency exchange rates (log-weights + Bellman-Ford for arbitrage), or equivalence equations (Bipartite 2-coloring / DSU). Always ask: "What is a state (vertex) and what is a single legal move (edge)?"'
      ]
    }
  ],
  'topological-scc': [
    {
      heading: 'Condensation DAG: Why SCC Reduces Every Directed Graph to a DAG',
      paragraphs: [
        'Dynamic Programming cannot run directly on graphs with cycles because states have circular dependencies. Strongly Connected Components solve this: if you contract every SCC into a single super-node, the resulting **Condensation Graph** is GUARANTEED to be a DAG (if two SCCs could reach each other, they would have been ONE single SCC!).',
        'Once contracted into a Condensation DAG, you can run O(V + E) Topological DP (longest path, max coins collected, reachability, minimum sources needed to reach all nodes = count of 0-indegree SCCs!).'
      ],
      callout: 'Tarjan\'s Low-Link Intuition: `low[u]` is the earliest discovery time (`tin`) reachable from u\'s DFS subtree using at most ONE back-edge to a node still on the active recursion stack. If `low[u] == tin[u]`, NO node in u\'s subtree can escape above u — so u is the exact head of an SCC!'
    },
    {
      heading: '2-SAT Reduction & Bridges / Biconnected Components',
      paragraphs: [
        '2-SAT solves boolean formulas `(x₁ ∨ y₁) ∧ (x₂ ∨ y₂) ∧ …` in linear O(V + E) time! Rewrite each clause `(a ∨ b)` as two logical implications: `¬a ⇒ b` AND `¬b ⇒ a`. Build a 2N-vertex directed graph (`2i` = true, `2i+1` = false) and run Tarjan\'s SCC. If `x` and `¬x` lie in the SAME SCC, `x ⇒ ¬x ⇒ x` is a contradiction (UNSAT). Otherwise, pick whichever of `x` or `¬x` appears LATER in topological order (smaller Tarjan SCC ID) — guaranteed valid assignment!',
        'In undirected graphs, Bridges (`low[v] > tin[u]`) partition the graph into **2-Edge-Connected Components** forming a **Bridge Tree**. Every path between two vertices MUST cross every bridge on their Bridge Tree path!'
      ]
    }
  ],
  'shortest-paths': [
    {
      heading: 'Why Dijkstra Fails on Negative Edges & Proof of Greedy Optimality',
      paragraphs: [
        'Dijkstra\'s invariant is: **every vertex popped from the Min-Heap (with `d == dist[u]`) ALREADY has its true globally shortest distance.** Proof by contradiction: suppose `u` is the first vertex popped with `dist[u] > trueDist(u)`. Take the true shortest path `S -> … -> x -> y -> … -> u`, where `x` is already settled and `y` is the first unsettled vertex. Then `dist[y] <= dist[x] + w(x, y) = trueDist(y)`. Because ALL edge weights are ≥ 0, `trueDist(y) <= trueDist(u) < dist[u]`, so `y` would have been popped BEFORE `u` — contradiction!',
        'Notice where non-negativity was essential: `trueDist(y) <= trueDist(u)`! With a negative edge later on the path from `y` to `u`, `trueDist(u)` could be SMALLER than `trueDist(y)`, breaking Dijkstra\'s invariant completely.'
      ],
      callout: 'Algorithm Selection Cheat Sheet: Unweighted -> BFS O(V+E); {0,1} weights -> 0-1 BFS O(V+E); DAG (any weights!) -> Topo DP O(V+E); Non-negative -> Dijkstra O((V+E) log V); Negative weights -> Bellman-Ford O(VE); All-Pairs V ≤ 500 -> Floyd-Warshall O(V³).'
    },
    {
      heading: 'Bellman-Ford, SPFA, Floyd-Warshall & Johnson\'s Algorithm',
      paragraphs: [
        'Bellman-Ford\'s DP state is `dp[k][v]` = shortest path from S to v using AT MOST `k` edges. Since any simple shortest path uses ≤ V - 1 edges, V - 1 full edge-relaxation rounds converge completely. Any vertex still relaxable on round V is affected by a negative cycle.',
        'Floyd-Warshall\'s DP state is `dp[k][i][j]` = shortest path from i to j using ONLY intermediate vertices from `{1..k}`. Dropping the `k` dimension in-place works cleanly ONLY because `k` is the OUTERMOST loop. Bonus: **Johnson\'s Algorithm** computes All-Pairs Shortest Paths on sparse graphs with negative edges in O(VE + V(V+E) log V) by running Bellman-Ford once from a super-source to compute potentials `h[v]`, reweighting edges to non-negative `w\'(u,v) = w(u,v) + h[u] - h[v] >= 0`, and then running Dijkstra from every vertex!'
      ]
    }
  ],
  'mst': [
    {
      heading: 'Cut Property & Cycle Property: Why Both Kruskal and Prim Are Always Optimal',
      paragraphs: [
        '**Cut Property**: Partition vertices V into any two non-empty sets `(S, V\\S)`. Let `e` be the strictly lightest edge crossing the cut. Proof that `e` MUST be in every MST: suppose an MST `T` omits `e`. Adding `e` to `T` creates a cycle that crosses the cut at least one other time via some edge `e\'` with `w(e\') > w(e)`. Swapping `e\'` out for `e` yields a strictly lighter spanning tree — contradiction!',
        'Kruskal\'s algorithm applies the Cut Property to the connected components of the current forest (the next lightest edge connecting two different components is the lightest edge crossing that component\'s cut). Prim\'s algorithm applies the Cut Property to `(visited, unvisited)`. Both are direct corollaries of the same theorem!'
      ],
      callout: 'Hidden MST Application — Minimax / Bottleneck Path: If a problem asks for a path from u to v minimizing the MAXIMUM edge weight on the path, you do NOT need modified Dijkstra for every query — the unique path between u and v inside ANY Minimum Spanning Tree is ALWAYS a Minimax path!'
    },
    {
      heading: 'Kruskal Reconstruction Tree (KRT) & Borůvka\'s Algorithm',
      paragraphs: [
        'In advanced CP, the **Kruskal Reconstruction Tree** creates a new internal node with value `w` whenever Kruskal merges two components via edge `(u, v, w)`, making the two component roots its children. In this 2N-1 node tree, the maximum edge weight on the minimax path between u and v is literally `val[LCA(u, v)]`, and all nodes reachable from u using edges `<= X` form a single contiguous Euler-Tour subtree!',
        '**Borůvka\'s Algorithm** finds the cheapest outgoing edge for EVERY component simultaneously in O(E) and merges all of them in one round. Each round halves the number of components -> at most `log₂ V` rounds = O(E log V), great for implicit graphs (like XOR MST with a Bitwise Trie!).'
      ]
    }
  ],
  'network-flow': [
    {
      heading: 'Max-Flow Min-Cut Duality & Residual Graph Intuition',
      paragraphs: [
        'Why can\'t we just greedily push flow along arbitrary S->T paths without reverse edges? Because a bad early path can clog a shared middle edge and block two better paths! Residual back-edges (`cap(v, u) += f`) let a future augmenting path push flow BACKWARDS along `(v, u)`, effectively canceling the earlier flow and rerouting it cleanly.',
        'By the **Max-Flow Min-Cut Theorem**, when no augmenting path remains in the residual graph, let `S_set` = all vertices still reachable from S via edges with `cap > 0`, and `T_set = V \\ S_set`. Every original edge from `S_set` to `T_set` is 100% saturated, and every edge from `T_set` to `S_set` carries 0 flow — proving total flow == capacity of the cut `(S_set, T_set)`, which is the global minimum cut!'
      ],
      callout: 'Modeling Min-Cut / Project Selection Problems: Whenever you must assign each item to Choice A (S-side) or Choice B (T-side) with individual costs and pairwise "if u is in S and v is in T, pay penalty p" constraints, add edge `u -> v` with capacity `p` (or `INF` if forbidden) and run Dinic\'s Min-Cut!'
    },
    {
      heading: 'Why Dinic\'s Algorithm is O(V²E) and O(E√V) on Bipartite Graphs',
      paragraphs: [
        'In Dinic\'s algorithm, each BFS phase builds a shortest-path Level Graph, and DFS pushes a **Blocking Flow** (saturating at least one edge on every shortest path). Therefore, after every phase, the shortest distance `level[T]` STRICTLY increases by at least 1 -> at most `V - 1` phases! With the current-arc pointer `ptr[u]`, dead-end edges are never scanned twice in the same phase, bounding each phase to O(V·E) -> O(V²E) total.',
        'On Bipartite Matching (all capacities = 1), after `√V` phases, every remaining augmenting path has length `> √V`, and since paths are vertex-disjoint, at most `V / √V = √V` units of flow can remain -> at most `2√V` phases × O(E) = **O(E√V)**!'
      ]
    }
  ],
  'sorting-searching': [
    {
      heading: 'Information-Theoretic Ω(N log N) Lower Bound & Stability Explained',
      paragraphs: [
        'Why can NO comparison-based sort beat O(N log N) in the worst case? There are `N!` possible permutations of N distinct elements. Each comparison (`a < b`) yields 1 bit of information (True/False), splitting the remaining valid permutations into at most 2 halves. Therefore the decision tree must have at least `N!` leaves, requiring height ≥ `log₂(N!) = Θ(N log N)` by Stirling\'s approximation!',
        'A sort is **Stable** if equal keys preserve their original relative order. Stability is critical when sorting multi-key records (e.g., sort by name first, then stably sort by department -> names stay alphabetical inside each department!). Merge Sort, Timsort, and Insertion Sort are stable; Quick Sort and Heap Sort are unstable.'
      ],
      callout: 'Binary Search Bug-Elimination Rule: NEVER write `while (lo <= hi)` with messy `ans = mid` unless needed. Pick ONE invariant: for First True (`F…F T…T`), use `mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid; else lo = mid + 1;`. For Last True (`T…T F…F`), use `mid = lo + (hi - lo + 1) / 2; if (ok(mid)) lo = mid; else hi = mid - 1;`. Both terminate cleanly at `lo == hi` with ZERO infinite loops!'
    },
    {
      heading: 'Radix Sort, QuickSelect O(N) & Ternary Search on Unimodal Functions',
      paragraphs: [
        'Non-comparison sorts bypass Ω(N log N) by inspecting integer bits directly: **Base-256 Radix Sort** sorts 32-bit integers in 4 linear Counting-Sort passes -> O(4·N). **QuickSelect** (`std::nth_element` in C++) finds the k-th smallest element in O(N) expected time by recursing into ONLY the side containing index k (geometric series `N + N/2 + N/4 + … = 2N`).',
        '**Ternary Search** finds the minimum/maximum of a unimodal function `f(x)` (strictly decreasing then strictly increasing). Split `[l, r]` into thirds `m1, m2`: if `f(m1) < f(m2)`, the minimum CANNOT lie in `[m2, r]`, so set `r = m2` (shrinking interval by 1/3 each step -> 100 iterations reaches 10⁻¹⁸ precision!). On integers, prefer Binary Search on the discrete derivative `f(mid) < f(mid + 1)`.'
      ]
    }
  ],
  'recursion-backtracking': [
    {
      heading: 'State-Space Trees, Call-Stack Frames & Pruning Strategies',
      paragraphs: [
        'Every Backtracking algorithm implicitly traverses a State-Space Tree where each node is a partial assignment and each edge is a decision. Without pruning, the tree size is exponential (`2^N` subsets or `N!` permutations). The difference between TLE and 5 ms AC is **Pruning** — cutting dead branches as close to the root as possible.',
        'Four universal pruning weapons: (1) **Feasibility Pruning** (stop immediately when current cost/sum already violates a constraint), (2) **Optimality / Branch-and-Bound Pruning** (stop when `currentCost + lowerBound(remaining) >= bestSoFar`), (3) **Symmetry Breaking** (sort candidates, skip equal duplicates at the same depth via `i > start && a[i] == a[i-1]`), and (4) **Fail-First Variable Ordering** (in Sudoku / Graph Coloring, always branch on the cell with the FEWEST valid options first!).'
      ],
      callout: 'Divide & Conquer vs Dynamic Programming: Both break problems into smaller subproblems. Divide & Conquer (Merge Sort, Quick Sort, Closest Pair) splits into DISJOINT subproblems that do not repeat; Dynamic Programming is used when subproblems OVERLAP and would be recomputed exponentially.'
    },
    {
      heading: 'Mastering Mutability vs Immutability in Backtracking',
      paragraphs: [
        'Passing copies of arrays/sets into recursive calls multiplies your time complexity by O(N) at EVERY node of the recursion tree. Always maintain ONE shared mutable state (`path`, `used[]`, `board[][]`), apply the choice before recursing, and undo it identically right after returning. Only copy `path` at a leaf when recording a completed valid solution.'
      ]
    }
  ],
  'greedy': [
    {
      heading: 'How to Know When Greedy Works vs When You Need DP',
      paragraphs: [
        'A Greedy algorithm is valid ONLY when the problem satisfies two properties: (1) **Optimal Substructure** (an optimal solution contains optimal solutions to subproblems) AND (2) **Greedy-Choice Property** (there ALWAYS exists a globally optimal solution that starts with the locally greedy choice). Dynamic Programming needs ONLY Optimal Substructure.',
        'Example: Coin Change with US coins `{1, 5, 10, 25}` is greedy, but with `{1, 3, 4}` for target `6`, greedy picks `4 + 1 + 1` (3 coins) while optimal is `3 + 3` (2 coins)! Never trust intuition alone — ALWAYS try to construct a 3-element counterexample, OR prove correctness via an Exchange Argument.'
      ],
      callout: 'The Exchange Argument Recipe (3 Lines): (1) Suppose an optimal solution OPT differs from Greedy at the first position where they disagree. (2) Swap OPT\'s choice with Greedy\'s choice (or swap two adjacent inverted items A, B in OPT). (3) Prove algebraically that the swap stays feasible and NEVER worsens the objective. Repeat until OPT == Greedy!'
    },
    {
      heading: 'Classic Greedy Archetypes You Must Memorize',
      paragraphs: [
        '1. **Interval Scheduling** (max disjoint intervals): sort by earliest END time. 2. **Interval Partitioning** (min rooms): sort by START time + Min-Heap of end times (or Line Sweep). 3. **Interval Covering** (min segments to cover [0, L]): sort by START, greedily pick max END reachable from `curReach`. 4. **Huffman Optimal Prefix Code**: repeatedly merge the two smallest frequencies using a Min-Heap. 5. **Minimum Lateness / Weighted Completion**: derive exact comparator via adjacent-pair Exchange Argument (`a.t * b.w < b.t * a.w`).'
      ]
    }
  ],
  'dynamic-programming': [
    {
      heading: 'The 5-Step Universal DP Framework (Never Get Stuck on DP Again)',
      paragraphs: [
        'Every DP problem — from Fibonacci to Div.1 E — is solved by the exact same 5-step engineering discipline:',
        '1. **State Definition**: Write ONE crystal-clear sentence: "`dp[i][s]` = optimal value / number of ways considering items `0..i-1` with remaining state `s`." Include ONLY the information needed to make future decisions legally (Markov property!).',
        '2. **Base Cases**: Set trivial states (`dp[0][0] = 1` for counting, `0` for min/max, `+INF`/`-INF` for impossible states).',
        '3. **Transitions**: Express `dp[state]` in terms of strictly smaller states (Pull DP: "how can I arrive at `state`?") OR push from `state` to future states (Push DP: "where can `state` go next?").',
        '4. **Evaluation Order (DAG)**: Ensure every dependency is computed BEFORE it is read (or use Top-Down Memoization to let recursion discover the order automatically).',
        '5. **Answer Extraction & Space Optimization**: Check whether the answer is `dp[N][W]` or `max/sum` over a whole row, and drop dimension `i` to a rolling array if `i` only reads `i - 1`.'
      ],
      callout: 'Pull DP vs Push DP: Pull DP (`dp[i] = min(dp[i-1], dp[i-2])`) is great for optimization with Prefix Sums/Monotonic Queues. Push DP (`dp[i + jump] += dp[i]`) is often WAY cleaner for probability/expected-value DP and forward state transitions!'
    },
    {
      heading: 'Reconstructing the Actual Optimal Solution (Not Just the Value)',
      paragraphs: [
        'Interviews and CP frequently ask for the ACTUAL chosen items/path, not just the optimal score. Never store full vectors inside `dp[i][j]` (that blows up memory and time by O(N)!). Instead, store a lightweight `parent[i][j]` choice indicator (e.g., `0` = skipped, `1` = took) or simply walk backwards from `(N, W)` comparing `dp[i][w]` against its candidate predecessors in O(N)!'
      ]
    }
  ],
  'string-algorithms': [
    {
      heading: 'Why KMP & Z-Algorithm Are Strictly O(N) (Amortized Potential Proof)',
      paragraphs: [
        'The inner `while (j > 0 && s[i] != s[j]) j = pi[j - 1];` loop inside KMP looks quadratic at first glance. Why is it strictly O(N) across the ENTIRE string? Track the potential `j`: in each outer iteration `i = 1..N-1`, `j` increases by AT MOST 1 (`if (s[i] == s[j]) j++`). Every iteration of the inner `while` loop strictly DECREASES `j` by at least 1, and `j` can never drop below 0! Therefore the `while` loop executes AT MOST N times in total across the entire algorithm!',
        'KMP\'s `pi[]` also solves **String Periodicity** in O(1): `p = N - pi[N - 1]` is the shortest period of string `s` (and `s` is an exact repetition of `s[0..p-1]` iff `N % p == 0`).'
      ],
      callout: 'Rolling Hash Birthday Paradox Math: With a single 32-bit modulo `M ≈ 10⁹`, comparing 10⁵ substrings gives `10¹⁰ / 2` pairs -> collision probability ≈ `1 - e^(-10¹⁰ / 2·10⁹) ≈ 99.3%` (guaranteed WA!). Using **Double Hashing** (two independent primes `M₁, M₂ ≈ 10⁹`) makes effective modulus `M₁ · M₂ ≈ 10¹⁸`, reducing collision probability to `< 10⁻⁸`!'
    },
    {
      heading: 'Manacher\'s Palindromes & Suffix Array + LCP Power',
      paragraphs: [
        'Manacher\'s Algorithm maintains the rightmost palindrome `[l, r]` found so far. For any center `i <= r`, its mirror `mirror = l + r - i` ALREADY tells us the minimum guaranteed palindrome radius at `i`: `min(r - i, p[mirror])`! Expanding only beyond `r` increases `r` monotonically at most N times -> O(N) total!',
        '**Suffix Array** (`sa[]`) sorts all N suffixes of `s` lexicographically in O(N log N). Combined with Kasai\'s O(N) **LCP array** (`lcp[i] = LCP(sa[i], sa[i+1])`), it solves: (1) Pattern search in O(|P| log N) via binary search on `sa`, (2) Count of ALL distinct substrings = `N(N+1)/2 - sum(lcp)`, and (3) Longest Repeated Substring = `max(lcp)`!'
      ]
    }
  ],
  'computational-geometry': [
    {
      heading: 'Exact Integer Geometry: Cross Product, Dot Product & Avoiding Floating-Point WA',
      paragraphs: [
        'Floating-point numbers (`double`) suffer from rounding errors around `10⁻¹⁵` that cause catastrophic Wrong Answers on collinear points, vertical lines (`dx == 0` division by zero), and boundary intersections. The #1 rule of Computational Geometry: **stay in exact 64-bit integers (`long long` / `__int128`) as long as humanly possible!**',
        'Two vector products replace 99% of trigonometry: (1) **Dot Product** `A · B = Ax·Bx + Ay·By = |A||B| cos θ` (`> 0` acute angle, `== 0` perpendicular, `< 0` obtuse), and (2) **2D Cross Product** `A × B = Ax·By - Ay·Bx = |A||B| sin θ` (`> 0` B is counter-clockwise from A, `== 0` collinear, `< 0` clockwise, and `|A × B|` equals the exact area of the parallelogram spanned by A and B — twice the triangle area!).'
      ],
      callout: 'Game Theory Golden Rule (Sprague-Grundy): Every impartial 2-player finite acyclic game is 100% isomorphic to a single Nim pile of size `G(state) = mex{G(next)}`. Whenever a game consists of independent subgames played simultaneously, NEVER compute a product state space — just XOR the individual Grundy numbers!'
    },
    {
      heading: 'Andrew\'s Monotone Chain & Sprague-Grundy Proof Intuition',
      paragraphs: [
        'In Andrew\'s Monotone Chain, sorting points by `(x, y)` ensures we sweep strictly left-to-right for the lower hull and right-to-left for the upper hull. Whenever the last three points `(O, A, B)` make a clockwise or collinear turn (`cross(O, A, B) <= 0`), point `A` lies inside or on the boundary of triangle `OB` and can NEVER be a strict convex hull vertex — so popping `A` is 100% safe and each point is pushed/popped at most twice -> O(N log N).',
        'In Nim, why is `XOR == 0` a losing state (P-position) and `XOR != 0` a winning state (N-position)? (1) Terminal state `[0, 0, …]` has `XOR == 0`. (2) From `XOR == 0`, reducing ANY single pile MUST change at least one bit -> `XOR != 0`. (3) From `XOR = X != 0`, let `b` be the MSB of `X`; at least one pile `p` has bit `b` set, so `p ^ X < p` strictly — reducing `p` to `p ^ X` sets the new XOR back to `0`!'
      ]
    }
  ]
};
