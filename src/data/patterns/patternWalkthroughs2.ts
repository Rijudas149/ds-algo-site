import { PatternWalkthrough } from '../../types/content';

export const patternWalkthroughs2: Record<string, PatternWalkthrough> = {
  'pattern-dsu-offline': {
    whatIsPattern: [
      'Disjoint set union maintains a partition of elements. find(x) returns the representative of x’s set. unite(a, b) merges the two sets. Path compression makes every node on a lookup point straight at the root. Union by rank attaches the shorter tree under the taller one. Together, M operations on N elements run in practically linear time: the inverse-Ackermann factor is a tiny constant for every N you will run.',
      'The structure only merges. It does not split. Online connectivity, where each query must be answered with the edges added so far, is a direct find comparison. Deletions are the offline trick: if you can see the whole timeline, process it backwards so each deletion becomes a union. Queries are answered when the reversed scan reaches them, then printed in the original order.',
      'Small-to-large is the same merge rule for maps on a tree. When two subtree maps must be combined, insert the smaller into the larger. An element moves only when its map at least doubles, so it moves O(log N) times. That turns an easy O(N²) "copy every subtree set" into O(N log N) or O(N log² N).',
    ],
    subpatterns: [
      {
        title: 'Online connectivity',
        whatItIs: [
          'Each node begins as its own parent. find follows parents to the root and compresses the path. unite finds both roots and, if they differ, hangs the lower rank under the higher rank. A query "are a and b connected?" is find(a) == find(b). Kruskal’s MST is this plus a sort: walk edges from lightest to heaviest and unite the ends when they lie in different components.',
          'This answers links and connectivity. It does not delete an edge, report the moment two nodes became connected unless you store extra time data, or list members quickly unless you keep member lists and merge them small-to-large.',
        ],
        bruteForce: {
          title: 'Search the graph for every query',
          explanation: [
            'Keep the adjacency list. On each query, BFS from a and see whether you reach b. One search is O(N + M). Q queries are O(Q(N + M)). At 10⁵ that product does not finish. The answer is correct because the search sees the component as it exists now.',
            'Re-labeling every component from scratch after each union is the same cost. It is a fair solution only when N is a few thousand and the point of the exercise is the graph, not the structure.',
            'Extra memory is the adjacency list and the BFS queue, O(N + M).',
          ],
          timeComplexity: 'O(Q(N + M))',
          spaceComplexity: 'O(N + M)',
          pseudocode: `function connected(a, b):
    BFS from a
    return whether b was visited`,
          cpp: `bool connectedBrute(const vector<vector<int>>& g, int a, int b) {
    vector<char> seen(g.size(), 0);
    queue<int> q;
    q.push(a); seen[a] = 1;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        if (u == b) return true;
        for (int v : g[u]) if (!seen[v]) { seen[v] = 1; q.push(v); }
    }
    return false;
}`,
          python: `from collections import deque

def connected_brute(g: list[list[int]], a: int, b: int) -> bool:
    seen = [False] * len(g)
    q = deque([a]); seen[a] = True
    while q:
        u = q.popleft()
        if u == b:
            return True
        for v in g[u]:
            if not seen[v]:
                seen[v] = True
                q.append(v)
    return False`,
        },
        improved: {
          title: 'Path compression and union by rank',
          explanation: [
            'parent[i] = i and rank[i] = 0. find returns parent[x] if it is x, otherwise sets parent[x] = find(parent[x]) and returns that. unite merges roots by rank and returns false when they were already together. That false return is how Kruskal skips an edge that would close a cycle.',
            'Any sequence of M operations is O(M α(N)). Treat it as linear. Allocate N+1 if the input is 1-based, and initialize every slot, so a stray 0 does not walk an unset parent.',
            'Compression mutates the parent array during a supposedly read-only query. That is intended. Do not use this parent array as a record of which edge created the link; if you need the MST edges, record them at the moment unite returns true.',
          ],
          timeComplexity: 'O(M α(N)), practically linear',
          spaceComplexity: 'O(N)',
          pseudocode: `function find(x):
    if parent[x] != x: parent[x] = find(parent[x])
    return parent[x]
function unite(a, b):
    a, b = find(a), find(b)
    if a == b: return false
    if rank[a] < rank[b]: swap(a, b)
    parent[b] = a
    if rank[a] == rank[b]: rank[a] += 1
    return true`,
          cpp: `struct DSU {
    vector<int> p, r;
    DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (r[a] < r[b]) swap(a, b);
        p[b] = a;
        if (r[a] == r[b]) ++r[a];
        return true;
    }
};`,
          python: `class DSU:
    def __init__(self, n: int):
        self.p = list(range(n))
        self.r = [0] * n
    def find(self, x: int) -> int:
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x
    def unite(self, a: int, b: int) -> bool:
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.r[a] < self.r[b]:
            a, b = b, a
        self.p[b] = a
        if self.r[a] == self.r[b]:
            self.r[a] += 1
        return True`,
        },
        questions: [
          {
            question: 'Kruskal MST and online "are a and b connected?"',
            idea: 'Sort edges by weight for the MST. Unite ends only when find differs. A successful unite count of N−1 means the graph became connected.',
          },
          {
            question: 'Component count and component size',
            idea: 'Start the count at N. Decrement it when unite returns true. Keep size[root] and add the two sizes when you link them, writing the sum onto the surviving root.',
          },
          {
            question: 'Delete an edge and ask again',
            idea: 'This structure cannot split a set. If the whole timeline is known, reverse time. If you must answer online, this sub-pattern is the wrong tool.',
          },
        ],
      },
      {
        title: 'Offline deletions by reversing time',
        whatItIs: [
          'Edges disappear over time, and queries ask whether two nodes are still connected. Going forward, each deletion would have to split a component. Going backward, the graph starts at its final sparse state, and putting a deleted edge back is a union. Queries are answered with whatever components exist at that backward moment.',
          'Store each answer under the query’s original index. The scan produces them in reverse chronological order only if you append naively; indexing avoids a later reversal bug. The final graph, the one you unite before the scan, must be exactly the edges that are still alive after the last event.',
        ],
        bruteForce: {
          title: 'BFS after every deletion',
          explanation: [
            'Apply deletions in order. At each query, search the surviving graph. Correct, and O(Q(N + M)). This is the program you use to check the reversed answers on a timeline of a few hundred events.',
            'Rebuilding a DSU from the currently alive edges at every query is also correct and also too slow: each rebuild is linear in the number of surviving edges.',
            'Memory is one edge list plus the search buffers.',
          ],
          timeComplexity: 'O(Q(N + M))',
          spaceComplexity: 'O(N + M)',
          pseudocode: `for event in timeline:
    if event deletes (u, v): remove that edge
    if event queries (a, b): BFS on the remaining graph`,
          cpp: `// One BFS per query on the edges that are still alive.
// Acceptable only as a checker for the reversed scan.`,
          python: `def still_connected(g, a, b) -> bool:
    return connected_brute(g, a, b)`,
        },
        improved: {
          title: 'Walk the timeline backward and only unite',
          explanation: [
            'Unite every edge that exists after the last event. Then for i from the last event down to the first: if the event is a query, store find(a) == find(b) at that query’s slot; if the event is a deletion of (u, v), unite(u, v), because time is running backward and the edge is being restored.',
            'A query must be answered before the restoration of edges deleted at that same moment, which this order does if deletions and queries are separate events. If a query and a deletion share a timestamp, define which one the statement applies first, and keep that order inside the reversed loop.',
            'Time is nearly linear in events plus edges. You have to know the future deletions before answering, so this is illegal for an interactive or online statement. That restriction is part of the algorithm, not a footnote.',
          ],
          timeComplexity: 'O((N + events) α(N))',
          spaceComplexity: 'O(N + Q)',
          pseudocode: `unite every edge that survives all deletions
for event in reverse(timeline):
    if event is query i (a, b):
        ans[i] = find(a) == find(b)
    else:
        unite(event.u, event.v)`,
          cpp: `vector<int> offlineDeletes(int n, const vector<tuple<int,int,int>>& events,
                           const vector<pair<int,int>>& aliveAtEnd) {
    DSU dsu(n);
    for (auto [u, v] : aliveAtEnd) dsu.unite(u, v);
    vector<int> ans;
    for (int i = (int)events.size() - 1; i >= 0; --i) {
        auto [type, a, b] = events[i];
        if (type == 1) ans.push_back(dsu.find(a) == dsu.find(b));
        else dsu.unite(a, b);
    }
    reverse(ans.begin(), ans.end());
    return ans;
}`,
          python: `def offline_deletes(n: int, events: list[tuple[int, int, int]],
                     alive_at_end: list[tuple[int, int]]) -> list[bool]:
    dsu = DSU(n)
    for u, v in alive_at_end:
        dsu.unite(u, v)
    ans = []
    for type_, a, b in reversed(events):
        if type_ == 1:
            ans.append(dsu.find(a) == dsu.find(b))
        else:
            dsu.unite(a, b)
    ans.reverse()
    return ans`,
        },
        questions: [
          {
            question: 'Connectivity queries mixed with deletions, given as one list',
            idea: 'Build the end graph, scan backward, answer queries before restoring the edge that the backward step reinserts.',
          },
          {
            question: 'Array cells destroyed over time, asking for the largest remaining component',
            idea: 'Reverse the destruction. Restoring a cell unites it with restored neighbors. Keep the maximum size on the roots as you unite.',
          },
          {
            question: 'Edge additions and deletions both, still offline',
            idea: 'Each edge is alive on a time segment. A segment tree over time, with DSU that can roll back (no path compression, undo stack), processes a query at a leaf with exactly the edges covering that time. Plain irreversible compression is no longer enough.',
          },
        ],
      },
      {
        title: 'Small-to-large subtree merges',
        whatItIs: [
          'A subtree answer that is a set of colors should be built by reusing the largest child’s set and inserting the other children into it. Returning a fresh set by value copies every element at every ancestor and is quadratic on a path.',
          'The doubling argument is the proof. When an element is inserted into a new set, that set is at least twice as large as the set the element left, if you always insert small into large. An element can double only O(log N) times before the set would exceed N. Multiply by the cost of one set insertion.',
        ],
        bruteForce: {
          title: 'Copy every child set into a new set',
          explanation: [
            'DFS returns a set. The parent inserts every element of every child into a new set, plus its own color. On a path the k-th node copies k elements. The sum is Θ(N²) insertions, times a log if the set is ordered. The sets are correct, and a star is cheap, so random tests miss the bug. A path of length 10⁵ is the case that dies.',
            'C++ return-by-value of a std::set does this copy unless the largest child is swapped into the return value. The quadratic behavior is a property of the merge, not of DFS.',
            'Memory is also quadratic if every node stores its set instead of releasing the small ones.',
          ],
          timeComplexity: 'O(N² log N) on a path',
          spaceComplexity: 'O(N²) if all sets are retained',
          pseudocode: `function dfs(u):
    s = {color[u]}
    for v in children:
        s = s union dfs(v)
    return s`,
          cpp: `set<int> dfsCopy(int u, int p, const vector<vector<int>>& g, const vector<int>& color) {
    set<int> s{color[u]};
    for (int v : g[u]) if (v != p) {
        auto c = dfsCopy(v, u, g, color);
        s.insert(c.begin(), c.end());
    }
    return s;
}`,
          python: `def dfs_copy(u: int, p: int, g: list[list[int]], color: list[int]) -> set[int]:
    s = {color[u]}
    for v in g[u]:
        if v != p:
            s |= dfs_copy(v, u, g, color)
    return s`,
        },
        improved: {
          title: 'Insert the smaller set into the larger one',
          explanation: [
            'Recurse on children. Keep a pointer to the biggest returned set. Insert every other set into it, then insert color[u]. The answer for the subtree is the size of that set if the question is distinct colors. Return the pointer, not a copy.',
            'Compare sizes before merging and swap so the destination is larger. Forgetting the comparison, and always inserting into the parent’s fresh set, restores the quadratic copy. Each element then moves O(log N) times. Ordered-set insertions make the total O(N log² N). A hash set makes each move expected constant and the total expected O(N log N).',
            'Memory is O(N) because the live sets are disjoint pieces of the same N colors. Delete or drop the small set after its elements have moved. Add color[u] once.',
          ],
          timeComplexity: 'O(N log² N) with tree sets; expected O(N log N) with hash sets',
          spaceComplexity: 'O(N)',
          pseudocode: `function dfs(u, p):
    big = null
    for v in children:
        small = dfs(v, u)
        if big is null or small.size > big.size: swap(big, small)
        if small is not null: insert all of small into big
    if big is null: big = empty
    big.add(color[u])
    ans[u] = big.size()
    return big`,
          cpp: `set<int>* dfsMerge(int u, int p, const vector<vector<int>>& g,
                    const vector<int>& color, vector<int>& ans) {
    set<int>* big = nullptr;
    for (int v : g[u]) if (v != p) {
        auto* small = dfsMerge(v, u, g, color, ans);
        if (!big || small->size() > big->size()) swap(big, small);
        if (small) { big->insert(small->begin(), small->end()); delete small; }
    }
    if (!big) big = new set<int>();
    big->insert(color[u]);
    ans[u] = (int)big->size();
    return big;
}`,
          python: `def dfs_merge(u: int, p: int, g: list[list[int]], color: list[int], ans: list[int]) -> set[int]:
    big: set[int] | None = None
    for v in g[u]:
        if v == p:
            continue
        small = dfs_merge(v, u, g, color, ans)
        if big is None or len(small) > len(big):
            big, small = small, big
        if small:
            big |= small
    if big is None:
        big = set()
    big.add(color[u])
    ans[u] = len(big)
    return big`,
        },
        questions: [
          {
            question: 'Distinct colors in every subtree',
            idea: 'The surviving set’s size is the answer. Swap to the larger child before inserting. A path-shaped tree is the test that exposes a copy.',
          },
          {
            question: 'Merge component member lists inside DSU',
            idea: 'The same doubling. Link the smaller list onto the larger list when two roots unite. Each member changes lists O(log N) times.',
          },
          {
            question: 'DSU-on-tree queries that add and remove values',
            idea: 'Keep an add(value) and remove(value) that maintain the current answer. Process light children, answer, undo them, then process the heavy child and keep it. The heavy child is the small-to-large survivor.',
          },
        ],
      },
    ],
  },

  'pattern-shortest-path-layered': {
    whatIsPattern: [
      'Dijkstra computes shortest paths when every edge weight is non-negative. A min-heap holds (distance so far, node). You pop the smallest, and the first time you pop a node its distance is final, because any later path would have popped earlier if it were shorter. Each edge is relaxed once in the simple "skip if already settled" version, so the cost is O((V + E) log V) with a binary heap.',
      'A constraint such as "you may discount up to K edges" is not a weight you can put on the original graph. It is an extra coordinate. The vertex becomes (node, discounts used). An ordinary edge goes to (v, k) and costs w. A discounted edge goes to (v, k+1) and costs 0, or half, whatever the statement says. Dijkstra on that layered graph is the algorithm. The heap does not change.',
      'A supersource is the other modeling move. Several depots, or every cell that starts a fire, should not be K separate Dijkstras. Add a virtual node connected to each source with the right initial cost, and run one search. If the initial costs are all zero and every real edge has weight 1, this collapses further into multi-source BFS.',
    ],
    subpatterns: [
      {
        title: 'Dijkstra on a non-negative graph',
        whatItIs: [
          'dist[source] = 0 and every other distance starts at infinity. Push (0, source). Pop (d, u). If d is worse than dist[u], this is a stale heap entry; skip it. Otherwise settle u and for each edge u→v of weight w, if dist[u] + w < dist[v], update dist[v] and push the new pair. You may leave the old pair in the heap. The stale skip makes that safe.',
          'Negative weights break the settle-on-first-pop proof, because a negative edge discovered later can improve a settled node. Use Bellman-Ford then. Negative cycles make "shortest" undefined.',
        ],
        bruteForce: {
          title: 'Relax every edge, N−1 rounds (Bellman-Ford), or DFS every path',
          explanation: [
            'Bellman-Ford repeats "for every edge, relax it" N−1 times. With non-negative weights it still computes shortest paths, in O(NM). That is the correct brute force on a sparse graph where you do not want a heap yet. At N = 10⁵ and M = 2×10⁵ it is about 2×10¹⁰ relaxations and will not pass.',
            'Enumerating paths is exponential and is not worth writing except on a DAG of tiny size. If the graph is a DAG, a topological one-pass relaxation is O(N + M) and beats Dijkstra. Do not use a heap on a DAG just because you know Dijkstra.',
            'Memory of Bellman-Ford is the edge list and the distance array, O(N + M).',
          ],
          timeComplexity: 'O(NM)',
          spaceComplexity: 'O(N + M)',
          pseudocode: `dist[source] = 0, others = infinity
repeat N - 1 times:
    for each edge (u, v, w):
        dist[v] = min(dist[v], dist[u] + w)`,
          cpp: `vector<long long> bellman(int n, int source, const vector<tuple<int,int,long long>>& edges) {
    const long long INF = (1LL << 62);
    vector<long long> dist(n, INF);
    dist[source] = 0;
    for (int it = 0; it < n - 1; ++it)
        for (auto [u, v, w] : edges)
            if (dist[u] < INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    return dist;
}`,
          python: `def bellman(n: int, source: int, edges: list[tuple[int, int, int]]) -> list[int]:
    INF = 10**18
    dist = [INF] * n
    dist[source] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] < INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist`,
        },
        improved: {
          title: 'Binary heap, settle a node the first time you pop it',
          explanation: [
            'The heap orders candidates by the distance you stored when you pushed them. The first pop of u is the smallest possible distance, because a competing path would have a smaller or equal heap key and would have been popped already. Later pops of u are leftovers from worse pushes; the check d != dist[u] throws them away.',
            'Each vertex is settled once and each edge pushes at most one heap entry in this lazy style... actually an edge can push an entry every time it improves v, which is at most once per settlement of u, so once. Stale entries are the old ones left behind. The heap holds O(E) entries in the worst case. Time is O((N + M) log M).',
            'Use 64-bit distances. A sentinel INF must be large enough that INF + w does not overflow if you forget the dist[u] < INF guard; the guard is easier than picking a magic INF. On an undirected edge, push both directions.',
          ],
          timeComplexity: 'O((N + M) log M)',
          spaceComplexity: 'O(N + M)',
          pseudocode: `dist[source] = 0
heap = {(0, source)}
while heap not empty:
    d, u = pop min
    if d != dist[u]: continue
    for (v, w) in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            push (dist[v], v)`,
          cpp: `vector<long long> dijkstra(const vector<vector<pair<int,long long>>>& g, int source) {
    const long long INF = (1LL << 62);
    int n = (int)g.size();
    vector<long long> dist(n, INF);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
    dist[source] = 0;
    pq.push({0, source});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != dist[u]) continue;
        for (auto [v, w] : g[u]) if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
    }
    return dist;
}`,
          python: `import heapq

def dijkstra(g: list[list[tuple[int, int]]], source: int) -> list[int]:
    INF = 10**18
    dist = [INF] * len(g)
    dist[source] = 0
    pq = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d != dist[u]:
            continue
        for v, w in g[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
        },
        questions: [
          {
            question: 'Shortest path from s to every node, non-negative weights',
            idea: 'Dijkstra. If any weight is negative, switch to Bellman-Ford and run one extra round to detect a reachable negative cycle.',
          },
          {
            question: 'Shortest path in a DAG',
            idea: 'Topological order, then one relaxation pass. O(N + M), no heap. Dijkstra is correct but slower.',
          },
          {
            question: 'Unweighted maze',
            idea: 'BFS. A heap on weights of 1 adds a log and obscures the layer argument. Use Dijkstra when weights actually vary.',
          },
        ],
      },
      {
        title: 'Layered graph: K special edges',
        whatItIs: [
          'You may take up to K edges for free, or at half cost, or you may ignore up to K roadblocks. The state is (node, used). used runs from 0 to K. A normal edge (u, v, w) becomes an edge from (u, k) to (v, k) of cost w, for each k. A free edge becomes (u, k) to (v, k+1) of cost 0, for k < K. The answer is the minimum dist[target][k] over k.',
          'The new graph has (K+1)N vertices and about (K+1)M edges. Dijkstra’s complexity scales by K. If K is 10 and N is 10⁵, (K+1)M log is often acceptable. If K is N, you have built an N² graph and the model is wrong.',
        ],
        bruteForce: {
          title: 'Try every subset of K edges to discount, then Dijkstra',
          explanation: [
            'Choose which edges receive the discount and run a fresh shortest path. The number of subsets of size at most K is huge, on the order of M^K / K!. Even K = 2 and M = 10⁵ is impossible. The answers would be correct if you could finish.',
            'DP that is "minimum cost to reach u using exactly k discounts" but relaxes edges in a loop without a heap, Bellman-Ford style, is O(KNM). That is the brute force you can actually code, and it passes only for small N.',
            'Memory of the subset version is one distance array at a time. The DP version stores O(KN).',
          ],
          timeComplexity: 'Exponential in K for subsets; O(KNM) for layered Bellman-Ford',
          spaceComplexity: 'O(KN) for the DP table',
          pseudocode: `for subsets S of at most K discounted edges:
    run Dijkstra with those edges costing 0
    keep the best distance to target`,
          cpp: `// Exponential checker: only for tiny graphs.
// Prefer the layered Dijkstra below for any real limit.`,
          python: `def too_slow_note():
    return "Choosing which K edges are free is exponential. Do not code it."`,
        },
        improved: {
          title: 'Dijkstra on (node, discounts used)',
          explanation: [
            'dist[u][k] starts at infinity, dist[source][0] = 0. The heap stores (distance, node, k). Pop and skip stale states the same way as ordinary Dijkstra. From (u, k), a full-price edge updates (v, k). If k < K, a free edge updates (v, k+1) with added cost 0. Settle each state once.',
            'Time is O(K(N + M) log (KN)). Memory is O(KN) for the distance table plus the heap. If only the answer at the target matters you still need the full table, because you do not know which layer reaches the target cheapest.',
            'Do not discount the same physical traversal twice. The transition increases k by one only when you choose the free version of that edge. Also decide whether you may use fewer than K discounts: the answer is the min over layers, so using fewer is already included.',
          ],
          timeComplexity: 'O(K(N + M) log (KN))',
          spaceComplexity: 'O(KN)',
          pseudocode: `dist[source][0] = 0
heap = {(0, source, 0)}
while heap not empty:
    d, u, k = pop
    if d != dist[u][k]: continue
    for (v, w) in adj[u]:
        relax (v, k) with cost w
        if k < K: relax (v, k + 1) with cost 0
answer = min over k of dist[target][k]`,
          cpp: `long long kFree(const vector<vector<pair<int,long long>>>& g, int source, int target, int K) {
    const long long INF = (1LL << 62);
    int n = (int)g.size();
    vector<vector<long long>> dist(n, vector<long long>(K + 1, INF));
    using T = tuple<long long,int,int>;
    priority_queue<T, vector<T>, greater<>> pq;
    dist[source][0] = 0;
    pq.push({0, source, 0});
    while (!pq.empty()) {
        auto [d, u, k] = pq.top(); pq.pop();
        if (d != dist[u][k]) continue;
        for (auto [v, w] : g[u]) {
            if (d + w < dist[v][k]) {
                dist[v][k] = d + w;
                pq.push({dist[v][k], v, k});
            }
            if (k < K && d < dist[v][k + 1]) {
                dist[v][k + 1] = d;
                pq.push({d, v, k + 1});
            }
        }
    }
    return *min_element(dist[target].begin(), dist[target].end());
}`,
          python: `import heapq

def k_free(g: list[list[tuple[int, int]]], source: int, target: int, K: int) -> int:
    INF = 10**18
    n = len(g)
    dist = [[INF] * (K + 1) for _ in range(n)]
    dist[source][0] = 0
    pq = [(0, source, 0)]
    while pq:
        d, u, k = heapq.heappop(pq)
        if d != dist[u][k]:
            continue
        for v, w in g[u]:
            if d + w < dist[v][k]:
                dist[v][k] = d + w
                heapq.heappush(pq, (dist[v][k], v, k))
            if k < K and d < dist[v][k + 1]:
                dist[v][k + 1] = d
                heapq.heappush(pq, (d, v, k + 1))
    return min(dist[target])`,
        },
        questions: [
          {
            question: 'Shortest path using at most K free edges',
            idea: 'State (node, used). Full price keeps used, free price increments it. Answer is the minimum over used at the target.',
          },
          {
            question: 'At most K edges of weight halved, or at most K coupons',
            idea: 'Same layers. The discounted transition adds w/2 instead of 0. Integer division versus rounding has to match the statement.',
          },
          {
            question: 'Shortest path with a parity constraint',
            idea: 'Two layers, even and odd length, are a K = 1 version of the same idea. If the constraint’s state space is 2^K with K > 20, stop and remodel.',
          },
        ],
      },
      {
        title: 'Supersource and one-search multi-source',
        whatItIs: [
          'When every source is allowed as a start, the distance you want at a node is the minimum over sources. A virtual node S with an edge S→source of weight equal to that source’s starting cost encodes the min. One Dijkstra from S is the min. If every starting cost is 0 and you never read S as a real answer, you can instead push every source into the heap with distance 0 and skip the virtual node.',
          'The same construction adds a super-sink when many targets are acceptable: target→T with weight 0, and you read dist[T]. Direction matters. The super-sink edges point into T, so they are taken at the end of a path.',
        ],
        bruteForce: {
          title: 'One Dijkstra from each source',
          explanation: [
            'Run Dijkstra from every source and keep, at each node, the minimum distance seen. Correct. Cost is O(S(N + M) log M). When S is N, this is a shortest-path computation between all pairs and you should be using Floyd-Warshall only for N ≤ 400, or a better all-pairs method, not N heaps.',
            'For a handful of sources the repeated search is simpler than a virtual node and fast enough. The supersource is the improvement when S is large or when the starting costs differ and you do not want to remember to push them all.',
            'Memory is one distance array if you reuse it, O(N).',
          ],
          timeComplexity: 'O(S(N + M) log M)',
          spaceComplexity: 'O(N + M)',
          pseudocode: `best = infinity array
for s in sources:
    d = dijkstra(s)
    for u: best[u] = min(best[u], d[u] + startCost[s])`,
          cpp: `vector<long long> multiSlow(const vector<vector<pair<int,long long>>>& g,
                         const vector<pair<int,long long>>& sources) {
    int n = (int)g.size();
    const long long INF = (1LL << 62);
    vector<long long> best(n, INF);
    for (auto [s, c] : sources) {
        auto d = dijkstra(g, s);
        for (int u = 0; u < n; ++u) if (d[u] < INF) best[u] = min(best[u], d[u] + c);
    }
    return best;
}`,
          python: `def multi_slow(g, sources: list[tuple[int, int]]) -> list[int]:
    INF = 10**18
    best = [INF] * len(g)
    for s, c in sources:
        d = dijkstra(g, s)
        for u, du in enumerate(d):
            if du < INF:
                best[u] = min(best[u], du + c)
    return best`,
        },
        improved: {
          title: 'One heap seeded with every source',
          explanation: [
            'Create dist as usual. For each source s with initial cost c, if c < dist[s], set dist[s] = c and push (c, s). Then run the normal Dijkstra loop. No virtual node is required. The first time a real node is settled, it was reached by the best source, because the heap mixed the sources from the start.',
            'Time is one Dijkstra, O((N + M) log M), plus O(S) to seed. Memory O(N + M). If two sources are the same node, the smaller initial cost wins because of the improvement check.',
            'A virtual node is equivalent: S has edges to each source of weight c, and you Dijkstra from S. Use it when the graph is easier to explain that way, or when the supersource also participates in a layered construction. Do not add S if node indices are exactly 0..N−1 and you would rather not shift them.',
          ],
          timeComplexity: 'O((N + M) log M + S)',
          spaceComplexity: 'O(N + M)',
          pseudocode: `dist[*] = infinity
for (s, c) in sources:
    dist[s] = min(dist[s], c)
    push (dist[s], s)
run the usual Dijkstra loop, skipping stale pops`,
          cpp: `vector<long long> multiSource(const vector<vector<pair<int,long long>>>& g,
                          const vector<pair<int,long long>>& sources) {
    const long long INF = (1LL << 62);
    int n = (int)g.size();
    vector<long long> dist(n, INF);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
    for (auto [s, c] : sources) if (c < dist[s]) {
        dist[s] = c;
        pq.push({c, s});
    }
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != dist[u]) continue;
        for (auto [v, w] : g[u]) if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
    }
    return dist;
}`,
          python: `import heapq

def multi_source(g: list[list[tuple[int, int]]], sources: list[tuple[int, int]]) -> list[int]:
    INF = 10**18
    dist = [INF] * len(g)
    pq = []
    for s, c in sources:
        if c < dist[s]:
            dist[s] = c
            heapq.heappush(pq, (c, s))
    while pq:
        d, u = heapq.heappop(pq)
        if d != dist[u]:
            continue
        for v, w in g[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
        },
        questions: [
          {
            question: 'Nearest source under non-negative travel costs',
            idea: 'Seed the heap with every source at its start cost and run one Dijkstra. Unit weights with zero start cost are multi-source BFS instead.',
          },
          {
            question: 'Many acceptable targets',
            idea: 'Add a super-sink with zero-weight edges from each target, or stop when the first target is settled if all targets are equal. The first settled target is closest only because Dijkstra pops in distance order.',
          },
          {
            question: 'All-pairs shortest paths',
            idea: 'N Dijkstras are correct for sparse non-negative graphs, O(N(N + M) log M). Dense graphs with N ≤ 400 use Floyd-Warshall, O(N³). A supersource does not compute all pairs; it computes one multi-source distance.',
          },
        ],
      },
    ],
  },

  'pattern-dp-knapsack-subsequence': {
    whatIsPattern: [
      'Knapsack DP is a boolean or numeric table over a prefix of the items and a capacity. dp[i][w] is the best score using the first i items with capacity exactly w, or at most w. The transition either skips item i or takes it, when the weight fits. A rolling array keeps only the previous capacity row, because item i depends only on item i−1.',
      'The direction of the capacity loop is the entire distinction between 0/1 and unbounded. Iterating w downward means the update reads a capacity that has not yet seen this item, so the item is taken at most once. Iterating w upward means the update can read a capacity that already includes this item, so the item may be taken again. Combinations versus permutations is a second ordering choice: looping items outside and capacity inside counts combinations; looping capacity outside and items inside counts permutations, because order of picks becomes visible.',
      'When the capacity is huge and the values are small, swap the axes: dp[value] = minimum weight to achieve that value. When the weights are moderate and you only need reachability, a bitset replaces the boolean row and shifts by the weight in O(W / 64).',
    ],
    subpatterns: [
      {
        title: '0/1 knapsack',
        whatItIs: [
          'Each item may be chosen or not. dp[w] is the best value achievable with capacity exactly w, or −infinity if impossible. Process items one by one. For a new item (weight, value), walk w from W down to weight and set dp[w] = max(dp[w], dp[w − weight] + value). Downward order is what keeps the item from being reused inside this pass.',
          'If the question is "at most W" and any leftover capacity is free, the answer is the maximum dp[w] for w ≤ W, not necessarily dp[W]. Initialize dp[0] = 0 and the rest to −infinity when you must hit a value, or initialize everything to 0 when extra capacity is useless and values are non-negative.',
        ],
        bruteForce: {
          title: 'Try every subset',
          explanation: [
            'Each item is in or out, so there are 2^N subsets. For each subset add the weights and, if the sum is ≤ W, add the values and keep the best. This is the definition of 0/1 knapsack. It is feasible around N ≤ 20, which is why meet-in-the-middle later pushes that to 40. At N = 100 it is impossible.',
            'The exponential program is still the checker for the DP on random instances with N ≤ 15. If they disagree, the bug is usually the loop direction or the initialization.',
            'Memory of the subset scan is O(1) extra if you iterate masks, or O(N) recursion stack.',
          ],
          timeComplexity: 'O(2^N · N) to sum each subset, or O(2^N) with incremental gray-code sums',
          spaceComplexity: 'O(1) extra besides the input',
          pseudocode: `best = 0
for mask in 0 .. 2^N - 1:
    weight = value = 0
    for i in 0 .. N - 1:
        if mask has bit i:
            weight += wt[i]; value += val[i]
    if weight <= W: best = max(best, value)`,
          cpp: `long long subsetBest(const vector<int>& wt, const vector<int>& val, int W) {
    int n = (int)wt.size();
    long long best = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        long long weight = 0, value = 0;
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) {
            weight += wt[i]; value += val[i];
        }
        if (weight <= W) best = max(best, value);
    }
    return best;
}`,
          python: `def subset_best(wt: list[int], val: list[int], W: int) -> int:
    n, best = len(wt), 0
    for mask in range(1 << n):
        weight = value = 0
        for i in range(n):
            if mask & (1 << i):
                weight += wt[i]; value += val[i]
        if weight <= W:
            best = max(best, value)
    return best`,
        },
        improved: {
          title: 'One array, capacity loop running downward',
          explanation: [
            'dp[w] = 0 for all w if values are non-negative and you want the best value with capacity at most W. For each item, for w from W down to wt, dp[w] = max(dp[w], dp[w − wt] + val). A cell w is updated from a smaller index that this item has not touched in this pass, because those smaller indices are updated later in a downward loop. That is the 0/1 invariant.',
            'Time is O(NW), memory O(W). At N = 100 and W = 10⁵ this is 10⁷ operations and is the standard acceptable knapsack. If W is 10⁹, stop. Either the values are the small dimension and you swap axes, or N is ≤ 40 and you split the items.',
            'Reconstruction walks the choices back with a take[i][w] boolean, which forces the 2D table or a parent pointer. The rolling array alone cannot tell you which items you used.',
          ],
          timeComplexity: 'O(NW)',
          spaceComplexity: 'O(W)',
          pseudocode: `dp[0..W] = 0
for each item (wt, val):
    for w = W down to wt:
        dp[w] = max(dp[w], dp[w - wt] + val)
return max(dp)`,
          cpp: `long long knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); ++i)
        for (int w = W; w >= wt[i]; --w)
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}`,
          python: `def knapsack_01(wt: list[int], val: list[int], W: int) -> int:
    dp = [0] * (W + 1)
    for wti, vi in zip(wt, val):
        for w in range(W, wti - 1, -1):
            dp[w] = max(dp[w], dp[w - wti] + vi)
    return dp[W]`,
        },
        questions: [
          {
            question: 'Maximum value with capacity W, each item at most once',
            idea: 'Downward loop. Answer dp[W] when filling the capacity is required, or the max over the array when leftover capacity is free and values are non-negative.',
          },
          {
            question: 'Subset sum: can the weights add to exactly T?',
            idea: 'Boolean dp, same downward loop, dp[w] = dp[w] or dp[w − wt]. This is 0/1 knapsack with values ignored. A bitset is the faster form in the third sub-pattern.',
          },
          {
            question: 'Minimum weight to reach value at least V, when W is huge and V is small',
            idea: 'Swap the axis. dp[v] is the minimum weight to make value exactly v. The transition walks value downward. The answer is the minimum dp[v] for v ≥ V.',
          },
        ],
      },
      {
        title: 'Unbounded knapsack and the upward loop',
        whatItIs: [
          'Coins may be used any number of times. The same array works if the capacity loop runs upward. When you update w, dp[w − coin] may already include this coin, so taking it again is allowed. Combinations (order does not matter) keep coins as the outer loop. Permutations (order matters, as in "number of ordered ways") put the capacity as the outer loop and try every coin inside.',
          'The classic bug is to copy the 0/1 downward loop and wonder why a coin is used only once, or to copy the upward loop into a 0/1 problem and wonder why one item is used many times. The loop direction is the constraint.',
        ],
        bruteForce: {
          title: 'Recursion without memo, trying take or skip at every step',
          explanation: [
            'From capacity w, try every coin that fits, recurse to w − coin, and add one coin to the count. Without memo this explores every ordered tuple of coins that sums to at most W. The number of ordered sums is exponential in W. It is the specification of unbounded combinations only if you also force coins to be tried in non-decreasing order; otherwise you count permutations.',
            'With memo on the remaining capacity alone, the recursion becomes O(NW) and is the DP in disguise. The brute force people submit by accident is the memo-less version, or a recursion memoized on (index, w) that still loops upward in spirit by allowing the same index to be kept.',
            'Memory of the explosion is the call stack, which also overflows long before the time limit.',
          ],
          timeComplexity: 'Exponential in W',
          spaceComplexity: 'O(W) stack',
          pseudocode: `function ways(w):
    if w == 0: return 1
    ans = 0
    for coin in coins:
        if coin <= w: ans += ways(w - coin)
    return ans`,
          cpp: `long long waysSlow(int w, const vector<int>& coins) {
    if (w == 0) return 1;
    long long ans = 0;
    for (int c : coins) if (c <= w) ans += waysSlow(w - c, coins);
    return ans; // counts permutations, and is exponential
}`,
          python: `def ways_slow(w: int, coins: list[int]) -> int:
    if w == 0:
        return 1
    return sum(ways_slow(w - c, coins) for c in coins if c <= w)`,
        },
        improved: {
          title: 'Upward capacity loop, items outside for combinations',
          explanation: [
            'dp[0] = 1 for counting ways, or dp[0] = 0 for minimum coins with the rest set to infinity. For each coin, for w from coin to W, dp[w] += dp[w − coin] (ways) or dp[w] = min(dp[w], dp[w − coin] + 1) (minimum coins). Because w − coin was already updated in this coin’s pass, the coin is reusable.',
            'Coin outer, capacity inner: combinations. A sum of 3 using coins {1, 2} is built only as non-decreasing additions if you also want each multiset once; with this loop each multiset is counted once because the coins are ordered by the outer loop. Capacity outer, coin inner: permutations, and 1+2 and 2+1 are both counted. Pick the one the statement asks for. "Number of ways, order does not matter" is combinations.',
            'Time O(NW), memory O(W). Minimum coins must not treat infinity + 1 as a real candidate; guard the transition with dp[w − coin] < INF.',
          ],
          timeComplexity: 'O(NW)',
          spaceComplexity: 'O(W)',
          pseudocode: `dp[0] = 1, dp[1..W] = 0          # combinations
