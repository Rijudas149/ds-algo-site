import { PatternWalkthrough } from '../../types/content';

export const patternWalkthroughs2: Record<string, PatternWalkthrough> = {
  'pattern-dsu-offline': {
    problemTitle: 'Count Disconnected Pairs After Deleting Bridges One by One',
    bruteForce: {
      title: 'Brute Force — Rebuild Graph & Run DFS After Every Edge Deletion',
      explanation:
        'After removing each of M edges, run an O(V + E) DFS over the remaining graph to find component sizes and count disconnected pairs. Total time O(M · (V + M)) -> TLE at 10⁵.',
      timeComplexity: 'O(M · (N + M))',
      spaceComplexity: 'O(N + M)',
      pseudocode: `for each deleted edge i = 1..M:
    remove edge i from graph
    find all component sizes via DFS
    ans[i] = N*(N-1)/2 - sum(sz*(sz-1)/2)`,
      cpp: `// O(M * (N + M)): re-run DFS after each deletion
long long disconnectedPairs(int n, const vector<pair<int,int>>& activeEdges) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : activeEdges) { adj[u].push_back(v); adj[v].push_back(u); }
    vector<bool> vis(n + 1, false);
    long long connected = 0;
    for (int i = 1; i <= n; ++i) if (!vis[i]) {
        long long sz = 0; queue<int> q; vis[i] = true; q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop(); sz++;
            for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
        }
        connected += sz * (sz - 1) / 2;
    }
    return 1LL * n * (n - 1) / 2 - connected;
}`,
      python: `def disconnected_pairs(n: int, active_edges: list[tuple[int, int]]) -> int:
    adj = [[] for _ in range(n + 1)]
    for u, v in active_edges:
        adj[u].append(v); adj[v].append(u)
    vis = [False] * (n + 1)
    connected = 0
    for i in range(1, n + 1):
        if not vis[i]:
            st = [i]; vis[i] = True; sz = 0
            while st:
                u = st.pop(); sz += 1
                for v in adj[u]:
                    if not vis[v]: vis[v] = True; st.append(v)
            connected += sz * (sz - 1) // 2
    return n * (n - 1) // 2 - connected`,
    },
    improved: {
      title: 'Improved — Offline Reverse-Time DSU (Deletions Become Insertions!)',
      explanation:
        'Start at the END (0 bridges -> N*(N-1)/2 disconnected pairs). Walk backwards from M down to 1: record the current answer, then ADD bridge i via DSU. Whenever two different components of sizes s1, s2 merge, disconnected pairs drop by s1 * s2 in O(α(N))!',
      timeComplexity: 'O((N + M) · α(N))',
      spaceComplexity: 'O(N + M)',
      pseudocode: `cur = N * (N - 1) / 2
for i = M - 1 down to 0:
    ans[i] = cur
    rx = dsu.find(u[i]), ry = dsu.find(v[i])
    if rx != ry:
        cur -= sz[rx] * sz[ry]
        dsu.unite(rx, ry)
return ans`,
      cpp: `vector<long long> decayedBridgesOptimal(int n, const vector<pair<int,int>>& edges) {
    int m = edges.size();
    vector<int> p(n + 1), sz(n + 1, 1); iota(p.begin(), p.end(), 0);
    function<int(int)> find = [&](int x) { return p[x] == x ? x : p[x] = find(p[x]); };
    vector<long long> ans(m);
    long long cur = 1LL * n * (n - 1) / 2;
    for (int i = m - 1; i >= 0; --i) {
        ans[i] = cur;
        int rx = find(edges[i].first), ry = find(edges[i].second);
        if (rx != ry) {
            cur -= 1LL * sz[rx] * sz[ry];
            if (sz[rx] < sz[ry]) swap(rx, ry);
            p[ry] = rx; sz[rx] += sz[ry];
        }
    }
    return ans;
}`,
      python: `def decayed_bridges_optimal(n: int, edges: list[tuple[int, int]]) -> list[int]:
    m = len(edges)
    p = list(range(n + 1)); sz = [1] * (n + 1)
    def find(x: int) -> int:
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    ans = [0] * m
    cur = n * (n - 1) // 2
    for i in range(m - 1, -1, -1):
        ans[i] = cur
        rx, ry = find(edges[i][0]), find(edges[i][1])
        if rx != ry:
            cur -= sz[rx] * sz[ry]
            if sz[rx] < sz[ry]: rx, ry = ry, rx
            p[ry] = rx; sz[rx] += sz[ry]
    return ans`,
    },
    classicQuestions: [
      { subpattern: 'Reverse-Time DSU', question: 'Decayed Bridges (ABC120 D), Destroying Array (CF 722C)', idea: 'Reverse query order so deletions/splits become DSU merges.' },
      { subpattern: 'Offline Threshold Sort', question: 'Reachable Pairs with Edge Weights <= W_q', idea: 'Sort edges & queries by W; advance edge pointer uniting w <= W_q.' },
      { subpattern: 'Small-to-Large (DSU on Tree)', question: 'Distinct Colors / Mode in Every Subtree (CF 600E)', idea: 'Swap pointers so smaller set always merges into larger set -> O(N log N).' },
      { subpattern: 'Rollback DSU', question: 'Dynamic Graph Connectivity with Interleaved Add & Delete', idea: 'Segment Tree over time intervals + Union-by-Size Rollback DSU.' },
    ],
  },
  'pattern-shortest-path-layered': {
    problemTitle: 'Shortest Path from 1 to N with 1 Half-Price Discount Coupon',
    bruteForce: {
      title: 'Brute Force — Try Halving Each Edge Independently & Run Dijkstra',
      explanation:
        'Pick each of the E edges one by one, temporarily halve its weight, and run a full Dijkstra from 1 to N. Takes O(E · (V + E) log V) -> TLE at E = 2 × 10⁵.',
      timeComplexity: 'O(E · (V + E) log V)',
      spaceComplexity: 'O(V + E)',
      pseudocode: `best = INF
for each edge e in graph:
    e.w /= 2
    best = min(best, dijkstra(1, N))
    restore e.w
return best`,
      cpp: `// O(E * (V + E) log V): run Dijkstra once per candidate halved edge
long long couponBrute(int n, vector<tuple<int,int,long long>>& edges) {
    long long best = 4e18;
    for (int i = 0; i < (int)edges.size(); ++i) {
        auto [eu, ev, ew] = edges[i];
        vector<vector<pair<int,long long>>> adj(n + 1);
        for (int j = 0; j < (int)edges.size(); ++j) {
            auto [u, v, w] = edges[j];
            adj[u].push_back({v, j == i ? w / 2 : w});
        }
        // run standard Dijkstra(1 -> n) and update best
    }
    return best;
}`,
      python: `# O(E * (V + E) log V): try halving every edge e and running full Dijkstra
def coupon_brute(n: int, edges: list[tuple[int, int, int]], run_dijkstra) -> int:
    best = 10**18
    for i in range(len(edges)):
        adj = [[] for _ in range(n + 1)]
        for j, (u, v, w) in enumerate(edges):
            adj[u].append((v, w // 2 if j == i else w))
        best = min(best, run_dijkstra(n, 1, n, adj))
    return best`,
    },
    improved: {
      title: 'Improved — 2-Layer State-Space Dijkstra (dist[u][0] & dist[u][1])',
      explanation:
        'Encode coupon status into the vertex state: `(u, 0)` = coupon unused, `(u, 1)` = coupon already used. Every edge `(u -> v, w)` transitions `(u, 0)->(v, 0)` with cost `w`, `(u, 0)->(v, 1)` with cost `w/2`, and `(u, 1)->(v, 1)` with cost `w`. ONE Dijkstra solves all edges simultaneously!',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V + E)',
      pseudocode: `dist[1..N][0..1] = INF; dist[1][0] = 0
pq = [(0, 1, 0)]
while pq not empty:
    (d, u, used) = pq.pop()
    if d > dist[u][used]: continue
    for (v, w) in adj[u]:
        relax(v, used, d + w)
        if used == 0: relax(v, 1, d + w / 2)
return min(dist[N][0], dist[N][1])`,
      cpp: `long long couponOptimal(int n, const vector<vector<pair<int,long long>>>& adj) {
    const long long INF = 4e18;
    vector<array<long long, 2>> dist(n + 1, {INF, INF});
    priority_queue<tuple<long long,int,int>, vector<tuple<long long,int,int>>, greater<>> pq;
    dist[1][0] = 0; pq.push({0, 1, 0});
    while (!pq.empty()) {
        auto [d, u, used] = pq.top(); pq.pop();
        if (d > dist[u][used]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v][used]) { dist[v][used] = d + w; pq.push({d + w, v, used}); }
            if (!used && d + w / 2 < dist[v][1]) { dist[v][1] = d + w / 2; pq.push({d + w / 2, v, 1}); }
        }
    }
    return min(dist[n][0], dist[n][1]);
}`,
      python: `import heapq

def coupon_optimal(n: int, adj: list[list[tuple[int, int]]]) -> int:
    INF = 10**18
    dist = [[INF, INF] for _ in range(n + 1)]
    dist[1][0] = 0
    pq = [(0, 1, 0)]
    while pq:
        d, u, used = heapq.heappop(pq)
        if d > dist[u][used]: continue
        for v, w in adj[u]:
            if d + w < dist[v][used]:
                dist[v][used] = d + w; heapq.heappush(pq, (d + w, v, used))
            if used == 0 and d + w // 2 < dist[v][1]:
                dist[v][1] = d + w // 2; heapq.heappush(pq, (d + w // 2, v, 1))
    return min(dist[n])`,
    },
    classicQuestions: [
      { subpattern: 'K Coupons / Skips', question: 'Flight Discount (K Free/Half Edges) & Minimum Path (CF 1473E)', idea: 'State `(u, k)` jumps layer on coupon usage.' },
      { subpattern: 'Forward + Reverse Layers', question: 'Moving Both Hands (CF 1725M)', idea: 'Layer 0 walks original edges; switch once to Layer 1 walking reversed edges.' },
      { subpattern: 'Resource State', question: 'Shortest Path with Fuel Tank Capacity / Two Currencies (ABC164 E)', idea: 'State `(city, remainingFuel)` with refuel self-loops.' },
      { subpattern: 'Parity / Mode Switch', question: 'Shortest Even-Length Path & Walk vs Bus Transfer', idea: '2-layer state `(u, parity)` or `(u, mode)`.' },
    ],
  },
  'pattern-dp-knapsack-subsequence': {
    problemTitle: '0/1 Knapsack — Maximize Value Within Weight Capacity W',
    bruteForce: {
      title: 'Brute Force — Recursive Take / Skip All 2^N Subsets',
      explanation:
        'For each item i, recursively branch into skipping item i or taking item i (if weight fits). Explores up to 2^N subsets -> TLE for N > 25.',
      timeComplexity: 'O(2^N)',
      spaceComplexity: 'O(N) recursion stack',
      pseudocode: `function solve(i, remW):
    if i == N: return 0
    best = solve(i + 1, remW)
    if wt[i] <= remW:
        best = max(best, val[i] + solve(i + 1, remW - wt[i]))
    return best`,
      cpp: `long long knapBrute(int i, int remW, const vector<int>& wt, const vector<long long>& val) {
    if (i == (int)wt.size()) return 0;
    long long res = knapBrute(i + 1, remW, wt, val);
    if (wt[i] <= remW) res = max(res, val[i] + knapBrute(i + 1, remW - wt[i], wt, val));
    return res;
}`,
      python: `def knap_brute(i: int, rem_w: int, wt: list[int], val: list[int]) -> int:
    if i == len(wt): return 0
    res = knap_brute(i + 1, rem_w, wt, val)
    if wt[i] <= rem_w:
        res = max(res, val[i] + knap_brute(i + 1, rem_w - wt[i], wt, val))
    return res`,
    },
    improved: {
      title: 'Improved — 1D Space-Optimized Tabulation (Backward Weight Loop)',
      explanation:
        'Cache subproblem `(i, w)` into a 1D array `dp[w]`. Iterating `w` from `W` down to `wt[i]` guarantees each item is used at most once while shrinking space from O(N·W) to O(W)!',
      timeComplexity: 'O(N · W)',
      spaceComplexity: 'O(W)',
      pseudocode: `dp[0..W] = 0
for i = 0 to N - 1:
    for w = W down to wt[i]:
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])
return dp[W]`,
      cpp: `long long knapOptimal(int W, const vector<int>& wt, const vector<long long>& val) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); ++i)
        for (int w = W; w >= wt[i]; --w)
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}`,
      python: `def knap_optimal(W: int, wt: list[int], val: list[int]) -> int:
    dp = [0] * (W + 1)
    for w_i, v_i in zip(wt, val):
        for w in range(W, w_i - 1, -1):
            if dp[w - w_i] + v_i > dp[w]:
                dp[w] = dp[w - w_i] + v_i
    return dp[W]`,
    },
    classicQuestions: [
      { subpattern: '0/1 & Subset Sum', question: 'Partition Equal Subset Sum, Target Sum, Checkout Assistant (CF 19B)', idea: 'Backward weight loop (or C++ bitset for boolean reachability).' },
      { subpattern: 'Unbounded / Coin Change', question: 'Coin Change Min Coins & Coin Change II (Combinations vs Permutations)', idea: 'Forward weight loop; coins outer = combinations, sum outer = permutations.' },
      { subpattern: 'Value-Axis Swap', question: 'Knapsack 2 (AtCoder EDPC E, W <= 10^9)', idea: 'Let dp[v] = min weight to reach value v.' },
      { subpattern: 'Subsequence DP', question: 'LCS, Edit Distance, Longest Palindromic Subsequence, O(N log N) LIS', idea: '2D prefix alignment `dp[i][j]` or patience-sorting `tails[]`.' },
    ],
  },
  'pattern-dp-grid-interval': {
    problemTitle: 'Minimum Cost to Merge N Adjacent Slimes into One',
    bruteForce: {
      title: 'Brute Force — Recursively Try Every Adjacent Pair Merge',
      explanation:
        'At each step, pick any of the remaining `m - 1` adjacent pairs, merge them into a new array of size `m - 1`, and recurse. Explores `(N - 1)!` merge orders -> TLE even at N = 12!',
      timeComplexity: 'O((N - 1)!)',
      spaceComplexity: 'O(N²)',
      pseudocode: `function mergeBrute(arr):
    if arr.size == 1: return 0
    best = INF
    for i = 0 to arr.size - 2:
        cost = arr[i] + arr[i+1]
        nextArr = arr[0..i-1] + [cost] + arr[i+2..end]
        best = min(best, cost + mergeBrute(nextArr))
    return best`,
      cpp: `long long mergeBrute(vector<long long> a) {
    if (a.size() == 1) return 0;
    long long best = 4e18;
    for (int i = 0; i + 1 < (int)a.size(); ++i) {
        vector<long long> nxt = a;
        long long c = nxt[i] + nxt[i + 1];
        nxt[i] = c; nxt.erase(nxt.begin() + i + 1);
        best = min(best, c + mergeBrute(nxt));
    }
    return best;
}`,
      python: `def merge_brute(a: list[int]) -> int:
    if len(a) == 1: return 0
    best = 10**18
    for i in range(len(a) - 1):
        c = a[i] + a[i + 1]
        best = min(best, c + merge_brute(a[:i] + [c] + a[i + 2:]))
    return best`,
    },
    improved: {
      title: 'Improved — Bottom-Up Interval DP (`dp[l][r]` by Length)',
      explanation:
        'Every merged slime corresponds to an original contiguous subarray `[l..r]`, whose final merge MUST combine `[l..k]` and `[k+1..r]` at cost `sum(l..r)`. Iterating `len = 2..N` solves N = 400 in O(N³)!',
      timeComplexity: 'O(N³)',
      spaceComplexity: 'O(N²)',
      pseudocode: `for len = 2 to N:
    for l = 0 to N - len:
        r = l + len - 1; dp[l][r] = INF
        for k = l to r - 1:
            dp[l][r] = min(dp[l][r], dp[l][k] + dp[k+1][r] + sum(l..r))
return dp[0][N-1]`,
      cpp: `long long mergeOptimal(const vector<long long>& a) {
    int n = a.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 2; len <= n; ++len)
        for (int l = 0; l + len - 1 < n; ++l) {
            int r = l + len - 1; dp[l][r] = 4e18;
            for (int k = l; k < r; ++k)
                dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + pref[r + 1] - pref[l]);
        }
    return dp[0][n - 1];
}`,
      python: `def merge_optimal(a: list[int]) -> int:
    n = len(a)
    pref = [0] * (n + 1)
    for i, x in enumerate(a): pref[i + 1] = pref[i] + x
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for l in range(n - length + 1):
            r = l + length - 1
            s = pref[r + 1] - pref[l]
            dp[l][r] = min(dp[l][k] + dp[k + 1][r] + s for k in range(l, r))
    return dp[0][n - 1]`,
    },
    classicQuestions: [
      { subpattern: 'Interval Merge / Split', question: 'Slimes (EDPC N), Matrix Chain Multiplication, Min Cost to Cut a Stick', idea: 'Try every split k in [l, r-1] iterating by length ascending.' },
      { subpattern: 'Last-Removal Interval DP', question: 'Burst Balloons & Zuma (CF 607B)', idea: 'Branch on the LAST element removed in [l, r] so halves stay independent.' },
      { subpattern: '2D Grid Paths', question: 'Unique Paths with Obstacles (EDPC H) & Minimum Path Sum', idea: '`dp[r][c] = op(dp[r-1][c], dp[r][c-1])` with O(C) rolling row.' },
      { subpattern: 'Multi-Agent Grid DP', question: 'Cherry Pickup (Two Paths Simultaneously)', idea: 'Synchronize by step k = r1+c1 = r2+c2 to compress 4D -> 3D.' },
    ],
  },
  'pattern-dp-bitmask-digit': {
    problemTitle: 'Count Numbers in [1, R] with Digit Sum Divisible by D (R <= 10¹⁸)',
    bruteForce: {
      title: 'Brute Force — Loop x = 1..R and Sum Digits',
      explanation:
        'Check every integer x from 1 to R by summing its decimal digits and testing `% D == 0`. For R = 10¹⁸, this would take 300+ years!',
      timeComplexity: 'O(R · log₁₀ R)',
      spaceComplexity: 'O(1)',
      pseudocode: `cnt = 0
for x = 1 to R:
    if digitSum(x) % D == 0: cnt += 1
return cnt`,
      cpp: `long long digitDivBrute(long long R, int D) {
    long long cnt = 0;
    for (long long x = 1; x <= R; ++x) {
        long long t = x; int s = 0;
        while (t) { s += t % 10; t /= 10; }
        if (s % D == 0) cnt++;
    }
    return cnt;
}`,
      python: `def digit_div_brute(R: int, D: int) -> int:
    return sum(1 for x in range(1, R + 1) if sum(map(int, str(x))) % D == 0)`,
    },
    improved: {
      title: 'Improved — Digit DP Automaton `(pos, rem, tight)`',
      explanation:
        'Build numbers digit-by-digit from MSB to LSB tracking only `(pos, rem % D, tight)`. Memoizing `(pos, rem)` when `tight == false` collapses 10¹⁸ numbers down to `18 × D × 10` transitions (~10,000 ops)!',
      timeComplexity: 'O(len(R) · D · 10)',
      spaceComplexity: 'O(len(R) · D)',
      pseudocode: `function dfs(pos, rem, tight):
    if pos == len(R): return (rem == 0)
    if not tight and memo[pos][rem] != -1: return memo[pos][rem]
    lim = R[pos] if tight else 9
    ans = sum(dfs(pos + 1, (rem + d) % D, tight and d == lim) for d in 0..lim)
    if not tight: memo[pos][rem] = ans
    return ans`,
      cpp: `long long digitDivOptimal(const string& R, int D) {
    const long long MOD = 1e9 + 7;
    int n = R.size();
    vector<vector<long long>> memo(n, vector<long long>(D, -1));
    function<long long(int,int,bool)> dfs = [&](int pos, int rem, bool tight) -> long long {
        if (pos == n) return rem == 0;
        if (!tight && memo[pos][rem] != -1) return memo[pos][rem];
        int lim = tight ? (R[pos] - '0') : 9;
        long long res = 0;
        for (int d = 0; d <= lim; ++d)
            res = (res + dfs(pos + 1, (rem + d) % D, tight && d == lim)) % MOD;
        if (!tight) memo[pos][rem] = res;
        return res;
    };
    return (dfs(0, 0, true) - 1 + MOD) % MOD; // exclude 0
}`,
      python: `from functools import lru_cache

def digit_div_optimal(R: str, D: int, mod: int = 10**9 + 7) -> int:
    digs = [int(c) for c in R]
    @lru_cache(maxsize=None)
    def dfs(pos: int, rem: int, tight: bool) -> int:
        if pos == len(digs): return 1 if rem == 0 else 0
        lim = digs[pos] if tight else 9
        return sum(dfs(pos + 1, (rem + d) % D, tight and d == lim) for d in range(lim + 1)) % mod
    return (dfs(0, 0, True) - 1) % mod`,
    },
    classicQuestions: [
      { subpattern: 'Bitmask DP (N <= 20)', question: 'Traveling Salesman Problem (TSP) & Hamiltonian Paths', idea: '`dp[mask][last]` visiting all N cities in O(N² · 2^N).' },
      { subpattern: 'Bitmask Matching', question: 'Matching (AtCoder EDPC O) & Minimum Assignment Cost', idea: 'Fix `i = popcount(mask)` to drop complexity to O(N · 2^N).' },
      { subpattern: 'Digit DP (Sum/Count)', question: 'Digit Sum (EDPC S) & Classy Numbers (CF 1036C)', idea: 'Automaton `(pos, state, tight, started)` over decimal digits.' },
      { subpattern: 'Submask Partition DP', question: 'Grouping (EDPC U) — Partition N <= 16 into Optimal Teams', idea: 'Iterate submasks of mask in O(3^N) total.' },
    ],
  },
  'pattern-dp-sos-optimization': {
    problemTitle: 'Distribute K Candies to N Children (Child i Gets <= a[i])',
    bruteForce: {
      title: 'Brute Force — Standard O(N · K²) Tabulation',
      explanation:
        'For each child i and total candies j ∈ [0..K], loop c = 0 .. min(j, a[i]) adding dp[i-1][j - c]. At N = 100, K = 10⁵, `N · K² = 10¹²` -> TLE!',
      timeComplexity: 'O(N · K²)',
      spaceComplexity: 'O(K)',
      pseudocode: `dp[0] = 1
for i = 0 to N - 1:
    new_dp[0..K] = 0
    for j = 0 to K:
        for c = 0 to min(j, a[i]):
            new_dp[j] = (new_dp[j] + dp[j - c]) % MOD
    dp = new_dp`,
      cpp: `long long candiesBrute(int K, const vector<int>& a) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(K + 1, 0); dp[0] = 1;
    for (int lim : a) {
        vector<long long> ndp(K + 1, 0);
        for (int j = 0; j <= K; ++j)
            for (int c = 0; c <= min(j, lim); ++c)
                ndp[j] = (ndp[j] + dp[j - c]) % MOD;
        dp.swap(ndp);
    }
    return dp[K];
}`,
      python: `def candies_brute(K: int, limits: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (K + 1); dp[0] = 1
    for lim in limits:
        ndp = [0] * (K + 1)
        for j in range(K + 1):
            ndp[j] = sum(dp[j - c] for c in range(min(j, lim) + 1)) % mod
        dp = ndp
    return dp[K]`,
    },
    improved: {
      title: 'Improved — Prefix-Sum DP Optimization (O(1) Transition)',
      explanation:
        'Notice `sum_{c=0}^{min(j, lim)} dp[j - c]` is simply a contiguous range sum `sum(dp[max(0, j - lim) .. j])`! Precompute a 1D prefix sum of `dp` before each row to drop every transition from O(K) to O(1)!',
      timeComplexity: 'O(N · K)',
      spaceComplexity: 'O(K)',
      pseudocode: `dp[0] = 1
for lim in a:
    pref = prefixSum(dp)
    for j = 0 to K:
        dp[j] = (pref[j + 1] - pref[max(0, j - lim)] + MOD) % MOD`,
      cpp: `long long candiesOptimal(int K, const vector<int>& a) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(K + 1, 0), pref(K + 2, 0); dp[0] = 1;
    for (int lim : a) {
        pref[0] = 0;
        for (int j = 0; j <= K; ++j) pref[j + 1] = (pref[j] + dp[j]) % MOD;
        for (int j = 0; j <= K; ++j)
            dp[j] = (pref[j + 1] - pref[max(0, j - lim)] + MOD) % MOD;
    }
    return dp[K];
}`,
      python: `def candies_optimal(K: int, limits: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (K + 1); dp[0] = 1
    for lim in limits:
        pref = [0] * (K + 2)
        for j in range(K + 1): pref[j + 1] = (pref[j] + dp[j]) % mod
        dp = [(pref[j + 1] - pref[max(0, j - lim)]) % mod for j in range(K + 1)]
    return dp[K]`,
    },
    classicQuestions: [
      { subpattern: 'Prefix-Sum DP', question: 'Candies (EDPC M) & K Inverse Pairs Array', idea: 'Replace inner contiguous sum loop with `pref[r+1] - pref[l]`.' },
      { subpattern: 'Contribution Technique', question: 'Sum of All Subarray Sums / XORs / Min-Max / Expected Value', idea: 'Count how many subarrays/subsets include element i instead of iterating all.' },
      { subpattern: 'Monotonic Queue DP', question: 'Jump Game VI & Bounded Knapsack in O(N · W)', idea: 'Slide a Monotonic Deque over window `[j - L .. j]`.' },
      { subpattern: 'CHT / SegTree DP', question: 'Frog 3 (EDPC Z) & CF 1788E Sum Over Zero', idea: 'Query lower envelope of lines (CHT) or prefix max (Fenwick/SegTree).' },
    ],
  },
  'pattern-meet-in-the-middle': {
    problemTitle: 'Maximum Subset Sum <= S for N <= 40 and A[i] <= 10¹²',
    bruteForce: {
      title: 'Brute Force — Enumerate All 2^N Subsets',
      explanation:
        'Loop mask from 0 to 2^N - 1 (or DFS take/skip). At N = 40, `2^40 ≈ 1.1 × 10¹²` subsets -> takes hours!',
      timeComplexity: 'O(N · 2^N)',
      spaceComplexity: 'O(1)',
      pseudocode: `best = 0
for mask = 0 to (1 << N) - 1:
    s = sum(A[i] for i where bit i is set)
    if s <= S: best = max(best, s)
return best`,
      cpp: `long long mitmBrute(const vector<long long>& a, long long S) {
    int n = a.size(); long long best = 0;
    for (int m = 0; m < (1 << n); ++m) {
        long long s = 0;
        for (int i = 0; i < n; ++i) if ((m >> i) & 1) s += a[i];
        if (s <= S) best = max(best, s);
    }
    return best;
}`,
      python: `def mitm_brute(a: list[int], S: int) -> int:
    best = 0
    for m in range(1 << len(a)):
        s = sum(a[i] for i in range(len(a)) if (m >> i) & 1)
        if s <= S and s > best: best = s
    return best`,
    },
    improved: {
      title: 'Improved — Split into Two Halves of N/2 + Sort & Binary Search',
      explanation:
        'Generate all `2^(N/2) ≤ 10⁶` subset sums of the left half (`L`) and right half (`R`). Sort `R`, and for each `x ∈ L` (`x <= S`), binary search the largest `y ∈ R` with `y <= S - x`!',
      timeComplexity: 'O(N · 2^(N/2))',
      spaceComplexity: 'O(2^(N/2))',
      pseudocode: `L = all subset sums of A[0 .. N/2 - 1]
R = sorted(all subset sums of A[N/2 .. N - 1])
best = 0
for x in L:
    if x <= S:
        y = largest element in R <= (S - x)
        best = max(best, x + y)
return best`,
      cpp: `long long mitmOptimal(const vector<long long>& a, long long S) {
    auto gen = [&](int l, int r) {
        vector<long long> v = {0};
        for (int i = l; i < r; ++i) {
            int sz = v.size();
            for (int j = 0; j < sz; ++j) v.push_back(v[j] + a[i]);
        }
        return v;
    };
    int mid = a.size() / 2;
    auto L = gen(0, mid), R = gen(mid, a.size());
    sort(R.begin(), R.end());
    long long best = 0;
    for (long long x : L) if (x <= S) {
        auto it = upper_bound(R.begin(), R.end(), S - x);
        if (it != R.begin()) best = max(best, x + *prev(it));
    }
    return best;
}`,
      python: `from bisect import bisect_right

def mitm_optimal(a: list[int], S: int) -> int:
    def gen(arr: list[int]) -> list[int]:
        res = [0]
        for x in arr: res += [s + x for s in res]
        return res
    mid = len(a) // 2
    L, R = gen(a[:mid]), sorted(gen(a[mid:]))
    best = 0
    for x in L:
        if x <= S:
            idx = bisect_right(R, S - x) - 1
            if idx >= 0: best = max(best, x + R[idx])
    return best`,
    },
    classicQuestions: [
      { subpattern: 'Subset Sum MITM', question: 'Programming Contest (ABC184 F) & Count Subsets Summing to S', idea: 'Generate L and R sums (2^20 each), match via binary search.' },
      { subpattern: 'Modular MITM', question: 'Maximum Subsequence mod M (CF 888E)', idea: 'Match each x with largest y < M - x OR R.back() (wrap-around).' },
      { subpattern: '2D Grid MITM', question: 'Xor-Paths on 20×20 Grid (CF 1006F)', idea: 'DFS from (0,0) and (N-1,M-1) meeting on the anti-diagonal.' },
      { subpattern: '4-Sum / K-Tuple', question: '4Sum II (Count A[i]+B[j]+C[k]+D[l] == 0)', idea: 'Hash all N² sums of A+B, match against -(C+D) in O(N²).' },
    ],
  },
  'pattern-sqrt-mo': {
    problemTitle: 'Q Offline Queries: Count Distinct Elements in Subarray [L, R]',
    bruteForce: {
      title: 'Brute Force — Scan [L..R] with a Fresh Set per Query',
      explanation:
        'For each of Q queries, insert every element A[L..R] into a set and return its size. At N = Q = 10⁵, takes O(Q · N) = 10¹⁰ -> TLE!',
      timeComplexity: 'O(Q · N)',
      spaceComplexity: 'O(N)',
      pseudocode: `for each query (L, R):
    S = empty set
    for i = L to R: S.add(A[i])
    ans[id] = S.size`,
      cpp: `vector<int> distinctBrute(const vector<int>& a, const vector<pair<int,int>>& qs) {
    vector<int> ans;
    for (auto [l, r] : qs) {
        unordered_set<int> s(a.begin() + l, a.begin() + r + 1);
        ans.push_back(s.size());
    }
    return ans;
}`,
      python: `def distinct_brute(a: list[int], qs: list[tuple[int, int]]) -> list[int]:
    return [len(set(a[l:r + 1])) for l, r in qs]`,
    },
    improved: {
      title: 'Improved — Mo\'s Offline Block-Sorted Query Sliding',
      explanation:
        'Sort queries by `(L / √N, R)` (with odd/even zig-zag). Maintain one active window `[curL, curR]` with O(1) `add(i)` and `rem(i)`. Total pointer movements across ALL Q queries is strictly `O((N + Q)√N)`!',
      timeComplexity: 'O((N + Q) · √N)',
      spaceComplexity: 'O(N + Q)',
      pseudocode: `sort queries by (L / B, zig-zag R)
curL = 0, curR = -1, distinct = 0
for q in queries:
    while curL > q.l: add(--curL)
    while curR < q.r: add(++curR)
    while curL < q.l: rem(curL++)
    while curR > q.r: rem(curR--)
    ans[q.id] = distinct`,
      cpp: `// O((N + Q) * sqrt(N)) Mo's Algorithm with O(1) frequency array
vector<int> distinctMo(const vector<int>& a, vector<tuple<int,int,int>> qs) {
    int n = a.size(), B = max(1, (int)sqrt(n));
    sort(qs.begin(), qs.end(), [&](auto& x, auto& y) {
        int bx = get<0>(x) / B, by = get<0>(y) / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? get<1>(x) > get<1>(y) : get<1>(x) < get<1>(y);
    });
    vector<int> freq(1000005, 0), ans(qs.size());
    int dist = 0, cl = 0, cr = -1;
    auto add = [&](int i){ if (++freq[a[i]] == 1) dist++; };
    auto rem = [&](int i){ if (--freq[a[i]] == 0) dist--; };
    for (auto [l, r, id] : qs) {
        while (cl > l) add(--cl); while (cr < r) add(++cr);
        while (cl < l) rem(cl++); while (cr > r) rem(cr--);
        ans[id] = dist;
    }
    return ans;
}`,
      python: `import math

def distinct_mo(a: list[int], qs: list[tuple[int, int]]) -> list[int]:
    B = max(1, int(math.isqrt(len(a))))
    idx_q = sorted(((l, r, i) for i, (l, r) in enumerate(qs)),
                   key=lambda x: (x[0] // B, -x[1] if (x[0] // B) & 1 else x[1]))
    freq: dict[int, int] = {}; dist = 0; cl, cr = 0, -1; ans = [0] * len(qs)
    for l, r, idx in idx_q:
        while cl > l: cl -= 1; v = a[cl]; freq[v] = freq.get(v, 0) + 1; dist += freq[v] == 1
        while cr < r: cr += 1; v = a[cr]; freq[v] = freq.get(v, 0) + 1; dist += freq[v] == 1
        while cl < l: v = a[cl]; freq[v] -= 1; dist -= freq[v] == 0; cl += 1
        while cr > r: v = a[cr]; freq[v] -= 1; dist -= freq[v] == 0; cr -= 1
        ans[idx] = dist
    return ans`,
    },
    classicQuestions: [
      { subpattern: 'Mo\'s Algorithm', question: 'Powerful Array (CF 86D), Little Elephant & Array (CF 220B), Range Pairing (ABC242 G)', idea: 'Sort queries by (L/B, R) when add/remove is O(1) but SegTree cannot merge.' },
      { subpattern: 'Sqrt Block Decomp', question: 'Range Sum / Min with Point Updates without SegTree', idea: 'Maintain block aggregates of size √N; query partial + full blocks.' },
      { subpattern: 'Heavy-Light Sqrt', question: 'Triangle Counting in Graph & Sum of String Lengths <= N', idea: 'Split into Light (<= √N) brute force and Heavy (> √N) precomputation.' },
      { subpattern: 'Mo\'s on Trees', question: 'Distinct Colors on Tree Path (u, v)', idea: 'Flatten tree with 2N Euler Tour and toggle nodes appearing once.' },
    ],
  },
  'pattern-greedy-exchange': {
    problemTitle: 'Potions Hard — Drink Maximum Potions Keeping Running Health >= 0',
    bruteForce: {
      title: 'Brute Force — 2D DP `dp[i][k]` = Max Health After Drinking k Potions',
      explanation:
        'For each potion i = 1..N and count k = 1..i, compute `dp[i][k] = max(dp[i-1][k], dp[i-1][k-1] + a[i])` when >= 0. Takes O(N²) time -> TLE for N = 2 × 10⁵!',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(N)',
      pseudocode: `dp[0] = 0; dp[1..N] = -INF
for x in A:
    for k = N down to 1:
        if dp[k - 1] + x >= 0:
            dp[k] = max(dp[k], dp[k - 1] + x)
return largest k with dp[k] >= 0`,
      cpp: `int maxPotionsDP(const vector<long long>& a) {
    int n = a.size();
    vector<long long> dp(n + 1, -4e18); dp[0] = 0;
    for (long long x : a)
        for (int k = n; k >= 1; --k)
            if (dp[k - 1] >= 0 && dp[k - 1] + x >= 0)
                dp[k] = max(dp[k], dp[k - 1] + x);
    for (int k = n; k >= 0; --k) if (dp[k] >= 0) return k;
    return 0;
}`,
      python: `def max_potions_dp(a: list[int]) -> int:
    n = len(a); NEG = -10**18
    dp = [NEG] * (n + 1); dp[0] = 0
    for x in a:
        for k in range(n, 0, -1):
            if dp[k - 1] >= 0 and dp[k - 1] + x >= 0:
                dp[k] = max(dp[k], dp[k - 1] + x)
    return max(k for k in range(n + 1) if dp[k] >= 0)`,
    },
    improved: {
      title: 'Improved — Regret Greedy with Min-Heap (O(N log N))',
      explanation:
        'Optimistically drink EVERY potion and push negative potions into a Min-Heap. The instant health drops < 0, regret (evict) the single MOST NEGATIVE potion drunk so far! Keeps max count AND max possible health in O(N log N)!',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      pseudocode: `hp = 0, taken = 0, minHeap pq = []
for x in A:
    hp += x; taken += 1
    if x < 0: pq.push(x)
    if hp < 0:
        hp -= pq.pop(); taken -= 1
return taken`,
      cpp: `int maxPotionsOptimal(const vector<long long>& a) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    long long hp = 0; int taken = 0;
    for (long long x : a) {
        hp += x; taken++;
        if (x < 0) pq.push(x);
        if (hp < 0) { hp -= pq.top(); pq.pop(); taken--; }
    }
    return taken;
}`,
      python: `import heapq

def max_potions_optimal(a: list[int]) -> int:
    pq: list[int] = []; hp = taken = 0
    for x in a:
        hp += x; taken += 1
        if x < 0: heapq.heappush(pq, x)
        if hp < 0: hp -= heapq.heappop(pq); taken -= 1
    return taken`,
    },
    classicQuestions: [
      { subpattern: 'Regret Greedy (Prefix >= 0)', question: 'Potions Hard (CF 1526C2) & Course Schedule III', idea: 'Take everything; evict worst item from Heap when constraint breaks.' },
      { subpattern: 'Double-Push Regret', question: 'Buy Low Sell High (CF 865D)', idea: 'Push matched sell price twice (virtual undo + real buy).' },
      { subpattern: 'Exchange Argument Sort', question: 'Min Weighted Completion Time & Largest Number Concatenation', idea: 'Compare adjacent swap (A before B vs B before A) algebraically.' },
      { subpattern: 'Slope Trick', question: 'Min ±1 Operations to Make Array Non-Decreasing', idea: 'Maintain convex DP breakpoints using a Max-Heap in O(N log N).' },
    ],
  },
  'pattern-constructive-invariants': {
    problemTitle: 'Check if Array Can Reach All Zeros via Adjacent +1/-1 Operations',
    bruteForce: {
      title: 'Brute Force — BFS / State-Space Search Over All Array States',
      explanation:
        'Explore reachable arrays by applying +1 or -1 to every adjacent pair (i, i+1). Even for N = 5 and values up to 100, the state space is 100^5 = 10¹⁰ -> hopeless!',
      timeComplexity: 'Exponential O(V^N)',
      spaceComplexity: 'Exponential O(V^N)',
      pseudocode: `// Unbounded state-space BFS over adjacent pair updates — explodes immediately!
queue q = [startArray]; visited.add(startArray)
while q not empty:
    cur = q.pop()
    if cur == [0..0]: return YES
    for i = 0 to N - 2: try +1/-1 on (cur[i], cur[i+1])`,
      cpp: `// Brute force simulation is exponential — only feasible for tiny toy arrays!
bool canZeroBruteDemo(vector<int> a) {
    // Even trying operations greedily left-to-right shows why invariant works:
    int n = a.size();
    for (int i = 0; i + 1 < n; ++i) { a[i + 1] -= a[i]; a[i] = 0; }
    return a[n - 1] == 0;
}`,
      python: `# Brute-force BFS explodes exponentially; greedy left-to-right elimination reveals the invariant:
def can_zero_sim(a: list[int]) -> bool:
    b = a[:]
    for i in range(len(b) - 1):
        b[i + 1] -= b[i]
        b[i] = 0
    return b[-1] == 0`,
    },
    improved: {
      title: 'Improved — O(N) Alternating-Sum Invariant Check',
      explanation:
        'Every operation adds +c to both a[i] and a[i+1], leaving the alternating sum `I = a[0] - a[1] + a[2] - a[3] + …` 100% INVARIANT! Since `[0, 0, …, 0]` has `I == 0`, it is reachable iff `I == 0` — checked in a single O(N) pass with O(1) space!',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      pseudocode: `altSum = 0
for i = 0 to N - 1:
    altSum += (i is even ? +A[i] : -A[i])
return (altSum == 0)`,
      cpp: `bool canZeroOptimal(const vector<long long>& a) {
    long long alt = 0;
    for (int i = 0; i < (int)a.size(); ++i)
        alt += (i % 2 == 0 ? a[i] : -a[i]);
    return alt == 0;
}`,
      python: `def can_zero_optimal(a: list[int]) -> bool:
    return sum(x if i % 2 == 0 else -x for i, x in enumerate(a)) == 0`,
    },
    classicQuestions: [
      { subpattern: 'Parity / Sum / XOR Invariant', question: 'Trouble Sort (CF 1365B) & Adjacent Operations Reachability', idea: 'Find a quantity unchanged by every move; check start == goal.' },
      { subpattern: 'Working Backwards', question: 'String Invasion (ARC113 C) & Stamping the Grid', idea: 'Reverse the process from final state to expose forced moves.' },
      { subpattern: 'Canonical Construction', question: 'Beautiful Permutation (No Adjacent Diff 1) & Checkerboard Coloring', idea: 'Place evens then odds, or alternate high/low (1, N, 2, N-1).' },
      { subpattern: 'Interactive Binary Search', question: 'Guessing the Greatest (CF 1486C2)', idea: 'Read query budget Q (~log2 N) and always flush stdout after every query.' },
    ],
  },
};