for coin in coins:
    for w = coin to W:
        dp[w] += dp[w - coin]
return dp[W]`,
          cpp: `long long coinWays(const vector<int>& coins, int W) {
    vector<long long> dp(W + 1, 0);
    dp[0] = 1;
    for (int c : coins)
        for (int w = c; w <= W; ++w) dp[w] += dp[w - c];
    return dp[W];
}`,
          python: `def coin_ways(coins: list[int], W: int) -> int:
    dp = [0] * (W + 1)
    dp[0] = 1
    for c in coins:
        for w in range(c, W + 1):
            dp[w] += dp[w - c]
    return dp[W]`,
        },
        questions: [
          {
            question: 'Coin change: number of combinations that sum to W',
            idea: 'Coins outer, capacity inner, upward. dp[0] = 1. This counts each multiset once.',
          },
          {
            question: 'Coin change: minimum number of coins',
            idea: 'Same loop direction, but the cell stores a minimum and starts at infinity. Unlimited supply is why the loop is upward; a limited supply would be 0/1 or bounded knapsack.',
          },
          {
            question: 'Number of ordered sequences of coins that sum to W',
            idea: 'Swap the loops. For w from 1 to W, for each coin, add dp[w − coin]. 1+2 and 2+1 become different.',
          },
        ],
      },
      {
        title: 'Subset-sum bitset',
        whatItIs: [
          'When the DP value is a boolean "can I make this sum?", the row is a bit vector of length W+1. Taking an item of weight wt is a shift of the current bitset by wt, OR-ed back into itself. The shift means "every sum I could already make, I can also make plus wt." OR-ing into the same set, after the shift is computed from the old bits, adds the new sums without a downward loop.',
          'Machine words hold 64 bits. A shift-and-or of a length-W bitset is O(W / 64). N items cost O(NW / 64). At W = 10⁵ and N = 1000 this is a large speedup over the boolean array, and it is often the difference between passing and failing. It does not compute values, only reachability, unless you keep one bitset per value bit or another trick.',
        ],
        bruteForce: {
          title: 'Boolean array with the downward loop',
          explanation: [
            'dp[0] = true. For each weight, for s from W down to weight, dp[s] = dp[s] or dp[s − weight]. Correct, O(NW) boolean operations. Each operation is cheap but there are NW of them, and the constant is one per cell rather than one per 64 cells.',
            'This is the right code when W is small or when you are still debugging the sums. Switch to the bitset when NW approaches 10⁸ or more and the DP is boolean.',
            'Memory is O(W) bytes, or O(W) bits if you pack them yourself.',
          ],
          timeComplexity: 'O(NW)',
          spaceComplexity: 'O(W)',
          pseudocode: `dp[0] = true
for wt in weights:
    for s = W down to wt:
        if dp[s - wt]: dp[s] = true`,
          cpp: `bool subsetArray(const vector<int>& wt, int W) {
    vector<char> dp(W + 1, 0);
    dp[0] = 1;
    for (int x : wt)
        for (int s = W; s >= x; --s) dp[s] = dp[s] || dp[s - x];
    return dp[W];
}`,
          python: `def subset_array(wt: list[int], W: int) -> bool:
    dp = [False] * (W + 1)
    dp[0] = True
    for x in wt:
        for s in range(W, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[W]`,
        },
        improved: {
          title: 'Shift the bitset by the weight and OR it back',
          explanation: [
            'In C++, bitset<W+1> bits; bits[0] = 1. For each weight x, bits |= (bits << x). The left shift is computed from the old value in the language’s expression rules for bitset, and the OR writes the sums that include one more copy of x. Because each item is applied once, this is 0/1, not unbounded. Doing it twice would allow two copies.',
            'Time is O(NW / 64), memory O(W / 64) words. W must be a compile-time constant for std::bitset, so use the maximum W from the constraints. In Python, the built-in int is an arbitrary-precision bitset: mask |= mask << x, then mask &= (1 << (W+1)) - 1 so bits above W do not grow forever.',
            'The bit for sum s is (bits >> s) & 1, or bits[s] in C++. If you need the count of subsets, a bitset is the wrong structure; counts collide inside a single bit. Keep integers then.',
          ],
          timeComplexity: 'O(NW / 64)',
          spaceComplexity: 'O(W / 64) words',
          pseudocode: `bits = 1            # only sum 0
for x in weights:
    bits = bits OR (bits << x)
    keep only bits 0..W
return whether bit W is set`,
          cpp: `bool subsetBitset(const vector<int>& wt, int W) {
    // W must be <= MAX. Illustrates the shift; size the bitset to the constraint.
    bitset<100001> bits;
    bits[0] = 1;
    for (int x : wt) bits |= (bits << x);
    return bits[W];
}`,
          python: `def subset_bitset(wt: list[int], W: int) -> bool:
    bits = 1
    limit = (1 << (W + 1)) - 1
    for x in wt:
        bits = (bits | (bits << x)) & limit
    return (bits >> W) & 1 == 1`,
        },
        questions: [
          {
            question: 'Can a subset of the weights sum to exactly T?',
            idea: 'Bitset shift-or once per weight. Test bit T. Downward boolean DP is the same algorithm before the word-size speedup.',
          },
          {
            question: 'Partition into two subsets with equal sum',
            idea: 'The total must be even, and bit T/2 must be set. You do not search pairs of subsets.',
          },
          {
            question: 'Count the number of subsets with sum T',
            idea: 'A bit cannot count. Use the integer DP. If the count is only needed modulo 2, the bitset is enough and parity is the bit.',
          },
        ],
      },
    ],
  },

  'pattern-dp-grid-interval': {
    whatIsPattern: [
      'Grid DP walks cells in an order that already knows the cells a transition reads. On a grid where you only move right or down, the cell (r, c) depends on (r−1, c) and (r, c−1). Filling rows from top to bottom and each row from left to right respects that. The answer at the opposite corner is the number of paths, the minimum path sum, or the minimum health you must start with, depending on the recurrence.',
      'Interval DP is the same idea on a segment. A problem on [L, R] is solved by trying the last operation inside it: the last slime you merge, the last balloon you burst, the root of a subtree whose inorder is [L, R]. That last operation splits the interval into two strictly smaller intervals that are already solved. You therefore iterate by length, from 1 up to N, and for each length try every start and every split point.',
      'Both are "the state is a region, the transition enumerates the boundary of the region." Grid states are O(RC) and transitions are O(1), so the DP is O(RC). Interval states are O(N²) and each tries O(N) splits, so the DP is O(N³). If N is 500, N³ is 1.25×10⁸ and sits on the edge of a time limit. If N is 5000, interval DP in this form does not pass.',
    ],
    subpatterns: [
      {
        title: 'Paths on a grid',
        whatItIs: [
          'From the top-left you may step down or right, staying inside the grid, and you want the number of ways to the bottom-right, modulo a prime, or the cheapest sum. dp[r][c] = dp[r−1][c] + dp[r][c−1], with a blocked cell forced to 0. The first row and first column have only one incoming direction, so they are prefixes of the edge.',
          'Minimum path sum replaces the sum of ways with the minimum of the two predecessors, plus the cell’s cost. The order of filling does not change. A path that may also move up or left is not this DP; that graph has cycles in the dependency and needs a shortest-path algorithm if costs are positive.',
        ],
        bruteForce: {
          title: 'Recurse every path',
          explanation: [
            'From (r, c), recurse down and right until you leave the grid or reach the target, and count arrivals. There is no memo. The number of paths in an open grid is C(R+C−2, R−1), and the recursion tree is even larger because it re-expands shared suffixes. A 20×20 grid is already too big.',
            'The recursion with memo on (r, c) is the DP. Writing it top-down is fine. The brute force is the version that forgets the memo and also forgets that two paths reaching the same cell share a suffix count.',
            'Stack depth is R+C, which is acceptable; the time is not.',
          ],
          timeComplexity: 'Exponential in R+C',
          spaceComplexity: 'O(R + C) stack',
          pseudocode: `function ways(r, c):
    if r == R-1 and c == C-1: return 1
    ans = 0
    if r+1 < R: ans += ways(r+1, c)
    if c+1 < C: ans += ways(r, c+1)
    return ans`,
          cpp: `long long waysSlow(int r, int c, int R, int C) {
    if (r == R - 1 && c == C - 1) return 1;
    long long ans = 0;
    if (r + 1 < R) ans += waysSlow(r + 1, c, R, C);
    if (c + 1 < C) ans += waysSlow(r, c + 1, R, C);
    return ans;
}`,
          python: `def ways_slow(r: int, c: int, R: int, C: int) -> int:
    if r == R - 1 and c == C - 1:
        return 1
    ans = 0
    if r + 1 < R:
        ans += ways_slow(r + 1, c, R, C)
    if c + 1 < C:
        ans += ways_slow(r, c + 1, R, C)
    return ans`,
        },
        improved: {
          title: 'Fill each cell from the top and the left',
          explanation: [
            'Create a table of zeros. Set dp[0][0] = 1, unless that cell is blocked. For each cell in row-major order, if it is blocked leave it 0; otherwise add dp[r−1][c] when r > 0 and dp[r][c−1] when c > 0. Take the sums modulo MOD if required. The bottom-right cell is the answer.',
            'Why the order works: both predecessors have smaller row+column, so they were filled earlier. Time O(RC), memory O(RC). A rolling row reduces memory to O(C) when you do not need the whole table later. Blocked cells must be applied before the additions, or a path will walk through a wall and then get zeroed too late.',
            'Minimum sum uses the same loops with min, and dp[0][0] = cost[0][0]. Initialize a missing predecessor as infinity so min does not treat 0 as a real path. A common bug is leaving the rest of the table at 0, which makes every min collapse to 0.',
          ],
          timeComplexity: 'O(RC)',
          spaceComplexity: 'O(RC), or O(C) with a rolling row',
          pseudocode: `dp[0][0] = 1
for r = 0 to R-1:
    for c = 0 to C-1:
        if blocked[r][c]: dp[r][c] = 0; continue
        if r > 0: dp[r][c] += dp[r-1][c]
        if c > 0: dp[r][c] += dp[r][c-1]
return dp[R-1][C-1]`,
          cpp: `long long gridWays(const vector<vector<int>>& blocked) {
    int R = (int)blocked.size(), C = (int)blocked[0].size();
    vector<vector<long long>> dp(R, vector<long long>(C, 0));
    if (!blocked[0][0]) dp[0][0] = 1;
    for (int r = 0; r < R; ++r)
        for (int c = 0; c < C; ++c) {
            if (blocked[r][c]) { dp[r][c] = 0; continue; }
            if (r) dp[r][c] += dp[r - 1][c];
            if (c) dp[r][c] += dp[r][c - 1];
        }
    return dp[R - 1][C - 1];
}`,
          python: `def grid_ways(blocked: list[list[int]]) -> int:
    R, C = len(blocked), len(blocked[0])
    dp = [[0] * C for _ in range(R)]
    if not blocked[0][0]:
        dp[0][0] = 1
    for r in range(R):
        for c in range(C):
            if blocked[r][c]:
                dp[r][c] = 0
                continue
            if r:
                dp[r][c] += dp[r - 1][c]
            if c:
                dp[r][c] += dp[r][c - 1]
    return dp[R - 1][C - 1]`,
        },
        questions: [
          {
            question: 'Number of paths from the top-left to the bottom-right moving only right and down',
            idea: 'Add the two predecessors. Modulo if the statement says so. A blocked cell contributes 0 and does not forward a path.',
          },
          {
            question: 'Minimum path sum, or maximum path sum with non-negative cell values',
            idea: 'Replace addition of ways by min or max of the predecessors, plus the cell. Initialize missing sides to infinity for min, and do not leave them at 0.',
          },
          {
            question: 'Paths that may move in all four directions',
            idea: 'This DP’s order is no longer valid. If every move has positive cost, Dijkstra on the grid. If moves are free except obstacles, BFS.',
          },
        ],
      },
      {
        title: 'Interval DP by the last operation',
        whatItIs: [
          'Let dp[L][R] be the best cost to solve the inclusive segment from L to R. A length-1 segment is the base case, often 0 if there is nothing to merge. For a longer segment, choose k in L..R−1, solve [L, k] and [k+1, R] first, and pay a cost that depends on the statement, commonly the sum of the whole segment. dp[L][R] is the min over k.',
          'You must fill shorter lengths before longer ones. Iterating L and R in the wrong order reads a dp cell that is still zero and looks like a free solution. Length as the outer loop makes the dependency obvious.',
        ],
        bruteForce: {
          title: 'Recurse on every split without memo',
          explanation: [
            'The recurrence that tries every k is already the algorithm. Without storing dp[L][R], each segment re-solves its subsegments. The recursion tree is exponential, Catalan-shaped, the same blow-up as a naive matrix-chain or a naive binary-search-tree enumeration.',
            'Memoizing the recursion is optimal interval DP and runs in O(N³). The brute force is the memo-less recursion, or an O(N²) state that still loops k but recomputes the segment sum from scratch in O(N), turning the whole thing into O(N⁴). Precompute prefix sums so the cost of a segment is O(1).',
            'Stack depth of the naive recursion is N, and it will not finish for N = 40.',
          ],
          timeComplexity: 'Exponential without memo; O(N⁴) if the segment cost is recomputed inside an otherwise memoized DP',
          spaceComplexity: 'O(N²) once memoized',
          pseudocode: `function cost(L, R):
    if L == R: return 0
    best = infinity
    for k = L to R - 1:
        best = min(best, cost(L, k) + cost(k + 1, R) + sum(L, R))
    return best`,
          cpp: `long long costSlow(int L, int R, const vector<long long>& pref) {
    if (L == R) return 0;
    long long best = (1LL << 62);
    long long sum = pref[R + 1] - pref[L];
    for (int k = L; k < R; ++k)
        best = min(best, costSlow(L, k, pref) + costSlow(k + 1, R, pref) + sum);
    return best;
}`,
          python: `def cost_slow(L: int, R: int, pref: list[int]) -> int:
    if L == R:
        return 0
    total = pref[R + 1] - pref[L]
    best = 10**18
    for k in range(L, R):
        best = min(best, cost_slow(L, k, pref) + cost_slow(k + 1, R, pref) + total)
    return best`,
        },
        improved: {
          title: 'Increase the interval length, try every split, O(1) segment sum',
          explanation: [
            'Build a prefix sum so sum(L, R) = pref[R+1] − pref[L]. Set dp[i][i] = 0. For length from 2 to N, for L from 0 to N−length, let R = L+length−1. Try every k from L to R−1 and take the min of dp[L][k] + dp[k+1][R] + sum(L, R).',
            'There are O(N²) states and O(N) splits, so the time is O(N³). Memory is O(N²). Every subsegment used in the transition is shorter than length, so it was computed in an earlier outer iteration. That is the proof you are not reading zeros.',
            'Knuth optimization and divide-and-conquer optimization reduce some of these recurrences to O(N²) when the optimal k is monotone. Do not apply them until you have checked the quadrangle inequality or the opt-monotone condition. The plain O(N³) is the version to write first, and it is what N ≤ 400 usually expects.',
          ],
          timeComplexity: 'O(N³)',
          spaceComplexity: 'O(N²)',
          pseudocode: `pref = prefix sums of A
dp[i][i] = 0
for len = 2 to N:
    for L = 0 to N - len:
        R = L + len - 1
        dp[L][R] = infinity
        for k = L to R - 1:
            dp[L][R] = min(dp[L][R], dp[L][k] + dp[k+1][R] + pref[R+1] - pref[L])
return dp[0][N-1]`,
          cpp: `long long mergeSlimes(const vector<long long>& a) {
    int n = (int)a.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 2; len <= n; ++len)
        for (int L = 0; L + len - 1 < n; ++L) {
            int R = L + len - 1;
            dp[L][R] = (1LL << 62);
            long long sum = pref[R + 1] - pref[L];
            for (int k = L; k < R; ++k)
                dp[L][R] = min(dp[L][R], dp[L][k] + dp[k + 1][R] + sum);
        }
    return dp[0][n - 1];
}`,
          python: `def merge_slimes(a: list[int]) -> int:
    n = len(a)
    pref = [0]
    for x in a:
        pref.append(pref[-1] + x)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for L in range(n - length + 1):
            R = L + length - 1
            total = pref[R + 1] - pref[L]
            dp[L][R] = min(dp[L][k] + dp[k + 1][R] + total for k in range(L, R))
    return dp[0][n - 1]`,
        },
        questions: [
          {
            question: 'Minimum cost to merge a line of slimes, paying the combined sum at each merge',
            idea: 'Interval DP, length outer loop, prefix sums so the merge cost is O(1). Base case length 1 costs 0.',
          },
          {
            question: 'Burst balloons, or matrix chain multiplication',
            idea: 'The last balloon, or the last matrix multiply, is the split. The cost formula changes; the loop structure does not. Watch the sentinel balloons of value 1 that the usual statement adds outside the array.',
          },
          {
            question: 'Optimal BST cost, or minimum cost to cut a stick at given positions',
            idea: 'Sort the cut positions and add the two ends. An interval of cuts pays (right end − left end) plus the two subproblems. Still O(N³) over the number of cuts, not over the stick length.',
          },
        ],
      },
      {
        title: 'When the grid gains a second agent',
        whatItIs: [
          'Two people walking from the top-left, both only moving right or down, collecting cherries, is not two independent grid DPs: they interact when they stand on the same cell. The state can be (r1, c1, r2, c2), which is O(R²C²) and too big. Because both take the same number of steps if they start together, the step r1+c1 equals r2+c2. Store (step, r1, r2) and recover the columns. That is O(R · R · (R+C)) which for a square grid is O(N³).',
          'The reduction is the lesson. A 4D grid DP is often a 3D DP wearing extra coordinates that are sums of the others. Write the equality before you allocate the array.',
        ],
        bruteForce: {
          title: 'Four-dimensional state',
          explanation: [
            'dp[r1][c1][r2][c2] is the best collection with the two agents at those cells, having taken the same number of steps. Filling it is O(R²C²) states times a constant number of previous moves. On a 50×50 grid that is about 6×10⁶ states, which may pass, and on a 200×200 grid it will not. Memory of four dimensions is the usual failure even when time might survive: 50⁴ integers is tens of megabytes and 100⁴ does not fit.',
            'The recurrence is otherwise the right one. The improved version stores the same information under fewer indices. It is not a different problem.',
            'Use the 4D table only to test the compressed one on a 5×5 grid.',
          ],
          timeComplexity: 'O(R²C²)',
          spaceComplexity: 'O(R²C²)',
          pseudocode: `state = (r1, c1, r2, c2) with r1 + c1 == r2 + c2
transition from the four combinations of {up, left} for each agent`,
          cpp: `// 4D allocation is the brute force. Do not ship it when R and C are both large.
// The compressed loop below is the one to implement.`,
          python: `def four_d_too_big(R: int, C: int) -> int:
    return R * C * R * C`,
        },
        improved: {
          title: 'Drop the column that the step count already determines',
          explanation: [
            'Let s be the number of steps from the origin, s = r + c. For a fixed s, choosing r1 and r2 determines c1 = s − r1 and c2 = s − r2. The state is dp[s][r1][r2], or you roll s because s depends only on s−1. Reject a state whose column falls outside the grid.',
            'The transition looks at the previous step: each agent came from row r or row r−1 (down or right). Four combinations. Add the cell value at agent 1, and add agent 2’s cell only when the two are not on the same cell, otherwise you would collect the same cherry twice.',
            'Time O((R+C) · R · R) for a rectangular grid if you index by rows, which is O(N³) when R = C = N. Memory O(R²) with a rolling step. This is the pattern to remember: if two coordinates sum to a third, do not store all three.',
          ],
          timeComplexity: 'O((R + C) R²) when both agents are indexed by row',
          spaceComplexity: 'O(R²) rolling',
          pseudocode: `for s in 0 .. R+C-2:
    for r1 in valid rows with column s-r1 inside the grid:
        for r2 in valid rows:
            best = max over previous rows pr1 in {r1-1, r1}, pr2 in {r2-1, r2}
                    of dp[pr1][pr2]
            add grid[r1][s-r1]
            if (r1, c1) != (r2, c2): add grid[r2][s-r2]
            dp[r1][r2] = best`,
          cpp: `// Sketch of the index arithmetic, not a full cherry-pickup solver.
inline bool inside(int r, int c, int R, int C) {
    return r >= 0 && c >= 0 && r < R && c < C;
}
// c = s - r. Store only (r1, r2) for the current and previous step.`,
          python: `def columns(s: int, r1: int, r2: int) -> tuple[int, int]:
    return s - r1, s - r2`,
        },
        questions: [
          {
            question: 'Two agents collecting values on a grid, moving only toward the opposite corner',
            idea: 'Compress (r1, c1, r2, c2) with the shared step s = r+c. Add a shared cell once.',
          },
          {
            question: 'Edit distance, which is a grid in disguise',
            idea: 'dp[i][j] is the cost to match the first i characters of A with the first j of B. Predecessors are insert, delete, and replace: (i, j−1), (i−1, j), (i−1, j−1). Fill in the same order as a grid. Time O(|A|·|B|).',
          },
          {
            question: 'Longest common subsequence',
            idea: 'Same grid. On a match, dp[i−1][j−1] + 1. On a mismatch, the max of the top and the left. It is not interval DP and it is not O(N³) unless you are solving something heavier.',
          },
        ],
      },
    ],
  },

  'pattern-dp-bitmask-digit': {
    whatIsPattern: [
      'A bitmask DP uses an integer as a set. Bit i set means element i is used, visited, or assigned. For N ≤ 20 the set has 2^N states, about a million at N = 20. A transition that tries every unused element is O(N · 2^N). A transition that tries every submask is O(3^N). Both are standard and both die at N = 24 or so. The skill is naming what the mask means before writing the loop.',
      'Digit DP counts numbers in [0, R] with a property of their decimal digits, without walking through every integer. The state is (position, tight, started, extra). tight is true when the prefix so far equals R’s prefix, so the next digit cannot exceed R’s digit. started is false while you are still in leading zeros, which must not count as digits. extra is the property: sum modulo D, last digit, mask of used digits.',
      'Count(L, R) = count(R) − count(L−1). Computing the range directly duplicates the tight logic and is where off-by-ones hide. Handle L = 0 as a separate empty count.',
    ],
    subpatterns: [
      {
        title: 'Traveling salesman and assignment masks',
        whatItIs: [
          'TSP on N cities: dp[mask][u] is the minimum cost of a path that starts at city 0, visits exactly the cities in mask, and ends at u. The transition tries the previous city v in the mask. Time O(N² · 2^N), memory O(N · 2^N). N = 16 is comfortable, N = 20 is tight on memory if you store ints carelessly.',
          'Assigning N workers to N jobs is the same shape with one fewer dimension if the set of jobs is the mask and the worker index is the number of bits, or you store dp[mask] only: when mask has k bits set, you are assigning worker k. That is O(N · 2^N).',
        ],
        bruteForce: {
          title: 'Permute the cities',
          explanation: [
            'Try every order of the N−1 cities after the start, add the edge costs, and add the return edge if the tour must close. There are (N−1)! orders. At N = 10 that is about 3×10⁵ and fine. At N = 15 it is 8×10¹⁰ and dead. The permutation is the definition of the tour, so it is the right checker for the DP.',
            'Held-Karp is not asymptotically as good as some geometric approximations, but those approximations are not exact. If the statement wants the exact minimum, the mask DP or the factorial search are the exact tools, and the mask wins as soon as N passes about 11.',
            'Memory of the permutation search is O(N) for the current order.',
          ],
          timeComplexity: 'O(N!)',
          spaceComplexity: 'O(N)',
          pseudocode: `best = infinity
for every permutation p of cities 1..N-1:
    cost = dist[0][p[0]]
    for i in 1 .. N-2: cost += dist[p[i-1]][p[i]]
    cost += dist[p[N-2]][0]
    best = min(best, cost)`,
          cpp: `long long tspBrute(const vector<vector<long long>>& dist) {
    int n = (int)dist.size();
    vector<int> p(n - 1);
    iota(p.begin(), p.end(), 1);
    long long best = (1LL << 62);
    do {
        long long cost = dist[0][p[0]];
        for (int i = 1; i < n - 1; ++i) cost += dist[p[i - 1]][p[i]];
        cost += dist[p[n - 2]][0];
        best = min(best, cost);
    } while (next_permutation(p.begin(), p.end()));
    return best;
}`,
          python: `import itertools

def tsp_brute(dist: list[list[int]]) -> int:
    n = len(dist)
    best = 10**18
    for p in itertools.permutations(range(1, n)):
        cost = dist[0][p[0]]
        for i in range(1, n - 1):
            cost += dist[p[i - 1]][p[i]]
        cost += dist[p[-1]][0]
        best = min(best, cost)
    return best`,
        },
        improved: {
          title: 'Held-Karp: mask plus the city you ended in',
          explanation: [
            'dp[1][0] = 0 if bit 0 means city 0 is visited and you are there, with cost 0. For each mask, for each end u in the mask, for each v not in the mask, relax dp[mask | (1<<v)][v] with dp[mask][u] + dist[u][v]. Iterate masks in increasing order so a submask path is ready; increasing integer order does this because adding a bit increases the mask.',
            'The closed tour is the min over u of dp[(1<<N)−1][u] + dist[u][0]. Time O(N² 2^N). Memory O(N 2^N). Use 32-bit only if costs fit; tour costs often need 64-bit.',
            'If the start is fixed you do not need N separate DPs. If every city may start, either add a dummy city or run the DP N times and accept another factor N, which usually means N must be smaller. Skipping the "u must be in the mask" check reads a garbage layer and produces a wrong minimum that still looks plausible.',
          ],
          timeComplexity: 'O(N² · 2^N)',
          spaceComplexity: 'O(N · 2^N)',
          pseudocode: `dp[mask][u] = infinity
dp[1][0] = 0
for mask in 0 .. (1<<N) - 1:
    for u in 0 .. N-1:
        if dp[mask][u] is infinity or bit u not in mask: continue
        for v in 0 .. N-1:
            if bit v in mask: continue
            nmask = mask | (1 << v)
            dp[nmask][v] = min(dp[nmask][v], dp[mask][u] + dist[u][v])
return min over u of dp[(1<<N)-1][u] + dist[u][0]`,
          cpp: `long long tsp(const vector<vector<long long>>& dist) {
    int n = (int)dist.size();
    const long long INF = (1LL << 60);
    vector<vector<long long>> dp(1 << n, vector<long long>(n, INF));
    dp[1][0] = 0;
    for (int mask = 0; mask < (1 << n); ++mask)
        for (int u = 0; u < n; ++u) if ((mask & (1 << u)) && dp[mask][u] < INF)
            for (int v = 0; v < n; ++v) if (!(mask & (1 << v)))
                dp[mask | (1 << v)][v] = min(dp[mask | (1 << v)][v], dp[mask][u] + dist[u][v]);
    long long best = INF;
    int full = (1 << n) - 1;
    for (int u = 0; u < n; ++u) best = min(best, dp[full][u] + dist[u][0]);
    return best;
}`,
          python: `def tsp(dist: list[list[int]]) -> int:
    n = len(dist)
    INF = 10**18
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1 << n):
        for u in range(n):
            if not (mask & (1 << u)) or dp[mask][u] >= INF:
                continue
            for v in range(n):
                if mask & (1 << v):
                    continue
                nmask = mask | (1 << v)
                dp[nmask][v] = min(dp[nmask][v], dp[mask][u] + dist[u][v])
    full = (1 << n) - 1
    return min(dp[full][u] + dist[u][0] for u in range(n))`,
        },
        questions: [
          {
            question: 'Shortest Hamiltonian cycle, N ≤ 16',
            idea: 'dp[mask][end]. Close the tour with the edge back to the start. Factorial search only for N ≤ 10.',
          },
          {
            question: 'Assign each worker one job, minimum cost or number of ways',
            idea: 'dp[mask] where the worker index is popcount(mask). Try every unset bit as that worker’s job. Ways use addition instead of min. Time O(N 2^N).',
          },
          {
            question: 'Visit every node of a small graph',
            idea: 'Same DP, with dist[u][v] = infinity when the edge is absent. Precompute all-pairs if the path may use intermediate nodes that are not "visits"; do not confuse "visit every city" with "walk edges of a sparse graph" if revisits are forbidden, which is exactly the mask.',
          },
        ],
      },
      {
        title: 'Digit DP',
        whatItIs: [
          'Write R as a decimal string. At position i (from the left), you choose digit d. If tight is on, d is at most s[i]. The next tight is on only if tight was on and d equals s[i]. started becomes true once d is nonzero, or stays true. Leading zeros while started is false do not update "last digit" or "count of digits," but they do advance the position.',
          'The extra state is whatever the property needs, and it must be small. Sum modulo D is D states. A mask of which digits appeared is 2^10. Both together with position (≤ 18 for a 64-bit integer, or the string length) and tight and started is the size of the DP. Memoize the tuple.',
        ],
        bruteForce: {
          title: 'Loop from 0 to R and test the property',
          explanation: [
            'For x from 0 to R, check the digit property and count successes. This is O(R · digits). It is the right answer when R ≤ 10⁷. Digit DP exists because R can be 10¹⁸, or a string of 10⁴ digits, where the loop never starts.',
            'The loop is also the checker. Generate random R up to 10⁵, compare the loop with the DP, and you will catch a tight-flag bug before you submit. Those bugs are almost never visible on the sample.',
            'Memory of the loop is O(1).',
          ],
          timeComplexity: 'O(R · length)',
          spaceComplexity: 'O(1)',
          pseudocode: `count = 0
for x = 0 to R:
    if property(digits of x): count += 1`,
          cpp: `long long countSlow(long long R, int D) {
    long long cnt = 0;
    for (long long x = 0; x <= R; ++x) {
        long long s = 0, y = x;
        if (y == 0) s = 0;
        while (y) { s += y % 10; y /= 10; }
        if (s % D == 0) ++cnt;
    }
    return cnt;
}`,
          python: `def count_slow(R: int, D: int) -> int:
    return sum(1 for x in range(R + 1) if sum(int(ch) for ch in str(x)) % D == 0)`,
        },
        improved: {
          title: 'Position, tight, started, and the property',
          explanation: [
            'Memoize dfs(i, tight, started, mod). At the end of the string return 1 if mod == 0 (and decide whether the number 0 should count). At position i, let limit be 9, or s[i] if tight. For d from 0 to limit, compute the next mod as (mod + d) % D only once the number has started or d is nonzero; leading zeros should not be required to satisfy a "no leading zero" property, but they do not change a digit sum. Recurse with next tight = tight and d == limit.',
            'The number of states is length · 2 · 2 · D. Each tries at most 10 digits. For a 64-bit R and D ≤ 100 this is trivial. For a string of length 10⁴ you still need D small. Time is O(length · D · 10) after memo.',
            'count(R) includes 0 if your base case says so. count(L, R) = count(R) − count(L−1). Build L−1 as a string carefully when L is 0: the count up to −1 is 0, you do not decrement the string "0" into a negative length mess. Also do not convert a 10⁴-digit string to an integer.',
          ],
          timeComplexity: 'O(length · D · 10) states times a constant',
          spaceComplexity: 'O(length · D)',
          pseudocode: `function dfs(i, tight, mod):
    if i == length: return mod == 0
    if memo[i][tight][mod] exists: return it
    limit = tight ? s[i] : 9
    ans = 0
    for d = 0 to limit:
        ans += dfs(i + 1, tight and d == limit, (mod + d) % D)
    store ans
    return ans
return dfs(0, true, 0)`,
          cpp: `long long digitSumMod(string s, int D) {
    int n = (int)s.size();
    vector<vector<vector<long long>>> memo(n, vector<vector<long long>>(2, vector<long long>(D, -1)));
    function<long long(int,int,int)> dfs = [&](int i, int tight, int mod) -> long long {
        if (i == n) return mod == 0;
        long long& slot = memo[i][tight][mod];
        if (slot != -1) return slot;
        int limit = tight ? s[i] - '0' : 9;
        long long ans = 0;
        for (int d = 0; d <= limit; ++d)
            ans += dfs(i + 1, tight && d == limit, (mod + d) % D);
        return slot = ans;
    };
    return dfs(0, 1, 0);
}`,
          python: `from functools import lru_cache

def digit_sum_mod(s: str, D: int) -> int:
    n = len(s)
    @lru_cache(None)
    def dfs(i: int, tight: int, mod: int) -> int:
        if i == n:
            return int(mod == 0)
        limit = int(s[i]) if tight else 9
        ans = 0
        for d in range(limit + 1):
            ans += dfs(i + 1, int(tight and d == limit), (mod + d) % D)
        return ans
    return dfs(0, 1, 0)`,
        },
        questions: [
          {
            question: 'Count integers in [L, R] whose digits sum to a multiple of D',
            idea: 'Digit DP to R minus digit DP to L−1. State is position, tight, and sum modulo D. Include 0 consistently on both sides so it cancels or counts once, matching the statement.',
          },
          {
            question: 'Count numbers with no repeated digits, or with a given digit mask',
            idea: 'Replace the modulo with a 2^10 mask of used digits. Reject a digit whose bit is already set. Leading zeros must not set a bit if they are not real digits; the started flag handles that.',
          },
          {
            question: 'Sum of all valid numbers, not just the count',
            idea: 'The DP value becomes a pair (count, sum). When you place digit d at a known place value, add d · place · (ways in the suffix) to the sum. The tight logic is unchanged.',
          },
        ],
      },
      {
        title: 'Submask enumeration inside a mask DP',
        whatItIs: [
          'Some transitions need every subset of the current mask, not every single element. Matching a group of people, or splitting a set into two labeled halves, loops for (sub = mask; ; sub = (sub − 1) & mask) and breaks when sub becomes 0 after processing it. The total number of (mask, submask) pairs over all masks is 3^N, because each element is in the submask, in the mask but not the submask, or in neither.',
          '3^20 is about 3.4×10⁹, which is too slow. 3^15 is about 1.4×10⁷, which is fine. This is why the constraint N ≤ 15 often means submasks and N ≤ 20 means single-bit transitions.',
        ],
        bruteForce: {
          title: 'Loop every integer and test whether it is a submask',
          explanation: [
            'For each mask, for sub in 0..mask, if (sub & mask) == sub, it is a subset. You spend O(2^N) per mask and O(4^N) overall. The test is correct and wasteful: most integers are not subsets. At N = 15, 4^15 is about 10⁹ and usually fails, while 3^15 passes.',
            'This loop is what people write first because it looks like the definition. The faster enumeration generates only the subsets.',
            'Memory is whatever the DP table is, often O(2^N).',
          ],
          timeComplexity: 'O(4^N)',
          spaceComplexity: 'O(2^N)',
          pseudocode: `for mask in 0 .. (1<<N) - 1:
    for sub in 0 .. mask:
        if (sub & mask) == sub:
            transition(mask, sub)`,
          cpp: `void allSubSlow(int n, const function<void(int,int)>& visit) {
    for (int mask = 0; mask < (1 << n); ++mask)
        for (int sub = 0; sub <= mask; ++sub)
            if ((sub & mask) == sub) visit(mask, sub);
}`,
          python: `def all_sub_slow(n: int):
    pairs = []
    for mask in range(1 << n):
        for sub in range(mask + 1):
            if (sub & mask) == sub:
                pairs.append((mask, sub))
    return pairs`,
        },
        improved: {
          title: 'Walk only the bits that are inside the mask',
          explanation: [
            'for (int sub = mask; ; sub = (sub - 1) & mask) { use sub; if (sub == 0) break; }. Subtracting 1 flips the trailing ones of sub, and AND mask turns off anything outside the mask, so the next value is the next subset in decreasing order. Including 0 is why the break is after the body, not a while (sub) that would skip the empty subset.',
            'Over all masks the nested loops run 3^N times. You still multiply by the work inside. If the inside is O(1), N = 15 is safe and N = 18 is about 3.8×10⁸, only sometimes acceptable. Memory for a table over masks is O(2^N).',
            'A frequent bug is sub = (sub - 1) & mask without the break on zero, which loops forever because (0 − 1) & mask returns mask. Write the break first.',
          ],
          timeComplexity: 'O(3^N) pairs, times the inner work',
          spaceComplexity: 'O(2^N) if you store a value per mask',
          pseudocode: `for mask in 0 .. (1<<N) - 1:
    sub = mask
    while true:
        transition(mask, sub)
        if sub == 0: break
        sub = (sub - 1) AND mask`,
          cpp: `void allSubmasks(int n, const function<void(int,int)>& visit) {
    for (int mask = 0; mask < (1 << n); ++mask) {
        for (int sub = mask;; sub = (sub - 1) & mask) {
            visit(mask, sub);
            if (sub == 0) break;
        }
    }
}`,
          python: `def all_submasks(n: int):
    for mask in range(1 << n):
        sub = mask
        while True:
            yield mask, sub
            if sub == 0:
                break
            sub = (sub - 1) & mask`,
        },
        questions: [
          {
            question: 'DP over subsets where a transition splits the set into two groups',
            idea: 'Enumerate submasks in 3^N. Check the constraint N before choosing this. Single-bit transitions are N·2^N and allow a larger N.',
          },
          {
            question: 'Sum over subsets, as a preview of SOS DP',
            idea: 'If the only goal is "for every mask, the sum of values of its submasks," do not run the 3^N loop. SOS DP computes all of those sums in O(N · 2^N). That is the next pattern.',
          },
          {
            question: 'Iterate the supermasks of a fixed set',
            idea: 'The dual loop adds a bit outside the mask instead of clearing a bit inside it. for (int sup = mask; sup < (1<<N); sup = (sup + 1) | mask). Same care around termination.',
          },
        ],
      },
    ],
  },

  'pattern-dp-sos-optimization': {
    whatIsPattern: [
      'Several "DP optimizations" are really a change in what you count. Contribution technique asks, for each element, how many answers include it, and adds element times that count. You never build the objects. SOS DP asks, for every mask, for the sum of a function over all submasks, and fills those 2^N answers in O(N · 2^N) instead of O(3^N). Prefix-sum DP turns a transition "sum of dp[j] for j in a window" into a difference of prefix sums, so each state is O(1) after an O(N) prefix.',
      'They share a test: the slow version is correct and already polynomial, and the fast version removes a factor you can point at. If you cannot write the slow formula, the optimization has nothing to optimize. Convex hull trick and Knuth optimization belong to this family too, but only after the naive DP and the monotone condition are both written down.',
      'The contribution version is the one most often missed in contests, because the problem looks like "sum something over all subarrays" and people start a loop over subarrays. Ask how many subarrays contain index i. On an array of length N the answer is (i+1) · (N−i), the choices of the left end times the choices of the right end.',
    ],
    subpatterns: [
      {
        title: 'Contribution technique',
        whatItIs: [
          'The total is a sum, over many objects, of a value that itself is a sum over elements. Swap the order. Total = sum over elements of (element · number of objects that include it). Linearity is the whole proof. It works for expectations too: the expected value of a sum is the sum of expected values, even when the events are dependent.',
          'The hard part is counting the objects that include the element. For subarrays that is a product of two independent choices. For subsets it is 2^(N−1), because every other element is free. For pairs (i, j) with j > i and a condition, it is the number of valid partners, which may itself need a sorted scan.',
        ],
        bruteForce: {
          title: 'Enumerate the objects and add them up',
          explanation: [
            'To sum the sums of every subarray, loop L and R, add A[L]+…+A[R], and add that to the answer. With a running sum the inner loop is O(1) amortized per pair, so the whole thing is O(N²). Correct, and too slow at N = 10⁵. This is the specification the contribution formula must match on a small array.',
            'Summing the distinct counts of every subarray by rebuilding a set is even slower. Contribution still applies if you can count, for each occurrence, the subarrays in which it is the first or the unique one. That count is a two-pointer or last-seen-index argument, not a new DP.',
            'Memory of the brute force is O(1) extra.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(1)',
          pseudocode: `ans = 0
for L in 0 .. N-1:
    s = 0
    for R in L .. N-1:
        s += A[R]
        ans += s
return ans`,
          cpp: `long long sumOfSubarraySumsBrute(const vector<long long>& a) {
    long long ans = 0;
    int n = (int)a.size();
    for (int L = 0; L < n; ++L) {
        long long s = 0;
        for (int R = L; R < n; ++R) { s += a[R]; ans += s; }
    }
    return ans;
}`,
          python: `def sum_of_subarray_sums_brute(a: list[int]) -> int:
    ans = 0
    for L in range(len(a)):
        s = 0
        for R in range(L, len(a)):
            s += a[R]
            ans += s
    return ans`,
        },
        improved: {
          title: 'Multiply each A[i] by how many subarrays contain it',
          explanation: [
            'Index i can be the right end of any subarray that starts at 0..i, which is i+1 choices, and that subarray can then end at i..N−1, which is N−i choices. Every such subarray includes i exactly once in its sum. So i contributes A[i] · (i+1) · (N−i). Sum over i. Time O(N), memory O(1).',
            'Check it on [3, 1, 2]. Subarray sums are 3, 3+1, 3+1+2, 1, 1+2, 2 = 3, 4, 6, 1, 3, 2, total 19. Contributions: 3·1·3 + 1·2·2 + 2·3·1 = 9 + 4 + 6 = 19. The formula is not an approximation.',
            'Use 64-bit arithmetic. (i+1)·(N−i) is O(N²) and A[i] may be 10⁹, so the product is O(10⁹ N²) and overflows 32-bit immediately. If the answer is required modulo a prime, reduce after each multiplication, and remember that (i+1) and (N−i) are ordinary integers you can mod as well.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1)',
          pseudocode: `ans = 0
for i in 0 .. N-1:
    ans += A[i] * (i + 1) * (N - i)
return ans`,
          cpp: `long long sumOfSubarraySums(const vector<long long>& a) {
    long long ans = 0;
    int n = (int)a.size();
    for (int i = 0; i < n; ++i) ans += a[i] * (i + 1) * (n - i);
    return ans;
}`,
          python: `def sum_of_subarray_sums(a: list[int]) -> int:
    n = len(a)
    return sum(x * (i + 1) * (n - i) for i, x in enumerate(a))`,
        },
        questions: [
          {
            question: 'Sum of all subarray sums',
            idea: 'A[i] times (i+1) times (N−i). 64-bit. This is the template for every later contribution argument.',
          },
          {
            question: 'Sum, over all subarrays, of the minimum in that subarray',
            idea: 'Contribution still, but the count is not (i+1)·(N−i). It is the number of subarrays in which i is the chosen minimum, which the monotonic stack’s left and right bounds give. Multiply, and assign ties to one side.',
          },
          {
            question: 'Expected number of something over a random subset or a random subarray',
            idea: 'Linearity of expectation: indicator of each element or each pair, times its probability, summed. Dependence does not matter. You almost never build the distribution.',
          },
        ],
      },
      {
        title: 'SOS DP: sum over submasks',
        whatItIs: [
          'You have f[mask] for every mask from 0 to 2^N − 1. You want F[mask] = sum of f[sub] over sub ⊆ mask. Doing this naively is O(3^N). SOS fills F for every mask in O(N · 2^N) by adding one bit at a time: after iteration i, F[mask] is the sum of f over submasks that may differ from mask only inside the first i bits.',
          'The same loop with the subset direction reversed computes sums over supermasks. Use it when a compatibility mask "what can I still take?" wants the sum of ways of every subset of the remaining items.',
        ],
        bruteForce: {
          title: 'For each mask, loop its submasks',
          explanation: [
            'The 3^N enumeration computes the definition directly and is acceptable for N ≤ 15 if the inner work is tiny, or N ≤ 12 if it is not. It is the checker for SOS. It becomes the wrong submitted solution at N = 20, where 3^20 is billions and N·2^N is 20 million.',
            'Memory is two arrays of size 2^N, which at N = 20 is a few megabytes per array of 32-bit ints and fine, and at N = 24 is 64 MB per int array. The time, not the memory, is why the naive loop fails first.',
          ],
          timeComplexity: 'O(3^N)',
          spaceComplexity: 'O(2^N)',
          pseudocode: `for mask in 0 .. (1<<N)-1:
    F[mask] = 0
    for each submask sub of mask:
        F[mask] += f[sub]`,
          cpp: `vector<int> sosSlow(const vector<int>& f) {
    int S = (int)f.size();
    vector<int> F(S, 0);
    for (int mask = 0; mask < S; ++mask)
        for (int sub = mask;; sub = (sub - 1) & mask) {
            F[mask] += f[sub];
            if (sub == 0) break;
        }
    return F;
}`,
          python: `def sos_slow(f: list[int]) -> list[int]:
    F = [0] * len(f)
    for mask in range(len(f)):
        sub = mask
        while True:
            F[mask] += f[sub]
            if sub == 0:
                break
            sub = (sub - 1) & mask
    return F`,
        },
        improved: {
          title: 'Add one bit dimension at a time',
          explanation: [
            'Copy f into F. For bit i from 0 to N−1, for every mask, if mask has bit i set, add F[mask without bit i] into F[mask]. After all bits, a value f[sub] has been added along each bit where mask has a 1 and sub has a 0, exactly once for each such path, so F[mask] is the submask sum.',
            'Time O(N · 2^N), memory O(2^N). The order of masks inside one bit must not use an updated neighbor incorrectly: processing masks in increasing order is safe because mask without bit i is smaller and, if you add from the already-updated smaller mask, you are adding the sum over the lower bits, which is what the induction claims. The standard implementation does exactly that.',
            'In-place is correct for the subset zeta transform written this way. If you also need the original f, copy first. The inverse, Möbius over subsets, is the same loop with subtraction, and it recovers f from F. Do not subtract if you only needed the sums.',
          ],
          timeComplexity: 'O(N · 2^N)',
          spaceComplexity: 'O(2^N)',
          pseudocode: `F = copy of f
for i in 0 .. N-1:
    for mask in 0 .. (1<<N)-1:
        if mask has bit i:
            F[mask] += F[mask without bit i]
return F`,
          cpp: `vector<int> sos(vector<int> F) {
    int n = 0, S = (int)F.size();
    while ((1 << n) < S) ++n;
    for (int i = 0; i < n; ++i)
        for (int mask = 0; mask < S; ++mask)
            if (mask & (1 << i)) F[mask] += F[mask ^ (1 << i)];
    return F;
}`,
          python: `def sos(f: list[int]) -> list[int]:
    F = f[:]
    n = (len(F)).bit_length() - 1
    for i in range(n):
        bit = 1 << i
        for mask in range(len(F)):
            if mask & bit:
                F[mask] += F[mask ^ bit]
    return F`,
        },
        questions: [
          {
            question: 'For every mask, the sum of f over its submasks',
            idea: 'SOS in O(N 2^N). Use the 3^N loop only as a test on N ≤ 12.',
          },
          {
            question: 'Count pairs of values whose bitwise AND is 0, or whose OR covers a mask',
            idea: 'Build the frequency of each value as f[mask]. Supermask or submask sums, via the direction of SOS, answer how many partners dominate or fit inside a mask. Map the values into 0..2^B − 1 first; B is the bit width, often 20.',
          },
          {
            question: 'High-dimensional prefix sums on a {0,1}^N grid',
            idea: 'SOS is that prefix sum. If the grid is a normal 2D array, use the 2D prefix from the prefix-sum pattern instead. The bit loop is for the hypercube.',
          },
        ],
      },
      {
        title: 'Prefix sums inside a DP transition',
        whatItIs: [
          'A DP where dp[i] = sum of dp[j] for j in [i−K, i−1], divided by something or plus a cost, is O(NK) if you sum the window directly. The window of dp values moves by one index each time. A prefix array of dp, rebuilt as you go, turns the window sum into pref[i] − pref[i−K−1], so each state is O(1) and the whole DP is O(N).',
          'Candies, where child i gets between 0 and a[i] candies and the total is fixed, has this shape: the ways to place the next child are a consecutive range of previous totals. The prefix of the ways array is exactly the window.',
        ],
        bruteForce: {
          title: 'Sum the previous window in a loop',
          explanation: [
            'For each position and each capacity, loop back up to K steps and add. Correct, O(NK) or O(N · W · K) depending on the dimensions. When K is Θ(W) this is an extra factor that turns an acceptable DP into a slow one. N = 100 and K = 10⁵ is the usual failure.',
            'The loop is easy to trust and is how you validate the prefix version: on a small K they must agree, including at the left boundary where i−K is negative and the prefix must pretend to be 0.',
            'Memory is the DP array, unchanged by the optimization.',
          ],
          timeComplexity: 'O(NK) or O(NWK)',
          spaceComplexity: 'O(N + K) or the DP table',
          pseudocode: `for i in 1 .. N:
    dp[i] = 0
    for j in max(0, i-K) .. i-1:
        dp[i] += dp[j]`,
          cpp: `vector<long long> windowDpSlow(const vector<long long>& dpPrev, int K) {
    int n = (int)dpPrev.size();
    vector<long long> dp(n, 0);
    for (int i = 0; i < n; ++i) {
        for (int j = max(0, i - K); j <= i; ++j) dp[i] += dpPrev[j];
    }
    return dp;
}`,
          python: `def window_dp_slow(prev: list[int], K: int) -> list[int]:
    dp = []
    for i in range(len(prev)):
        dp.append(sum(prev[max(0, i - K):i + 1]))
    return dp`,
        },
        improved: {
          title: 'Prefix of the previous layer, two lookups per state',
          explanation: [
            'Build pref[0] = 0 and pref[t+1] = pref[t] + dp[t], modulo MOD if you are counting. The sum from L to R inclusive is pref[R+1] − pref[L]. Clamp L to 0. Each state does a constant amount of work, so a layer of width W is O(W) instead of O(WK).',
            'You have to finish the entire previous layer before building its prefix. Interleaving "compute dp[i] and also use it in the same prefix" is correct only when the transition looks strictly backward, and then you can push dp[i] onto the prefix immediately after computing it. If the transition can see dp[i] itself, you have a self-loop and the prefix does not remove it; fix the recurrence first.',
            'Subtraction modulo MOD needs a wrap: (a − b) % MOD, plus MOD if negative. Forgetting the wrap produces negative ways and fails hidden tests while samples stay positive.',
          ],
          timeComplexity: 'O(N + W) per layer instead of O((N + W) · K)',
          spaceComplexity: 'O(W) for the prefix',
          pseudocode: `pref[0] = 0
for t in 0 .. W-1:
    pref[t+1] = pref[t] + dp[t]
function range(L, R):
    L = max(L, 0)
    return pref[R+1] - pref[L]
dp2[i] = range(i - K, i)`,
          cpp: `vector<long long> windowDp(const vector<long long>& dp, int K, long long MOD) {
    int n = (int)dp.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) pref[i + 1] = (pref[i] + dp[i]) % MOD;
    vector<long long> out(n, 0);
    for (int i = 0; i < n; ++i) {
        int L = max(0, i - K);
        out[i] = (pref[i + 1] - pref[L] + MOD) % MOD;
    }
    return out;
}`,
          python: `def window_dp(dp: list[int], K: int, MOD: int) -> list[int]:
    pref = [0]
    for x in dp:
        pref.append((pref[-1] + x) % MOD)
    out = []
    for i in range(len(dp)):
        L = max(0, i - K)
        out.append((pref[i + 1] - pref[L]) % MOD)
    return out`,
        },
        questions: [
          {
            question: 'Ways to distribute candies so child i gets at most a[i], total exactly or at most S',
            idea: 'The inner sum over how many candies this child takes is a range of the previous prefix. One prefix per child, O(N · S) instead of O(N · S · max a[i]).',
          },
          {
            question: 'DP where each state sums a sliding window of earlier states',
            idea: 'Prefix the dp array. Clamp the left edge. Modulo subtraction wraps into the positive residue.',
          },
          {
            question: 'Convex hull trick, when the transition is a line query rather than a window sum',
            idea: 'A window sum is this sub-pattern. A transition dp[i] = min over j < i of dp[j] + b[j]·x[i] is lines, and the lower envelope answers it in amortized O(1) or O(log N) if slopes are sorted. Do not force a prefix sum onto a linear cost.',
          },
        ],
      },
    ],
  },

  'pattern-meet-in-the-middle': {
    whatIsPattern: [
      'Meet in the middle splits a 2^N search in half. Generate every subset of the left N/2 elements and every subset of the right N/2. You now have two lists of size 2^(N/2). Sort one of them and, for each item in the other, binary-search the partner that completes the constraint. N = 40 becomes 2 × 2^20, about two million, times a log. The full 2^40 search never starts.',
      'The split is legal when the constraint combines the two halves independently: sums add, XORs combine, a path through the middle cell concatenates. If the halves interact in a way you cannot summarize in one number, the lists do not help. The summary of a half is the design.',
      'Memory is the lists, O(2^(N/2)). At N = 40 that is about a million pairs of (sum, mask) and is fine. At N = 50, 2^25 is 32 million and may or may not fit; the technique has not failed, the constant has.',
    ],
    subpatterns: [
      {
        title: 'Subset sum from two halves',
        whatItIs: [
          'Can the weights sum to T, or what is the maximum subset sum that does not exceed T, when N is about 40? Split the array at N/2. Build all subset sums of each half. Sort the right list. For each left sum L, binary-search the largest right sum ≤ T − L. Track the best L + R.',
          'Duplicates in the sum list are fine. You are not counting subsets unless you also store how many ways made each sum, in which case the binary search becomes a range count of equal partners.',
        ],
        bruteForce: {
          title: 'One mask over all N elements',
          explanation: [
            'Loop mask from 0 to 2^N − 1, add the selected weights, and keep the best sum ≤ T. Correct, and 2^40 operations do not finish. This is the program for N ≤ 20, where it is simpler than splitting and just as fast.',
            'DP knapsack is better than both when the target T is small, O(NT). Meet in the middle is what you use when T is 10^18 and N is 40, so the DP table cannot be allocated and the full mask cannot be looped.',
            'Memory of the full mask loop is O(1) extra if you recompute the sum from the bits, or O(N) with a gray-code incremental sum.',
          ],
          timeComplexity: 'O(2^N · N)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `best = 0
for mask in 0 .. 2^N - 1:
    s = sum of weights with bits in mask
    if s <= T: best = max(best, s)`,
          cpp: `long long bestFull(const vector<long long>& a, long long T) {
    int n = (int)a.size();
    long long best = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        long long s = 0;
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) s += a[i];
        if (s <= T) best = max(best, s);
    }
    return best;
}`,
          python: `def best_full(a: list[int], T: int) -> int:
    n, best = len(a), 0
    for mask in range(1 << n):
        s = sum(a[i] for i in range(n) if mask & (1 << i))
        if s <= T:
            best = max(best, s)
    return best`,
        },
        improved: {
          title: '2^(N/2) lists, sort, binary search',
          explanation: [
            'Write a function that pushes every subset sum of a slice into a vector. Call it on [0, N/2) and [N/2, N). Sort the right vector. For each left sum L, if L ≤ T, binary-search the rightmost position whose value is ≤ T − L. If that position exists, consider L + that value. Also consider using only the left or only the right.',
            'Time is O(2^(N/2) · N/2) to build, plus O(2^(N/2) log 2^(N/2)) to sort and search, which is O(N · 2^(N/2)). For N = 40 that is about 40 million simple operations. Memory is two vectors of size 2^(N/2).',
            'If the two halves can each sum past T, skip those subset sums as you generate them or when you search. Overflow: subset sums of 40 values of 10^12 need 64-bit, and a careless int truncates the target comparison into a wrong "fits."',
          ],
          timeComplexity: 'O(N · 2^(N/2))',
          spaceComplexity: 'O(2^(N/2))',
          pseudocode: `left = all subset sums of A[0 .. mid)
right = all subset sums of A[mid .. N)
sort(right)
best = 0
for L in left:
    if L > T: continue
    R = largest in right that is <= T - L, or 0 if you allow an empty right
    best = max(best, L + R)
return best`,
          cpp: `vector<long long> sums(const vector<long long>& a, int l, int r) {
    int n = r - l;
    vector<long long> s(1 << n, 0);
    for (int mask = 1; mask < (1 << n); ++mask) {
        int b = __builtin_ctz(mask);
        s[mask] = s[mask ^ (1 << b)] + a[l + b];
    }
    return s;
}
long long meet(const vector<long long>& a, long long T) {
    int n = (int)a.size(), mid = n / 2;
    auto L = sums(a, 0, mid);
    auto R = sums(a, mid, n);
    sort(R.begin(), R.end());
    long long best = 0;
    for (long long x : L) if (x <= T) {
        auto it = upper_bound(R.begin(), R.end(), T - x);
        if (it != R.begin()) best = max(best, x + *prev(it));
    }
    return best;
}`,
          python: `import bisect

def half_sums(a: list[int]) -> list[int]:
    s = [0]
    for x in a:
        s += [v + x for v in s]
    return s

def meet(a: list[int], T: int) -> int:
    mid = len(a) // 2
    left, right = half_sums(a[:mid]), sorted(half_sums(a[mid:]))
    best = 0
    for x in left:
        if x > T:
            continue
        i = bisect.bisect_right(right, T - x) - 1
        if i >= 0:
            best = max(best, x + right[i])
    return best`,
        },
        questions: [
          {
            question: 'Maximum subset sum not exceeding T, N ≤ 40',
            idea: 'Split, sort one side, binary-search the complement. 64-bit sums. Empty subset is 0 and must be in both lists.',
          },
          {
            question: 'Count subsets with sum exactly T',
            idea: 'Store frequencies, or sort and count the equal range with two binary searches. The answer can be 2^N, so use 64-bit; if it can be larger than that you have double-counted the split.',
          },
          {
            question: 'Knapsack when N ≤ 40 and weights do not fit a DP',
            idea: 'The subset list is the DP. If values and weights both matter, store pairs (weight, value) per half, sort by weight, and scan with a pointer while keeping the best value. That is still meet in the middle, with a richer summary.',
          },
        ],
      },
      {
        title: 'Two pointers across the sorted halves',
        whatItIs: [
          'Binary search per left sum is O(2^(N/2) log). If the condition is monotone, sort both lists and walk inward like the opposite-ends pattern. For "number of pairs of subsets with L + R ≤ T," the two-pointer count is O(2^(N/2)) after the sorts, a log factor cheaper, and the same correctness argument as counting pairs on one sorted array.',
          'XOR targets are different: sort and binary search still works for "is there R = L XOR target," because equality is a lookup. A hash set of one half is expected O(1) per query and is often simpler than sorting.',
        ],
        bruteForce: {
          title: 'Compare every left sum with every right sum',
          explanation: [
            'Nested loops over the two lists are correct and O(2^N), which destroys the reason you split. People do this when the lists are small in the sample (N = 10, lists of size 32) and then time out at N = 40.',
            'The nested loop is a good checker when you cap it at lists of a few thousand. Compare its pair count with the two-pointer count.',
            'Memory is just the lists.',
          ],
          timeComplexity: 'O(2^N) pair checks',
          spaceComplexity: 'O(2^(N/2))',
          pseudocode: `count = 0
for L in left:
    for R in right:
        if L + R <= T: count += 1`,
          cpp: `long long pairsBrute(const vector<long long>& left, const vector<long long>& right, long long T) {
    long long cnt = 0;
    for (long long x : left)
        for (long long y : right)
            if (x + y <= T) ++cnt;
    return cnt;
}`,
          python: `def pairs_brute(left: list[int], right: list[int], T: int) -> int:
    return sum(1 for x in left for y in right if x + y <= T)`,
        },
        improved: {
          title: 'Sort both sums and advance the end that breaks the inequality',
          explanation: [
            'Sort left ascending and right ascending. Put i at the start of left and j at the end of right. If left[i] + right[j] ≤ T, then every right index ≤ j also fits with this left sum, so add j+1 and advance i. Otherwise j decreases. This is the pair-count two pointer, applied to subset sums.',
            'Each pointer moves at most 2^(N/2) times, so the scan is linear in the list length. With the sort, O(N · 2^(N/2)). The count itself may be up to 2^N and needs 64-bit; for N = 40, 2^40 fits in signed 64-bit, for N = 63 it does not.',
            'Equality and "≤ T" must not be mixed up in the pointer move. Write the monotone claim: if this right sum is too big for this left sum, it is too big for every larger left sum, so dropping it is safe.',
          ],
          timeComplexity: 'O(N · 2^(N/2))',
          spaceComplexity: 'O(2^(N/2))',
          pseudocode: `sort(left); sort(right)
i = 0, j = right.size() - 1, count = 0
while i < left.size() and j >= 0:
    if left[i] + right[j] <= T:
        count += (j + 1)
        i += 1
    else:
        j -= 1`,
          cpp: `long long countPairs(vector<long long> left, vector<long long> right, long long T) {
    sort(left.begin(), left.end());
    sort(right.begin(), right.end());
    long long cnt = 0;
    int j = (int)right.size() - 1;
    for (long long x : left) {
        while (j >= 0 && x + right[j] > T) --j;
        cnt += (j + 1);
    }
    return cnt;
}`,
          python: `def count_pairs(left: list[int], right: list[int], T: int) -> int:
    left.sort(); right.sort()
    j, cnt = len(right) - 1, 0
    for x in left:
        while j >= 0 and x + right[j] > T:
            j -= 1
        cnt += j + 1
    return cnt`,
        },
        questions: [
          {
            question: 'Number of ways to pick one subset from each half whose sums add to at most T',
            idea: 'Sort both sum lists and two-pointer. Remember each list includes 0.',
          },
          {
            question: 'Two subsets with XOR equal to a target',
            idea: 'Put one half’s XOR sums in a hash set. For each left XOR, test whether left XOR target is in the set. Expected linear in the list length.',
          },
          {
            question: '4Sum-style target on four arrays of size 400',
            idea: 'This is meet in the middle even without bit masks: sums of pairs from the first two arrays, sums of pairs from the last two, then the same two-pointer or hash lookup. 400² = 160000.',
          },
        ],
      },
      {
        title: 'Bidirectional search on a state graph',
        whatItIs: [
          'On an implicit graph with a huge branching factor, BFS from the start visits b^d nodes to reach depth d. BFS from the start and from the goal, alternating, meet when a state is seen from both sides. The depth splits in half and the visited set is about 2 · b^(d/2). This is meet in the middle on states rather than on subset sums.',
          'You need a reverse edge. If the puzzle move is not reversible, you cannot search backward from the goal unless you invent the reverse move. The forward-only case stays a one-sided BFS or an A* search.',
        ],
        bruteForce: {
          title: 'BFS from the start until the goal',
          explanation: [
            'Ordinary BFS is correct and finds the shortest path. The state count is the problem. A Rubik-like puzzle or a 4×4 sliding puzzle has more states than a one-sided BFS will expand inside a time limit, even though each individual state is cheap.',
            'Meet in the middle does not help if the goal is "any state with property P" and you cannot enumerate the goal side. Then the brute force really is the one-sided search, and you need a better model or a heuristic.',
            'Memory is the visited set of one search.',
          ],
          timeComplexity: 'O(b^d)',
          spaceComplexity: 'O(b^d)',
          pseudocode: `BFS from start
stop when the goal is dequeued`,
          cpp: `// Standard BFS. The cost is the number of states within distance d,
// which bidirectional search cuts down when a reverse move exists.`,
          python: `def one_sided(start, goal, neighbors):
    from collections import deque
    q = deque([(start, 0)])
    seen = {start}
    while q:
        u, d = q.popleft()
        if u == goal:
            return d
        for v in neighbors(u):
            if v not in seen:
                seen.add(v)
                q.append((v, d + 1))
    return -1`,
        },
        improved: {
          title: 'Expand the smaller frontier, stop when the sets meet',
          explanation: [
            'Keep two queues and two distance maps, one forward and one backward. Each step expands one node from the side whose queue is smaller, so one side does not run away. When you generate a neighbor that already has a distance on the other side, the total distance is distForward[u] + 1 + distBackward[neighbor], if the edge joins them. Take the minimum such meeting.',
            'On an unweighted graph this finds a shortest path. The number of expanded states is O(b^(d/2)). Memory is the same order, which is still the limit: bidirectional search saves time and still stores both visited sets.',
            'A bug is to alternate full layers incorrectly and add an off-by-one when both sides pop the meeting node. Define the meeting as "an edge whose ends are settled in different searches" or as "a node popped by one search that the other has already pushed," and stick to it. Test on a path of length 4, where the answer is 4 and the meeting is in the middle.',
          ],
          timeComplexity: 'O(b^(d/2))',
          spaceComplexity: 'O(b^(d/2))',
          pseudocode: `distF[start] = 0, distB[goal] = 0
queues for both sides
while both queues are non-empty:
    expand one node u from the smaller queue, in its direction
    for v in neighbors(u):
        if v is on the other side:
            answer = min(answer, dist[u] + 1 + otherDist[v])
        else if v not seen on this side:
            push v`,
          cpp: `// Use two unordered_maps of state -> distance and two queues.
// Expand the queue with the smaller size. On a cross edge, update the best sum of distances.`,
          python: `from collections import deque

def bidirectional(start, goal, neighbors):
    if start == goal:
        return 0
    qf, qb = deque([start]), deque([goal])
    df, db = {start: 0}, {goal: 0}
    best = 10**18
    while qf and qb:
        if len(qf) <= len(qb):
            q, dist, other = qf, df, db
        else:
            q, dist, other = qb, db, df
        u = q.popleft()
        if dist[u] >= best:
            continue
        for v in neighbors(u):
            if v in other:
                best = min(best, dist[u] + 1 + other[v])
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return best if best < 10**18 else -1`,
        },
        questions: [
          {
            question: 'Shortest transformation when moves are reversible, such as a puzzle or word ladder on a huge implicit graph',
            idea: 'BFS from both ends. The reverse move must be real. Compare the meeting distance with a known small instance.',
          },
          {
            question: 'Shortest path in a grid from S to T with a large branching factor',
            idea: 'Bidirectional BFS. On an unweighted grid, ordinary BFS is usually enough because RC is the whole state space and splitting does not reduce it below RC. Use the split when the state is (position, mask) and both ends are specific masks.',
          },
          {
            question: 'Meet in the middle on a path that must pass a middle column of a grid',
            idea: 'DP or BFS the left half into a list of (middle cell, cost), DP the right half the same way, and match equal middle cells. This is the subset-sum idea with the "sum" replaced by the boundary state.',
          },
        ],
      },
    ],
  },

  'pattern-sqrt-mo': {
    whatIsPattern: [
      'Square-root decomposition cuts an array into blocks of length B, usually around sqrt(N). A query that needs a range sum reads whole blocks in O(1) each and at most two partial blocks in O(B). There are N/B whole blocks, so a query is O(N/B + B). Setting B = sqrt(N) makes that O(sqrt(N)). An update touches one block. This is the right tool when you need updates and queries, the merge is invertible or easy to store per block, and a segment tree feels heavier than the constraints require.',
      'Mo’s algorithm is the offline cousin for queries that are not easy to update in a tree but are easy to maintain if the range changes by one endpoint. Sort the queries so that ranges which share a block of the left endpoint stay together, and inside a block sort by the right endpoint, alternating direction. Moving L or R by one step adds or removes one element from a maintained answer. The total movement is O((N + Q) sqrt(N)).',
      'Both fail when the add/remove is not O(1) or O(log N). If removing an element forces a rebuild, Mo’s ordering does not save you. If the query is online, Mo’s sort is illegal because you answered before seeing later queries.',
    ],
    subpatterns: [
      {
        title: 'Block decomposition for range sums',
        whatItIs: [
          'Split the array into blocks of size B. Store the sum of each block. A point update subtracts the old value from its block sum and adds the new value, then writes the array. A range sum adds the partial left block element by element, adds the complete middle block sums, and adds the partial right block.',
          'Choose B near sqrt(N), or tune it. The algebra O(N/B + B) is minimized at B = sqrt(N). For N = 10⁵, sqrt is about 317, and 10⁵ queries of that size are a few times 10⁷ operations.',
        ],
        bruteForce: {
          title: 'Loop the range on every query, rewrite the cell on every update',
          explanation: [
            'An update is O(1). A query that adds A[L..R] is O(N). Q mixed operations are O(QN). Prefix sums do not survive an update: one edit changes every prefix to the right, which is another O(N) fix. The naive loop is what you are replacing, and a Fenwick tree is the log-factor upgrade when you want faster than sqrt.',
            'For static arrays the prefix sum is strictly better. Do not bring blocks to a problem with no updates.',
            'Memory of the loop is the array, O(N).',
          ],
          timeComplexity: 'O(QN)',
          spaceComplexity: 'O(N)',
          pseudocode: `function update(i, v): A[i] = v
function query(L, R):
    s = 0
    for i = L to R: s += A[i]
    return s`,
          cpp: `struct Naive {
    vector<long long> a;
    void update(int i, long long v) { a[i] = v; }
    long long query(int L, int R) {
        long long s = 0;
        for (int i = L; i <= R; ++i) s += a[i];
        return s;
    }
};`,
          python: `class Naive:
    def __init__(self, a):
        self.a = a[:]
    def update(self, i, v):
        self.a[i] = v
    def query(self, L, R):
        return sum(self.a[L:R + 1])`,
        },
        improved: {
          title: 'Block sums, partial blocks scanned, full blocks added',
          explanation: [
            'B = max(1, sqrt(N)). blockSum[i / B] holds the sum of that block. update changes A[i] and adds the delta into blockSum[i / B]. query walks i from L to R. When i is at a block boundary and the whole block lies inside [L, R], add blockSum and jump i by B. Otherwise add A[i] and step by one.',
            'Each query touches at most two partial blocks of length B and at most N/B full blocks, so O(sqrt(N)). Each update is O(1). Memory is O(N) for the array plus O(N/B) block sums.',
            'Integer division i / B is the block id only when B is constant and indices are 0-based. Mixing 1-based indexes without subtracting first puts element 0 in the wrong block. Also, a jump of B must not run past R; the "whole block inside" test is i + B − 1 ≤ R and i % B == 0.',
          ],
          timeComplexity: 'O((N + Q) sqrt(N)) over a mix of updates and queries, each O(sqrt(N))',
          spaceComplexity: 'O(N)',
          pseudocode: `B = sqrt(N)
block[i / B] += A[i] at build
function update(i, v):
    block[i / B] += v - A[i]
    A[i] = v
function query(L, R):
    s = 0, i = L
    while i <= R:
        if i % B == 0 and i + B - 1 <= R:
            s += block[i / B]; i += B
        else:
            s += A[i]; i += 1
    return s`,
          cpp: `struct Blocks {
    int B;
    vector<long long> a, blk;
    Blocks(const vector<long long>& in) {
        a = in;
        int n = (int)a.size();
        B = max(1, (int)sqrt(n));
        blk.assign((n + B - 1) / B, 0);
        for (int i = 0; i < n; ++i) blk[i / B] += a[i];
    }
    void update(int i, long long v) {
        blk[i / B] += v - a[i];
        a[i] = v;
    }
    long long query(int L, int R) {
        long long s = 0;
        while (L <= R) {
            if (L % B == 0 && L + B - 1 <= R) { s += blk[L / B]; L += B; }
            else s += a[L++];
        }
        return s;
    }
};`,
          python: `import math

class Blocks:
    def __init__(self, a: list[int]):
        self.a = a[:]
        n = len(a)
        self.B = max(1, int(math.sqrt(n)))
        self.blk = [0] * ((n + self.B - 1) // self.B)
        for i, x in enumerate(self.a):
            self.blk[i // self.B] += x
    def update(self, i: int, v: int) -> None:
        self.blk[i // self.B] += v - self.a[i]
        self.a[i] = v
    def query(self, L: int, R: int) -> int:
        s, B = 0, self.B
        while L <= R:
            if L % B == 0 and L + B - 1 <= R:
                s += self.blk[L // B]
                L += B
            else:
                s += self.a[L]
                L += 1
        return s`,
        },
        questions: [
          {
            question: 'Point update, range sum, when a Fenwick tree is acceptable but you want the sqrt idea visible',
            idea: 'Block sums. Fenwick is O(log N) and usually shorter to code. Blocks are easier to adapt when the block stores a sorted vector or a frequency map.',
          },
          {
            question: 'Range add, point query, offline',
            idea: 'That is a difference array, O(1) per add, not blocks. Blocks or a Fenwick tree return when the adds and the queries are interleaved online.',
          },
          {
            question: 'Range mode, or range frequency, with point updates',
            idea: 'Each block stores a frequency map. A query merges O(sqrt) maps. The merge cost may exceed O(sqrt) if you copy maps badly; count into a shared buffer and undo, or accept O(sqrt · alphabet) when the alphabet is small.',
          },
        ],
      },
      {
        title: "Mo's algorithm for offline range queries",
        whatItIs: [
          'You have Q ranges and a structure that can add or remove one index at an endpoint and report the current answer. Distinct count is the textbook case: a frequency map, and a counter that changes when a frequency goes from 0 to 1 or 1 to 0. Sort queries by (L / B, R), and flip the R order on odd blocks so the right pointer zigzags instead of jumping back to the start of the array every block.',
          'The left pointer moves O(B) per query inside a block of queries, and there are Q of them. The right pointer moves O(N) per block, and there are N/B blocks. Total moves O(QB + N²/B). B = N / sqrt(Q) or simply sqrt(N) gives O((N + Q) sqrt(N)).',
        ],
        bruteForce: {
          title: 'Rebuild the answer for every query',
          explanation: [
            'For each query [L, R], clear a frequency map and insert A[L..R]. Count distinct. One query is O(N), all queries O(QN). Correct. At N and Q equal to 10⁵ this is 10¹⁰. It is the checker for Mo on the sample and on random N = 1000.',
            'A segment tree of sets also answers distinct counts, but merging sets is not O(log N). Distinct range queries are a known hard online problem. Offline Mo exists because the online structure is annoying and the statement allows reading all queries first.',
            'Memory of the rebuild is the map of one range.',
          ],
          timeComplexity: 'O(QN)',
          spaceComplexity: 'O(N)',
          pseudocode: `for each query (L, R):
    freq = empty
    for i = L to R: freq[A[i]] += 1
    answer = number of keys with positive frequency`,
          cpp: `int distinctBrute(const vector<int>& a, int L, int R) {
    unordered_set<int> s;
    for (int i = L; i <= R; ++i) s.insert(a[i]);
    return (int)s.size();
}`,
          python: `def distinct_brute(a: list[int], L: int, R: int) -> int:
    return len(set(a[L:R + 1]))`,
        },
        improved: {
          title: 'Sort queries into blocks and move the window by one',
          explanation: [
            'Store queries as (L, R, index). Block size B = max(1, sqrt(N)). Sort by L/B, then by R ascending if the block is even and descending if odd. Maintain curL = 0, curR = −1, an empty window. For each query, while curR < R add(++curR), while curL > L add(--curL), while curR > R remove(curR--), while curL < L remove(curL++). Store the current distinct count at the query index.',
            'add and remove update a frequency array. If values are large, compress them first or use a hash map and accept a bigger constant. Distinct increases when the new frequency is 1 and decreases when the removed frequency hits 0.',
            'The initial curR = −1 means the window is empty, so the first query only adds. Queries are inclusive. Getting the four while loops in an order that temporarily walks curL past curR is ok if add and remove are correct on every index, but it is safer to move R first when expanding and not to remove from an empty window. Test a single full-array query and a query of length 1.',
          ],
          timeComplexity: 'O((N + Q) sqrt(N) · cost of add/remove)',
          spaceComplexity: 'O(N + Q)',
          pseudocode: `B = sqrt(N)
sort queries by (L / B, R with alternating direction)
curL = 0, curR = -1, distinct = 0
for query (L, R, id):
    while curR < R: add(++curR)
    while curL > L: add(--curL)
    while curR > R: remove(curR--)
    while curL < L: remove(curL++)
    ans[id] = distinct`,
          cpp: `void moDistinct(const vector<int>& a, vector<tuple<int,int,int>> qs, vector<int>& ans) {
    int n = (int)a.size(), B = max(1, (int)sqrt(n));
    sort(qs.begin(), qs.end(), [&](auto A, auto C) {
        int ba = get<0>(A) / B, bc = get<0>(C) / B;
        if (ba != bc) return ba < bc;
        if (ba & 1) return get<1>(A) > get<1>(C);
        return get<1>(A) < get<1>(C);
    });
    vector<int> freq(1000001, 0); // compress A if values exceed this
    int curL = 0, curR = -1, distinct = 0;
    auto add = [&](int i) { if (freq[a[i]]++ == 0) ++distinct; };
    auto rem = [&](int i) { if (--freq[a[i]] == 0) --distinct; };
    ans.assign(qs.size(), 0);
    // This sketch assumes qs was indexed 0..Q-1 and the third field is the original id.
    for (auto [L, R, id] : qs) {
        while (curR < R) add(++curR);
        while (curL > L) add(--curL);
        while (curR > R) rem(curR--);
        while (curL < L) rem(curL++);
        ans[id] = distinct;
    }
}`,
          python: `import math

def mo_distinct(a: list[int], queries: list[tuple[int, int]]) -> list[int]:
    n = len(a)
    B = max(1, int(math.sqrt(n)))
    order = sorted(range(len(queries)), key=lambda i: (
        queries[i][0] // B,
        queries[i][1] if (queries[i][0] // B) % 2 == 0 else -queries[i][1],
    ))
    freq = {}
    distinct = 0
    cur_l, cur_r = 0, -1
    ans = [0] * len(queries)
    def add(i):
        nonlocal distinct
        freq[a[i]] = freq.get(a[i], 0) + 1
        if freq[a[i]] == 1:
            distinct += 1
    def rem(i):
        nonlocal distinct
        freq[a[i]] -= 1
        if freq[a[i]] == 0:
            distinct -= 1
    for id_ in order:
        L, R = queries[id_]
        while cur_r < R:
            cur_r += 1; add(cur_r)
        while cur_l > L:
            cur_l -= 1; add(cur_l)
        while cur_r > R:
            rem(cur_r); cur_r -= 1
        while cur_l < L:
            rem(cur_l); cur_l += 1
        ans[id_] = distinct
    return ans`,
        },
        questions: [
          {
            question: 'Distinct values on many ranges, offline',
            idea: 'Mo with a frequency array and a distinct counter. Compress values. Sort by block and zigzag the right endpoint.',
          },
          {
            question: 'Range sum of a[i] · frequency(a[i])² inside the range, the classic "powerful array"',
            idea: 'When a value’s frequency goes from f to f+1, the contribution changes by a[i]·((f+1)² − f²). add and remove apply that delta. The Mo skeleton is identical.',
          },
          {
            question: 'Online distinct queries, or queries that arrive one by one',
            idea: 'Mo’s sort needs the full list. If the judge is interactive or online, this sub-pattern does not apply. Say so and look for a tree or an offline rewrite of the statement.',
          },
        ],
      },
      {
        title: 'Choosing the block size, and when to stop using sqrt',
        whatItIs: [
          'The O(sqrt(N)) bound is a balance of two terms, N/B and B, or QB and N²/B. If add/remove costs log N because you use an ordered set, multiply the Mo bound by that log and check it still fits. If the array is N = 10⁵ and the extra log makes it 10⁹, shrink the constant or change the algorithm. Block size is a knob, not a law: sometimes B = 700 beats B = 317 because of memory blocks and the odd/even zigzag.',
          'A segment tree or a Fenwick tree replaces blocks when the operation is a sum, min, or XOR with point updates: O(log N) is faster and shorter. Sqrt remains the right answer when each block holds a sorted list (so a query binary-searches O(sqrt) blocks) or when the query is offline and only endpoint moves are easy.',
        ],
        bruteForce: {
          title: 'One block, which is the whole array, or blocks of size 1',
          explanation: [
            'B = N means each query scans the range and each "block sum" is the whole array, which is the naive loop. B = 1 means each block sum is one element and a range query adds N/B = N elements, again the naive loop. Both endpoints of the formula are the brute force. The middle is the only interesting setting.',
            'Picking B = 2 or B = N/2 without measuring produces a "sqrt" solution that is still quadratic. Compute N/B + B for your B before submitting. For N = 10⁵, B = 100 gives about 1100 work units per query; B = 300 gives about 630. Both pass. B = 2 does not.',
            'No extra asymptotic memory either way.',
          ],
          timeComplexity: 'O(N) per query at the extreme block sizes',
          spaceComplexity: 'O(N)',
          pseudocode: `work(B) = N / B + B
# brute endpoints: work(1) = N + 1, work(N) = 1 + N`,
          cpp: `int workPerQuery(int n, int B) { return n / B + B; }`,
          python: `def work_per_query(n: int, B: int) -> int:
    return n // B + B`,
        },
        improved: {
          title: 'Set B to balance the two terms, then prefer a tree if the merge is a group operation',
          explanation: [
            'For block range sums, minimize N/B + B by B ≈ sqrt(N). For Mo, the known minimum of Q·B + (N²)/B is around B = N / sqrt(Q). Using sqrt(N) for both is a safe default when N and Q are the same order.',
            'If the query is a sum, min, or gcd with point updates, write a Fenwick tree or a segment tree and get O(log N). Sqrt is a teaching step and a practical solution, not the fastest structure for a sum. If the query needs the k-th element in a range with updates, a merge-sort tree or a policy-based tree beats blocks of sorted vectors once you count the binary searches.',
            'Always keep the brute force available for N ≤ 2000. A random test that compares blocks against the naive loop catches the off-by-one when a full block is jumped.',
          ],
          timeComplexity: 'O(sqrt(N)) per query at B = sqrt(N); O(log N) if you upgrade a sum to a Fenwick tree',
          spaceComplexity: 'O(N)',
          pseudocode: `B = max(1, int(sqrt(N)))
# Mo: B = max(1, int(N / sqrt(Q))) when Q is much smaller or larger than N`,
          cpp: `int chooseBlock(int n, int q, bool mo) {
    if (!mo) return max(1, (int)sqrt(n));
    return max(1, (int)(n / max(1.0, sqrt((double)q))));
}`,
          python: `import math

def choose_block(n: int, q: int, mo: bool) -> int:
    if not mo:
        return max(1, int(math.sqrt(n)))
    return max(1, int(n / max(1.0, math.sqrt(q))))`,
        },
        questions: [
          {
            question: 'Tune Mo when Q is 10⁴ and N is 10⁵',
            idea: 'B = N / sqrt(Q) is larger than sqrt(N). The right pointer then travels less often across fewer blocks. Measure both if the limit is tight.',
          },
          {
            question: 'Range sum plus point update, and you already know Fenwick trees',
            idea: 'Use the Fenwick tree. Mention blocks as the sqrt explanation of the same idea: precomputed pieces plus a short scan.',
          },
          {
            question: 'Hilbert-order Mo and Mo on trees',
            idea: 'Hilbert order is a different sort of the queries that reduces the constant on grids. Mo on trees flattens the tree with an Euler tour and uses the same add/remove, with extra care when the LCA sits outside the tour interval. Learn ordinary Mo first.',
          },
        ],
      },
    ],
  },

  'pattern-greedy-exchange': {
    whatIsPattern: [
      'A greedy algorithm builds the answer one irreversible choice at a time. It is correct only when you can prove that some optimal solution makes that choice. The exchange argument is the proof: take an optimal solution that disagrees with your choice, and swap its first disagreement for your choice without making it worse. If the swap always works, your choice is safe. If you cannot find the swap, the greedy idea is a guess.',
      'Interval scheduling is the model example. Sorting by start time fails: a long early meeting can block three short ones. Sorting by end time works, because an optimal solution’s first meeting can be replaced by the one that ends earliest, and the rest of the schedule still fits. The exchange is that replacement.',
      'Regret greedy is the version where the choice is reversible in a limited way. You commit, and a priority queue lets you undo the worst previous commitment when a better one appears. Potions you may drink, including negative ones, as long as your prefix health stays non-negative, is the standard example: drink it, and if the sum went negative, vomit the most negative potion so far.',
    ],
    subpatterns: [
      {
        title: 'Interval scheduling by earliest finish',
        whatItIs: [
          'You have meetings [start, end) and you want the maximum number of non-overlapping meetings. Sort by end time. Take a meeting if it starts at or after the end of the last taken meeting. Each taken meeting finishes as early as possible among the meetings that were still legal, which leaves the largest possible gap for the future.',
          'The exchange proof: let O be an optimal set, sorted by end time, and G the greedy set. Let i be the first index where they differ. G’s meeting ends no later than O’s, because greedy picked the earliest legal finish. Replacing O’s meeting with G’s keeps O feasible and the same size. Repeat. So greedy matches the optimum size.',
        ],
        bruteForce: {
          title: 'Try every subset of meetings',
          explanation: [
            'There are 2^N subsets. For each, sort the chosen meetings and check that each starts after the previous one ends, and keep the largest feasible subset. Correct, and useless past N ≈ 20. A DP on subsets is the same exponential with more memory. N = 10⁵ needs the sort.',
            'Sorting by start time and taking the first that fits is a different greedy, and it is wrong. A counterexample: [0, 10), [1, 2), [2, 3). Earliest start takes only the long meeting. Earliest finish takes the two short ones. Keep this counterexample. It is why the proof has to mention finish time and not "the obvious order."',
            'Memory of the subset search is O(N) per check.',
          ],
          timeComplexity: 'O(2^N · N log N)',
          spaceComplexity: 'O(N)',
          pseudocode: `best = 0
for mask in 0 .. 2^N - 1:
    take the meetings in the mask, sort by end
    if they are pairwise non-overlapping:
        best = max(best, popcount(mask))`,
          cpp: `int scheduleBrute(vector<pair<int,int>> a) {
    int n = (int)a.size(), best = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        vector<pair<int,int>> m;
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) m.push_back(a[i]);
        sort(m.begin(), m.end(), [](auto x, auto y) { return x.second < y.second; });
        bool ok = true;
        for (int i = 1; i < (int)m.size(); ++i)
            if (m[i].first < m[i - 1].second) ok = false;
        if (ok) best = max(best, (int)m.size());
    }
    return best;
}`,
          python: `def schedule_brute(a: list[tuple[int, int]]) -> int:
    n, best = len(a), 0
    for mask in range(1 << n):
        m = [a[i] for i in range(n) if mask & (1 << i)]
        m.sort(key=lambda x: x[1])
        if all(m[i][0] >= m[i - 1][1] for i in range(1, len(m))):
            best = max(best, len(m))
    return best`,
        },
        improved: {
          title: 'Sort by ending time and take the next meeting that starts in time',
          explanation: [
            'Sort the intervals so end is non-decreasing. last = −infinity, count = 0. For each meeting in that order, if start ≥ last, take it: count += 1, last = end. Time O(N log N) from the sort, O(N) for the scan. Memory O(1) extra besides the sort.',
            'The comparison is ≥ for half-open intervals that may touch, and > if a shared endpoint is a conflict. This is the same tie rule as merging intervals. Getting it backwards drops a legal meeting or double-books a point.',
            'The algorithm returns the count. If you need the meetings themselves, push the index when you take it. Weighted interval scheduling, where each meeting has a value and you want maximum value, is not this greedy. It is a DP over meetings sorted by end, with binary search for the latest previous meeting that finishes in time.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(1) extra, or O(N) if you store the chosen meetings',
          pseudocode: `sort meetings by end
last = -infinity, count = 0
for (start, end) in meetings:
    if start >= last:
        count += 1
        last = end
return count`,
          cpp: `int maxMeetings(vector<pair<int,int>> a) {
    sort(a.begin(), a.end(), [](auto x, auto y) { return x.second < y.second; });
    int last = INT_MIN, cnt = 0;
    for (auto [s, e] : a) if (s >= last) { ++cnt; last = e; }
    return cnt;
}`,
          python: `def max_meetings(a: list[tuple[int, int]]) -> int:
    a = sorted(a, key=lambda x: x[1])
    last, cnt = -10**18, 0
    for s, e in a:
        if s >= last:
            cnt += 1
            last = e
    return cnt`,
        },
        questions: [
          {
            question: 'Maximum number of non-overlapping meetings',
            idea: 'Sort by end, take when the start is legal. The exchange proof is the reason, not the sort itself. Weighted meetings need DP.',
          },
          {
            question: 'Minimum number of meetings to remove so the rest do not overlap',
            idea: 'That is N minus the maximum number you can keep. Same algorithm.',
          },
          {
            question: 'Earliest deadline first, and why a different sort key appears',
            idea: 'If the goal is "finish every job before its deadline" with processing times, the exchange is about deadlines, not about short intervals. Do not reuse the meeting sort on a deadline problem without rewriting the proof.',
          },
        ],
      },
      {
        title: 'Regret greedy with a priority queue',
        whatItIs: [
          'You walk left to right and may take an item that hurts a running sum, because a later item might make the take worth it, but you must keep the sum non-negative at every prefix. Drink every potion. If the health sum becomes negative, undo the most negative potion you have drunk, which a min-heap (or a max-heap of the damage) can identify in O(log N). Undoing it raises the sum by the largest possible amount among past choices.',
          'The exchange is: if an optimal solution drank a less-negative potion and skipped a more-negative one that you undid, you can swap those choices. The usual write-up is "we always discard the worst offender, so the set of kept potions is the best set that could have produced this prefix." Use it when the undo has a total order.',
        ],
        bruteForce: {
          title: 'Try every subset that keeps every prefix non-negative',
          explanation: [
            'A subset is not enough: the order is the array order, because prefixes are positions. You choose a subsequence. There are 2^N subsequences. For each, walk the chosen items in index order and reject the subsequence if any prefix sum is negative. Among the rest, keep the longest, or the maximum sum, whichever the statement wants. Correct, exponential.',
            'N = 10⁵ with values in −10⁹..10⁹ is the regret-greedy setting. The exponential search checks the idea on N ≤ 20.',
            'Memory O(N).',
          ],
          timeComplexity: 'O(N · 2^N)',
          spaceComplexity: 'O(N)',
          pseudocode: `best = 0
for mask in subsets, in index order:
    s = 0, ok = true, cnt = 0
    for i in mask bits:
        s += A[i]
        if s < 0: ok = false
        cnt += 1
    if ok: best = max(best, cnt)`,
          cpp: `int potionsBrute(const vector<long long>& a) {
    int n = (int)a.size(), best = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        long long s = 0; int cnt = 0; bool ok = true;
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) {
            s += a[i]; ++cnt;
            if (s < 0) ok = false;
        }
        if (ok) best = max(best, cnt);
    }
    return best;
}`,
          python: `def potions_brute(a: list[int]) -> int:
    n, best = len(a), 0
    for mask in range(1 << n):
        s = cnt = 0
        ok = True
        for i in range(n):
            if mask & (1 << i):
                s += a[i]; cnt += 1
                if s < 0:
                    ok = False
        if ok:
            best = max(best, cnt)
    return best`,
        },
        improved: {
          title: 'Take everything, undo the worst negative when the sum breaks',
          explanation: [
            'Walk i from left to right. Add A[i] to the sum and push A[i] onto a min-heap if it is negative (positives never need to be undone to repair the sum). While the sum is negative, pop the smallest heap value and subtract it from the sum, which means you skip that potion, and decrease the answer count. Every potion starts as taken, so the count begins at N and drops on each undo. Non-negative potions can be "taken" without entering the heap.',
            'Time O(N log N) because each potion is pushed and popped at most once. Memory O(N). The sum after undos is the best health you can have with the maximum number of potions; this particular problem asks for the count. If two potions are equally negative, either may be undone.',
            'This is not "skip every negative." A negative potion that the later positives can pay for should stay. The heap only removes it when some prefix cannot afford the set. Skipping all negatives fails the array [5, −3, 1], where drinking −3 is fine.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N)',
          pseudocode: `sum = 0, taken = 0
heap = empty min-heap
for x in A:
    sum += x
    taken += 1
    if x < 0: heap.push(x)
    while sum < 0 and heap not empty:
        sum -= heap.pop()      # undo that potion
        taken -= 1
return taken`,
          cpp: `int maxPotions(const vector<long long>& a) {
    priority_queue<long long, vector<long long>, greater<>> hp;
    long long sum = 0; int taken = 0;
    for (long long x : a) {
        sum += x; ++taken;
        if (x < 0) hp.push(x);
        while (sum < 0 && !hp.empty()) {
            sum -= hp.top(); hp.pop();
            --taken;
        }
    }
    return taken;
}`,
          python: `import heapq

def max_potions(a: list[int]) -> int:
    hp = []
    total = taken = 0
    for x in a:
        total += x
        taken += 1
        if x < 0:
            heapq.heappush(hp, x)
        while total < 0 and hp:
            total -= heapq.heappop(hp)
            taken -= 1
    return taken`,
        },
        questions: [
          {
            question: 'Maximum number of potions you can drink in order without health going negative',
            idea: 'Take each potion, push negatives into a min-heap, and undo the worst negative while the sum is negative.',
          },
          {
            question: 'Buy-low sell-high with a priority queue of past prices',
            idea: 'A related regret: consider buying today, and if a later price is higher, the profit is collected by pairing. The "two pushes" trick (push the price twice) encodes a reversible decision. It is the same undo idea with a different heap payload. Prove the pairing before memorizing the double push.',
          },
          {
            question: 'Schedule jobs by deadline into free slots, undoing a cheaper job',
            idea: 'Sort by deadline. Place a job in the latest free slot before its deadline. If none exists, and this job pays more than the cheapest job already placed, replace that cheapest one. The heap stores the placed profits. Exchange: swapping in the higher profit cannot hurt.',
          },
        ],
      },
      {
        title: 'Fractional knapsack, where greedy is exact',
        whatItIs: [
          'You may take a fraction of an item. The value of a fraction f is f times the value, and it costs f times the weight. The density value/weight decides the order. Take items from densest to least dense, taking all of an item until the next one does not fit, then taking the fraction that fills the capacity.',
          'This is exact because swapping any amount of a less dense item for the same amount of a denser item increases the value. The 0/1 constraint destroys that swap, because you cannot shave a fraction off the heavy item. Fractional knapsack is the case where the exchange is obvious, and it is the contrast that keeps you from using density in the 0/1 problem.',
        ],
        bruteForce: {
          title: 'Search the fractions, or wrongly use density on 0/1 items',
          explanation: [
            'If fractions are continuous, there is nothing to enumerate: any optimal solution can be rearranged into density order by the exchange above. A discrete brute force only appears if the statement says you take whole items. Then trying all subsets is the 0/1 brute force, O(2^N), and sorting by density is a heuristic that fails. Classic counterexample: capacity 5, items (weight, value) = (2, 3), (2, 3), (3, 4). Density order may take the 3-weight item first if you compute poorly, or even a correct density sort that then cannot replace it fails to see that two weight-2 items score 6 against 4.',
            'I treat the exponential subset search as the brute force for the integer version, and the density sort as the exact algorithm only for the fractional version. State which problem you have before sorting.',
            'Memory O(N).',
          ],
          timeComplexity: 'O(2^N) for integer subsets; fractional does not need a search',
          spaceComplexity: 'O(N)',
          pseudocode: `if items must be whole:
    search all subsets that fit, as in 0/1 knapsack
if fractions are allowed:
    the density algorithm is already exact; the subset search is the wrong model`,
          cpp: `double best01DensityIsNotExact(const vector<pair<int,int>>& items, int W) {
    // items are (weight, value). Exponential, for contrast with the fractional case.
    int n = (int)items.size();
    double best = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        int w = 0; double v = 0;
        for (int i = 0; i < n; ++i) if (mask & (1 << i)) {
            w += items[i].first; v += items[i].second;
        }
        if (w <= W) best = max(best, v);
    }
    return best;
}`,
          python: `def best_01(items: list[tuple[int, int]], W: int) -> float:
    n, best = len(items), 0.0
    for mask in range(1 << n):
        w = v = 0
        for i in range(n):
            if mask & (1 << i):
                w += items[i][0]; v += items[i][1]
        if w <= W:
            best = max(best, v)
    return best`,
        },
        improved: {
          title: 'Sort by value per weight and fill the capacity',
          explanation: [
            'Sort items by value/weight descending. remain = W, ans = 0. For each item, take t = min(weight, remain). Add t / weight * value to the answer, subtract t from remain, and stop when remain is 0. Time O(N log N). Memory O(1) extra.',
            'Use floating division. A weight of 0 is a special case: if its value is positive and weight is 0, the density is infinite and you take it only if the statement allows zero-weight items. Guard the division.',
            'Do not carry this sort into 0/1 knapsack. There the downward DP is the exact method, and density is only a heuristic or a branch-and-bound key.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `sort items by value/weight descending
remain = W, ans = 0
for (weight, value) in items:
    if remain == 0: break
    take = min(weight, remain)
    ans += value * (take / weight)
    remain -= take
return ans`,
          cpp: `double fractional(vector<pair<double,double>> items, double W) {
    // (weight, value)
    sort(items.begin(), items.end(), [](auto a, auto b) {
        return a.second / a.first > b.second / b.first;
    });
    double ans = 0;
    for (auto [w, v] : items) {
        if (W <= 0) break;
        double take = min(w, W);
        ans += v * (take / w);
        W -= take;
    }
    return ans;
}`,
          python: `def fractional(items: list[tuple[float, float]], W: float) -> float:
    items = sorted(items, key=lambda it: it[1] / it[0], reverse=True)
    ans = 0.0
    for w, v in items:
        if W <= 0:
            break
        take = min(w, W)
        ans += v * (take / w)
        W -= take
    return ans`,
        },
        questions: [
          {
            question: 'Fractional knapsack',
            idea: 'Density order, then one partial item. The exchange is "swap any weight of a worse item for a better item."',
          },
          {
            question: '0/1 knapsack',
            idea: 'Not this sort. Use the DP from the knapsack pattern. Density order is a known wrong greedy; keep a counterexample in your notes.',
          },
          {
            question: 'Huffman coding, another exact greedy',
            idea: 'Repeatedly merge the two lightest nodes. The exchange says an optimal tree can be rearranged so the two lightest symbols are siblings. Same proof shape, different sort key.',
          },
        ],
      },
    ],
  },

  'pattern-constructive-invariants': {
    whatIsPattern: [
      'A constructive problem asks you to build an object that satisfies constraints, or to say it is impossible. The invariant is the part that proves impossibility: a quantity the allowed moves cannot change, which already has the wrong value. Parity of a permutation, the sum modulo 3, the number of inversions, the coloring of a chessboard: if the start and the goal differ in that quantity, no sequence of moves works. You stop and print −1.',
      'If the invariant matches, you still have to build the object. The usual shapes are: follow the process that the invariant suggests, pair items, fill a grid in a fixed order, or reduce the input with one operation that makes a number smaller until it hits the base case. "It exists" is not a construction. The statement wants the array, the moves, or the permutation.',
      'Interactive problems are constructive with a conversation. You may ask a limited number of queries, and you must use the answers. Binary search is the template: each query cuts the remaining interval in half, so log N queries find a hidden number. Guessing the maximum by comparing candidates is the same search on a tournament. Do not burn queries on elements you have already eliminated.',
    ],
    subpatterns: [
      {
        title: 'Invariants that prove impossibility',
        whatItIs: [
          'List the operations. For each one, check what it does to a simple quantity: the total sum, the sum of squares, the parity of the number of odd elements, the position of a token modulo 3. If none of the operations change that quantity, it is an invariant. Compute it on the start and on the target. A mismatch is a proof, and the proof is the answer.',
          'If they match, the invariant is necessary but maybe not sufficient. You may need a second one, or you may need to try the construction and discover a further obstruction. Collecting two or three cheap invariants before writing a search saves the time you would spend debugging a construction that could never have worked.',
        ],
        bruteForce: {
          title: 'Search every sequence of operations',
          explanation: [
            'BFS the state space of the object. Each operation is an edge. If the target is reached, the path is a construction. If the BFS finishes without it, the target is impossible. This is correct and it is the definition of reachability. It only runs when the state space is small: a puzzle on 10 cells, a short string, N ≤ 10.',
            'On a large N the BFS is the brute force you replace with an invariant plus a direct construction. Use the BFS anyway on a shrunk instance. If the BFS says impossible, compute your invariant on that instance. If the invariant did not catch it, the invariant is incomplete.',
            'Memory is the visited set of states.',
          ],
          timeComplexity: 'Proportional to the number of reachable states',
          spaceComplexity: 'The same',
          pseudocode: `BFS from the start state
each edge is one allowed operation
if target is popped: return the path
if the queue empties: return impossible`,
          cpp: `// State BFS. Only for objects small enough to hash.
// Use it to test an invariant on N <= 8 before trusting the invariant on N = 1e5.`,
          python: `from collections import deque

def reachable(start, target, moves):
    q = deque([start])
    seen = {start}
    while q:
        u = q.popleft()
        if u == target:
            return True
        for v in moves(u):
            if v not in seen:
                seen.add(v)
                q.append(v)
    return False`,
        },
        improved: {
          title: 'Compute one quantity the moves cannot change',
          explanation: [
            'Example: you may add 1 to two different elements. The sum modulo 2 is unchanged only if you think carefully: you add 2, so the sum modulo 2 is invariant, and the sum itself increases by 2. If the target sum is smaller, impossible. If the difference is odd, impossible. If the difference is a non-negative even number, you still need a construction, but the parity test has already thrown away half of the impossible cases in O(N).',
            'Another example: swapping neighbors changes the inversion count by exactly 1, so bubble sort can create any permutation and parity is not an obstruction. Swapping two elements at a distance changes inversion parity in a way you must calculate, not assume. Write the effect of one operation on the quantity, by hand, on a 3-element array.',
            'Time is the cost of computing the quantity, usually O(N). Memory O(1) or O(N) for a copy. Printing "impossible" without the invariant, because your construction failed, is not a proof: the construction might be the thing that is wrong.',
          ],
          timeComplexity: 'O(N) for a linear invariant such as a sum or a parity count',
          spaceComplexity: 'O(1) extra',
          pseudocode: `startValue = invariant(start)
targetValue = invariant(target)
if startValue != targetValue: return impossible
else: try the construction`,
          cpp: `bool sameParitySum(const vector<int>& a, const vector<int>& b) {
    long long sa = 0, sb = 0;
    for (int x : a) sa += x;
    for (int x : b) sb += x;
    return sa % 2 == sb % 2;
}`,
          python: `def same_parity_sum(a: list[int], b: list[int]) -> bool:
    return sum(a) % 2 == sum(b) % 2`,
        },
        questions: [
          {
            question: 'Make array A into array B using operations that add 1 to two indices',
            idea: 'The total sum’s parity is invariant and the sum cannot decrease. Check those before simulating. Then a construction can walk left to right and fix A[i] using a partner.',
          },
          {
            question: 'Tile a board, or move a piece with restricted jumps',
            idea: 'Color the board. If a move always changes color, or always preserves a color count, a target on the wrong color is impossible. Count the colors in O(area).',
          },
          {
            question: 'Sort using a restricted swap',
            idea: 'Compute the permutation’s parity, or the parity of the cycle count, and compare it to what one allowed swap does. If the swap is an even permutation and the target is odd, impossible.',
          },
        ],
      },
      {
        title: 'Direct constructions once the invariant matches',
        whatItIs: [
          'A construction should be a rule you can implement in one pass. Examples: output a permutation by writing the odds then the evens; build a string by repeating a block that forces the required border; place the maximum at the position the invariant says it must occupy and recurse on the two sides. The rule is something you could explain in two sentences.',
          'Greedy construction is allowed: repeatedly perform the operation that reduces the distance to the target, and prove the distance drops. If the distance does not have a descent, you will loop. Potential functions are the constructive cousin of invariants.',
        ],
        bruteForce: {
          title: 'Search for the object',
          explanation: [
            'Backtracking over the cells of the answer, pruning when a partial object already violates a constraint, finds a construction when the search space is small. N ≤ 10 or a grid of 4×4 is plausible. N = 10⁵ is not. This is the brute force, and it is also how you discover the pattern: look at the objects the search emits for small N and guess the closed form.',
            'Randomized attempts, shuffling until the check passes, are a brute force with worse guarantees. They sometimes pass if the density of solutions is high. They are not an explanation, and they fail the moment the judge adds a case with one legal answer.',
            'Memory is the recursion plus the partial object.',
          ],
          timeComplexity: 'Exponential in the size of the object',
          spaceComplexity: 'O(size)',
          pseudocode: `function search(position):
    if position == N: return check(answer)
    for candidate in possible values:
        answer[position] = candidate
        if partial_ok() and search(position + 1): return true
    return false`,
          cpp: `bool search(int i, int n, vector<int>& ans, const function<bool(const vector<int>&)>& ok) {
    if (i == n) return ok(ans);
    for (int v = 1; v <= n; ++v) {
        ans[i] = v;
        if (search(i + 1, n, ans, ok)) return true;
    }
    return false;
}`,
          python: `def search(i: int, n: int, ans: list[int], ok) -> bool:
    if i == n:
        return ok(ans)
    for v in range(1, n + 1):
        ans[i] = v
        if search(i + 1, n, ans, ok):
            return True
    return False`,
        },
        improved: {
          title: 'Write the closed form the small answers are pointing at',
          explanation: [
            'Example: construct a permutation of 1..N whose prefix sums are all nonzero modulo N, for N odd. One such permutation is 1, 2, …, N. The prefix sums are triangular numbers, and for odd N they avoid 0 mod N until the end, where the total N(N+1)/2 is 0 mod N only at the very end if you needed that; check the actual modulus the statement uses. If N is even the triangular numbers hit a bad residue and the invariant says you must print −1, which you verified on N = 2 by hand.',
            'The implementation is then a loop that prints the formula, O(N), with the impossibility check first. There is no search left. When you do not see the formula, construct greedily: place the smallest not-yet-used number that keeps the partial condition, and prove that a number is always available. If the proof fails, go back to the invariant.',
            'Output format is part of the algorithm. Off-by-one in a 1-based permutation, or an extra space, is a wrong answer even when the mathematics is right. Print a small N and compare to a hand-built example.',
          ],
          timeComplexity: 'O(N) to emit the object',
          spaceComplexity: 'O(N) for the output',
          pseudocode: `if invariant fails: print -1
else:
    for i in 1 .. N:
        print formula(i)`,
          cpp: `void printOddsThenEvens(int n) {
    for (int i = 1; i <= n; i += 2) cout << i << ' ';
    for (int i = 2; i <= n; i += 2) cout << i << ' ';
    cout << '\n';
}`,
          python: `def odds_then_evens(n: int) -> list[int]:
    return list(range(1, n + 1, 2)) + list(range(2, n + 1, 2))`,
        },
        questions: [
          {
            question: 'Build any permutation, string, or matrix satisfying a local condition',
            idea: 'Check an invariant. Then emit a formula you tested on N = 1, 2, 3. If the formula is "odds then evens" or "fill row by row," the code is a loop, not a search.',
          },
          {
            question: 'Reduce the instance by one operation that decreases a potential',
            idea: 'Each step must drop a non-negative integer potential, so the loop ends. Printing the list of operations is the construction. If you cannot name the potential, you do not yet know that the loop terminates.',
          },
          {
            question: 'Count the constructions instead of printing one',
            idea: 'That is usually DP or combinatorics, not a constructive loop. The invariant still removes impossible parameters before you count.',
          },
        ],
      },
      {
        title: 'Interactive binary search',
        whatItIs: [
          'The judge hides an object. You ask a question, read the answer, and must eventually report the object. The number of questions is capped, often at about 30 for a number up to 10⁹, which is exactly the number of times you can halve that range. Each question must cut the remaining possibilities. A question that does not change the set is a wasted query and will exceed the limit on the worst-case hidden object.',
          'Flush the output. In C++ print endl or flush. In Python print(..., flush=True). A correct binary search that is fully buffered looks like a time limit or an idle timeout, because the judge never sees the question. This is the most common interactive bug, ahead of the search logic.',
        ],
        bruteForce: {
          title: 'Ask about every possible value',
          explanation: [
            'Query each candidate in order until the judge says yes. You will find the answer, and you will exceed a query cap of 30 as soon as the hidden value is 31 or larger. Linear search is the specification of "identify the hidden number" and the thing the cap exists to forbid.',
            'Asking random values without removing a region is the same failure with worse luck. The cap is a worst-case cap.',
            'The cost is the number of queries, not CPU time. An algorithm that is O(N) queries is the brute force even if the local computation is clever.',
          ],
          timeComplexity: 'O(range) queries',
          spaceComplexity: 'O(1)',
          pseudocode: `for x in lo .. hi:
    ask whether the answer is x
    if yes: report x`,
          cpp: `int linearAsk(int lo, int hi) {
    for (int x = lo; x <= hi; ++x) {
        cout << "? " << x << endl;
        string s; cin >> s;
        if (s == "yes") return x;
    }
    return -1;
}`,
          python: `def linear_ask(lo: int, hi: int) -> int:
    for x in range(lo, hi + 1):
        print("?", x, flush=True)
        if input().strip() == "yes":
            return x
    return -1`,
        },
        improved: {
          title: 'Halve the remaining interval, then flush',
          explanation: [
            'Keep lo and hi inclusive. While lo < hi, ask about mid = (lo + hi) // 2, or ask the comparison the statement actually supports. If the answer says the hidden value is ≤ mid, set hi = mid. Otherwise set lo = mid + 1. When lo == hi, report it. The number of queries is floor(log2(range)) + 1.',
            'Match the query to the statement. Some problems let you compare two indices and return which is larger. The binary search is then on the range of indices, and the query is "which of these two positions is bigger?" not "is the value ≤ mid?" Guessing the maximum of an array with that comparison is a tournament: you need N−1 comparisons in the worst case to find the max, and the cap will be at least that. Do not binary-search a value you cannot ask about.',
            'Flush every question. Read every answer before computing the next question. At the end print the answer in the required format, often "! x", and flush that too. Off-by-one in lo/hi shows up as a wrong final guess after a legal number of queries.',
          ],
          timeComplexity: 'O(log range) queries',
          spaceComplexity: 'O(1)',
          pseudocode: `while lo < hi:
    mid = (lo + hi) // 2
    ask if answer <= mid
    if yes: hi = mid
    else: lo = mid + 1
report lo`,
          cpp: `int interactiveSearch(int lo, int hi) {
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        cout << "? " << mid << endl;          // endl flushes
        string ans; cin >> ans;
        if (ans == "yes") hi = mid;
        else lo = mid + 1;
    }
    cout << "! " << lo << endl;
    return lo;
}`,
          python: `def interactive_search(lo: int, hi: int) -> int:
    while lo < hi:
        mid = (lo + hi) // 2
        print("?", mid, flush=True)
        ans = input().strip()
        if ans == "yes":
            hi = mid
        else:
            lo = mid + 1
    print("!", lo, flush=True)
    return lo`,
        },
        questions: [
          {
            question: 'Guess the hidden number in [1, 10⁹] with "is it ≤ mid?" queries',
            idea: 'Inclusive binary search, about 30 queries. Flush every line. Test the loop on a range of length 1 and length 2 so the off-by-one has nowhere to hide.',
          },
          {
            question: 'Find the maximum by comparing pairs of indices',
            idea: 'A tournament, not a numeric binary search, unless the values themselves are what you can ask about. Count the comparisons against the cap before you start.',
          },
          {
            question: 'Interactive problems where the judge adapts the answers',
            idea: 'The hidden object can depend on your questions. Any strategy that assumes a fixed array and tries to "verify" it with too few queries can be fooled. Stick to a strategy that reduces a proven set of possibilities.',
          },
        ],
      },
    ],
  },
};
