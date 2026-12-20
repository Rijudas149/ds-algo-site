import { Topic } from '../../types/content';

export const graphTopics: Topic[] = [
  {
    id: 'graph-representations-traversals',
    section: 'ds-algo',
    category: 'Graphs & Network Flow',
    title: 'Graph Representations, BFS & DFS',
    tagline: 'Adjacency List vs Matrix, Connected Components, Bipartite Coloring, Cycle Detection, Multi-source BFS & 0-1 BFS.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'A Graph G = (V, E) models pairwise relationships between vertices V connected by directed or undirected, weighted or unweighted edges E. Almost every grid, state machine, dependency DAG, or social network is a graph.',
      '**Breadth-First Search (BFS)** explores vertices layer-by-layer using a Queue, guaranteeing the **shortest path** (minimum edges) in unweighted graphs in O(V + E). Variants include **Multi-Source BFS** (enqueue all sources at dist=0) and **0-1 BFS** (using a Deque for graphs with edge weights in {0, 1} in O(V + E)!).',
      '**Depth-First Search (DFS)** plunges as deep as possible via recursion or a stack, producing DFS spanning trees with Tree, Back, Forward, and Cross edges — the exact structural foundation of cycle detection, topological sorting, bridges, and strongly connected components.'
    ],
    whenToUse: [
      'Adjacency List (`vector<vector<int>>`): Default for sparse graphs (E << V^2), uses O(V + E) memory.',
      'Adjacency Matrix (`int g[V][V]`): Only for dense graphs with V <= 500 or Floyd-Warshall / Matrix Exponentiation.',
      'BFS: Unweighted shortest path, minimum steps/moves, level-by-level expansion, bipartite check.',
      'DFS: Connectivity, cycle detection (directed 3-color vs undirected parent check), tree traversals, backtracking.'
    ],
    commonPitfalls: [
      'Marking nodes visited when POPPING from BFS queue instead of when PUSHING — pushes duplicates into queue and blows up time/memory!',
      'Using 2-state visited[] for Directed Graph cycle detection — WRONG! A diamond DAG (1->2, 1->3, 2->4, 3->4) revisits 4 without a cycle. Directed cycle detection MUST use 3 colors (0=unvisited, 1=in current recursion stack, 2=finished).',
      'Forgetting disconnected graphs: always loop `for (int i = 1; i <= n; ++i) if (!vis[i]) dfs(i);`.'
    ],
    subConcepts: [
      {
        title: 'Directed vs Undirected Cycle Detection',
        summary: 'Parent tracking for undirected graphs; 3-color recursion stack for directed graphs.',
        details: [
          'Undirected: A cycle exists iff DFS sees a visited neighbor `v != parent`.',
          'Directed: Maintain `state[u] in {0, 1, 2}`. A cycle exists iff DFS sees an edge `u -> v` with `state[v] == 1` (a Back Edge to an active ancestor).'
        ]
      },
      {
        title: 'Bipartite Graph Check (2-Coloring)',
        summary: 'A graph is bipartite iff it contains NO odd-length cycles.',
        details: [
          'Run BFS/DFS coloring start node 0 and every neighbor `1 - color[u]`.',
          'If any edge connects two nodes of the SAME color, the graph is NOT bipartite.'
        ]
      },
      {
        title: '0-1 BFS (O(V + E) Shortest Path for {0, 1} Weights)',
        summary: 'Beats O((V+E) log V) Dijkstra when weights are only 0 and 1.',
        details: [
          'Use a Deque. When relaxing edge (u, v, w): if `dist[u] + w < dist[v]`, update `dist[v]`.',
          'If `w == 0`, push `v` to the FRONT of the deque; if `w == 1`, push `v` to the BACK. Deque stays sorted by distance!'
        ]
      }
    ],
    complexities: [
      { operation: 'BFS / DFS (Adjacency List)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' },
      { operation: 'BFS / DFS (Adjacency Matrix)', average: 'O(V^2)', worst: 'O(V^2)', space: 'O(V^2)' },
      { operation: '0-1 BFS (Deque)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' }
    ],
    pseudocodeTitle: '0-1 BFS & Directed 3-Color Cycle Detection',
    pseudocode: `// 0-1 BFS
dist[1..V] = INF; dist[src] = 0
deque dq = [src]
while dq not empty:
    u = dq.pop_front()
    for (v, w) in adj[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            if w == 0: dq.push_front(v)
            else: dq.push_back(v)

// Directed Cycle Check
function hasCycle(u):
    color[u] = 1   // IN_STACK
    for v in adj[u]:
        if color[v] == 1: return true
        if color[v] == 0 and hasCycle(v): return true
    color[u] = 2   // DONE
    return false`,
    example: {
      title: 'Bipartite Check on 4-Cycle vs 3-Cycle',
      problemStatement: 'Test if a 4-cycle (1-2-3-4-1) and a triangle (1-2-3-1) are bipartite.',
      input: 'Cycle 1-2-3-4-1 vs Triangle 1-2-3-1',
      output: '4-cycle: Bipartite (true); Triangle: Not Bipartite (false)',
      steps: [
        '4-cycle: color[1]=0 -> color[2]=1, color[4]=1 -> from 2, color[3]=0 -> from 4, neighbor 3 already has color 0 != 1 -> Valid!',
        'Triangle: color[1]=0 -> color[2]=1, color[3]=1 -> edge (2, 3) has color[2] == color[3] == 1 -> Conflict! Return false.'
      ],
      explanation: 'Any odd cycle forces two adjacent nodes to share a color.'
    },
    code: {
      title: 'Bipartite BFS + 0-1 BFS Template (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Check if graph is bipartite
bool isBipartite(int n, const vector<vector<int>>& adj) {
    vector<int> color(n + 1, -1);
    for (int s = 1; s <= n; ++s) {
        if (color[s] != -1) continue;
        queue<int> q;
        color[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) { color[v] = color[u] ^ 1; q.push(v); }
                else if (color[v] == color[u]) return false;
            }
        }
    }
    return true;
}

// 0-1 BFS shortest paths
vector<int> zeroOneBFS(int n, int src, const vector<vector<pair<int,int>>>& adj) {
    const int INF = 1e9;
    vector<int> dist(n + 1, INF);
    deque<int> dq;
    dist[src] = 0; dq.push_front(src);
    while (!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.push_front(v);
                else dq.push_back(v);
            }
        }
    }
    return dist;
}`,
      python: `from collections import deque

def is_bipartite(n: int, adj: list[list[int]]) -> bool:
    color = [-1] * (n + 1)
    for s in range(1, n + 1):
        if color[s] != -1:
            continue
        color[s] = 0
        q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = color[u] ^ 1
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True

def zero_one_bfs(n: int, src: int, adj: list[list[tuple[int, int]]]) -> list[int]:
    INF = 10**9
    dist = [INF] * (n + 1)
    dist[src] = 0
    dq = deque([src])
    while dq:
        u = dq.popleft()
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist`
    },
    references: [
      { topicId: 'stacks-queues', label: 'Stacks, Queues & Deques', reason: 'Queues power BFS; Deques power 0-1 BFS.' },
      { topicId: 'pattern-bfs-shortest-state', label: 'BFS State-Space & Multi-Source Pattern', reason: 'Applies BFS/0-1 BFS to grids and implicit state graphs.' }
    ],
    problems: [
      {
        id: 'cf-687a',
        title: 'NP-Hard Problem',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/687/A',
        rating: '1500',
        subtopic: 'Bipartite 2-Coloring',
        hint: 'Vertex cover partition into two independent sets is literally checking if the graph is bipartite.'
      },
      {
        id: 'atc-abc176-d',
        title: 'Wizard in Maze',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc176/tasks/abc176_d',
        rating: 'ABC-D',
        subtopic: '0-1 BFS on Grid',
        hint: 'Walking to 4 neighbors has cost 0; warping to a 5x5 neighborhood has cost 1 -> run 0-1 BFS!'
      },
      {
        id: 'cc-reverse',
        title: 'Chef and Reversing',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/REVERSE',
        rating: '1500',
        subtopic: '0-1 BFS Directed Graph',
        hint: 'Add original directed edge (u -> v) with weight 0 and reversed edge (v -> u) with weight 1.'
      }
    ]
  },
  {
    id: 'topological-scc',
    section: 'ds-algo',
    category: 'Graphs & Network Flow',
    title: 'Topological Sort, Bridges, Articulation & SCC',
    tagline: 'Kahn\'s Algorithm, Kosaraju & Tarjan SCC, Condensation DAG, Tarjan Bridges/Articulation Points, and 2-SAT.',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      '**Topological Sort** orders vertices of a Directed Acyclic Graph (DAG) so every edge u -> v has u before v. Kahn\'s BFS algorithm (tracking in-degrees) simultaneously detects cycles (if output size < V) and finds the lexicographically smallest order (using a min-heap instead of queue).',
      '**Strongly Connected Components (SCC)** partition any directed graph into maximal subsets where every node can reach every other node. Contracting each SCC into a single super-node produces a **Condensation DAG**, turning cyclic directed graph problems into DAG DP!',
      '**Bridges & Articulation Points** (Tarjan\'s low-link algorithm) find critical edges/vertices whose removal disconnects an undirected graph in a single O(V + E) DFS pass.'
    ],
    whenToUse: [
      'Task scheduling, course prerequisites, build dependency order, DAG DP -> Topological Sort.',
      'Any directed graph reachability/DP problem with cycles -> Tarjan/Kosaraju SCC + Condensation DAG.',
      'Boolean satisfiability with 2 literals per clause `(x OR y)` -> Implication graph + SCC (**2-SAT** in O(V + E)!).',
      'Network reliability / finding biconnected components -> Tarjan\'s Bridges & Articulation Points.'
    ],
    commonPitfalls: [
      'In Tarjan\'s Bridges with parallel (multi) edges: skipping `if (v == parent)` skips ALL edges to parent — track `parent_edge_id` instead of `parent_vertex` when multi-edges exist!',
      'In Tarjan\'s SCC: only update `low[u] = min(low[u], tin[v])` for visited node `v` IF `v` is currently ON the recursion stack (`inStack[v] == true`), NEVER for cross-edges to already-finished SCCs!',
      'Forgetting that Kosaraju\'s second DFS runs on the TRANSPOSED (reversed) graph in reverse postorder.'
    ],
    subConcepts: [
      {
        title: 'Kahn\'s Algorithm (BFS Topological Sort)',
        summary: 'Peel off 0-indegree nodes iteratively; detects cycles automatically.',
        details: [
          'Compute `indeg[v]` for all vertices. Push all vertices with `indeg == 0` into a queue (or min-heap for lexicographical order).',
          'Pop u, append to topo, decrement `indeg[v]` for each neighbor v; if `indeg[v] == 0`, push v.',
          'If `topo.size() < V`, the graph has a cycle!'
        ]
      },
      {
        title: 'Tarjan\'s SCC & 2-SAT',
        summary: 'Single-DFS SCC computation and linear-time boolean 2-SAT solver.',
        details: [
          'Tarjan maintains `tin[u]` (discovery time) and `low[u]` (earliest reachable `tin` on stack). When `low[u] == tin[u]`, u is the root of an SCC — pop stack until u.',
          '2-SAT: Clause `(a OR b)` becomes two implications `(!a -> b)` and `(!b -> a)`. Unsatisfiable iff `comp[x] == comp[!x]`. Otherwise assign `x = (comp[x] < comp[!x])` (Tarjan outputs SCCs in reverse topological order!).'
        ]
      },
      {
        title: 'Tarjan\'s Bridges & Articulation Points',
        summary: 'Low-link values identify cut edges and cut vertices in O(V + E).',
        details: [
          'Edge (u, v) is a **Bridge** iff `low[v] > tin[u]` (no back-edge from v\'s subtree reaches u or above).',
          'Non-root vertex u is an **Articulation Point** iff it has a child v with `low[v] >= tin[u]`. Root is an articulation point iff it has >= 2 DFS children.'
        ]
      }
    ],
    complexities: [
      { operation: 'Kahn\'s / DFS Topological Sort', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' },
      { operation: 'Tarjan / Kosaraju SCC', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' },
      { operation: 'Tarjan Bridges / Articulation Points', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' },
      { operation: '2-SAT Solver', average: 'O(Vars + Clauses)', worst: 'O(Vars + Clauses)', space: 'O(Vars + Clauses)' }
    ],
    pseudocodeTitle: 'Tarjan\'s Strongly Connected Components (Single DFS)',
    pseudocode: `function tarjan(u):
    tin[u] = low[u] = ++timer
    st.push(u); inStack[u] = true
    for v in adj[u]:
        if tin[v] == 0:
            tarjan(v)
            low[u] = min(low[u], low[v])
        else if inStack[v]:
            low[u] = min(low[u], tin[v])
    if low[u] == tin[u]:
        sccId += 1
        repeat:
            w = st.pop(); inStack[w] = false
            comp[w] = sccId
        until w == u`,
    example: {
      title: 'Kahn\'s Topological Sort on Course Dependencies',
      problemStatement: 'Courses 0->1, 0->2, 1->3, 2->3. Find a valid topological ordering.',
      input: 'V = 4, Edges = [(0,1), (0,2), (1,3), (2,3)]',
      output: '[0, 1, 2, 3]',
      steps: [
        'indeg = [0, 1, 1, 2]. Queue = [0].',
        'Pop 0 -> topo = [0]. Decrement indeg[1]=0, indeg[2]=0 -> Queue = [1, 2].',
        'Pop 1 -> topo = [0, 1]. Decrement indeg[3]=1.',
        'Pop 2 -> topo = [0, 1, 2]. Decrement indeg[3]=0 -> Queue = [3].',
        'Pop 3 -> topo = [0, 1, 2, 3]. Size == 4 -> Valid DAG!'
      ],
      explanation: 'Every prerequisite is emitted strictly before any course that depends on it.'
    },
    code: {
      title: 'Kahn\'s Topological Sort & Tarjan\'s SCC (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Kahn's Topological Sort (returns empty if cycle exists)
vector<int> topoSort(int n, const vector<vector<int>>& adj) {
    vector<int> indeg(n, 0), order;
    for (int u = 0; u < n; ++u)
        for (int v : adj[u]) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == n ? order : vector<int>{};
}

// Tarjan's SCC in O(V + E)
struct TarjanSCC {
    int n, timer = 0, sccCnt = 0;
    vector<vector<int>> adj;
    vector<int> tin, low, comp, st;
    vector<bool> inSt;

    TarjanSCC(int n) : n(n), adj(n), tin(n, 0), low(n, 0), comp(n, -1), inSt(n, false) {}
    void addEdge(int u, int v) { adj[u].push_back(v); }

    void dfs(int u) {
        tin[u] = low[u] = ++timer;
        st.push_back(u); inSt[u] = true;
        for (int v : adj[u]) {
            if (!tin[v]) { dfs(v); low[u] = min(low[u], low[v]); }
            else if (inSt[v]) low[u] = min(low[u], tin[v]);
        }
        if (low[u] == tin[u]) {
            while (true) {
                int w = st.back(); st.pop_back();
                inSt[w] = false; comp[w] = sccCnt;
                if (w == u) break;
            }
            sccCnt++;
        }
    }
    void run() { for (int i = 0; i < n; ++i) if (!tin[i]) dfs(i); }
};`,
      python: `from collections import deque
import sys
sys.setrecursionlimit(300000)

def topo_sort(n: int, adj: list[list[int]]) -> list[int]:
    indeg = [0] * n
    for u in range(n):
        for v in adj[u]:
            indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []

def tarjan_scc(n: int, adj: list[list[int]]) -> tuple[int, list[int]]:
    tin = [0] * n
    low = [0] * n
    comp = [-1] * n
    in_st = [False] * n
    st: list[int] = []
    timer = 0
    scc_cnt = 0

    def dfs(u: int) -> None:
        nonlocal timer, scc_cnt
        timer += 1
        tin[u] = low[u] = timer
        st.append(u)
        in_st[u] = True
        for v in adj[u]:
            if tin[v] == 0:
                dfs(v)
                low[u] = min(low[u], low[v])
            elif in_st[v]:
                low[u] = min(low[u], tin[v])
        if low[u] == tin[u]:
            while True:
                w = st.pop()
                in_st[w] = False
                comp[w] = scc_cnt
                if w == u:
                    break
            scc_cnt += 1

    for i in range(n):
        if tin[i] == 0:
            dfs(i)
    return scc_cnt, comp`
    },
    references: [
      { topicId: 'graph-representations-traversals', label: 'Graph Traversals (BFS & DFS)', reason: 'DFS discovery/finish times directly enable Tarjan\'s SCC & Bridges.' },
      { topicId: 'dynamic-programming', label: 'Dynamic Programming', reason: 'DAG DP runs directly over Topological Sort or SCC Condensation DAG.' }
    ],
    problems: [
      {
        id: 'cf-510c',
        title: 'Fox And Names',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/510/C',
        rating: '1600',
        subtopic: 'Topological Sort (Alien Dictionary)',
        hint: 'Compare adjacent words to add directed character edges; watch out for prefix-after-longer-word contradiction!'
      },
      {
        id: 'cf-427c',
        title: 'Checkposts',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/427/C',
        rating: '1700',
        subtopic: 'Strongly Connected Components',
        hint: 'Find SCCs; in each SCC pick the minimum-cost vertex and multiply the counts of min-cost vertices across all SCCs.'
      },
      {
        id: 'atc-acl-g',
        title: 'SCC (AtCoder Library Practice G)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/practice2/tasks/practice2_g',
        rating: 'ACL-G',
        subtopic: 'Tarjan / Kosaraju SCC Topological Order',
        hint: 'Tarjan outputs SCCs in reverse topological order — simply reverse the list of components!'
      }
    ]
  },
  {
    id: 'shortest-paths',
    section: 'ds-algo',
    category: 'Graphs & Network Flow',
    title: 'Shortest Path Algorithms',
    tagline: 'Dijkstra (O((V+E) log V)), Bellman-Ford (Negative Weights & Cycles), Floyd-Warshall (APSP), and Johnson\'s Algorithm.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'Choosing the right shortest-path algorithm depends strictly on two properties: (1) Single-Source vs All-Pairs, and (2) Edge Weight Domain (unweighted -> BFS; {0,1} -> 0-1 BFS; non-negative -> Dijkstra; negative edges -> Bellman-Ford / SPFA; small V <= 500 All-Pairs -> Floyd-Warshall).',
      '**Dijkstra\'s Algorithm** greedily settles the closest unsettled vertex using a Min-Heap. Because all edge weights are >= 0, once a vertex `u` is popped at its minimum distance, no future path can ever improve `dist[u]`.',
      '**Bellman-Ford** relaxes all E edges V - 1 times in O(VE), handling negative weights and detecting negative cycles on a V-th relaxation pass. **Floyd-Warshall** computes All-Pairs Shortest Paths in 4 lines of O(V^3) DP.'
    ],
    whenToUse: [
      'Non-negative weighted single-source shortest path -> Dijkstra with Min-Heap.',
      'Negative edge weights or negative cycle detection -> Bellman-Ford.',
      'All-pairs shortest paths or transitive closure with V <= 500 -> Floyd-Warshall.',
      'Shortest path on a DAG (even with negative weights!) -> O(V + E) DP in Topological Order!'
    ],
    commonPitfalls: [
      'Running Dijkstra on graphs with negative edges — can produce WRONG answers or exponential runtime!',
      'Forgetting the stale-entry check `if (d > dist[u]) continue;` after popping from Dijkstra\'s priority queue -> degrades to O(E^2) TLE on dense/crafted graphs!',
      'Putting the `k` loop INSIDE the `i, j` loops in Floyd-Warshall — `k` (intermediate vertex) MUST be the OUTERMOST loop!',
      'Using `INT_MAX` (2*10^9) instead of `1e18` (`long long`) when path sums exceed 32-bit integers.'
    ],
    subConcepts: [
      {
        title: 'Dijkstra with Lazy Priority Queue',
        summary: 'Push new (dist, v) pairs without decrease-key; skip outdated entries on pop.',
        details: [
          'Check `if (d > dist[u]) continue;` immediately upon popping `(d, u)`.',
          'To reconstruct the actual shortest path, maintain `parent[v] = u` whenever `dist[v]` improves.'
        ]
      },
      {
        title: 'Bellman-Ford & Negative Cycle Detection',
        summary: 'Relaxes all edges V - 1 times; any V-th relaxation proves a reachable negative cycle.',
        details: [
          'Shortest simple path has at most V - 1 edges. After V - 1 rounds, all shortest paths are converged unless a negative cycle exists.',
          'To check if a negative cycle lies specifically on a path from S to T, run BFS/DFS from nodes relaxed on the V-th pass to see if T is reachable.'
        ]
      },
      {
        title: 'Floyd-Warshall (DP over Intermediate Vertices)',
        summary: 'dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for k = 1..V.',
        details: [
          'Invariant: After iteration k, `dist[i][j]` is the shortest path from i to j using ONLY intermediate vertices in {1..k}.',
          'Also detects negative cycles: if `dist[i][i] < 0` for any i, vertex i is on a negative cycle.'
        ]
      }
    ],
    complexities: [
      { operation: 'Dijkstra (Binary Heap)', average: 'O((V + E) log V)', worst: 'O((V + E) log V)', space: 'O(V + E)' },
      { operation: 'Bellman-Ford', average: 'O(V * E)', worst: 'O(V * E)', space: 'O(V + E)' },
      { operation: 'Floyd-Warshall (APSP)', average: 'O(V^3)', worst: 'O(V^3)', space: 'O(V^2)' },
      { operation: 'DAG Shortest Path (Topo DP)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V + E)' }
    ],
    pseudocodeTitle: 'Dijkstra\'s Algorithm & Floyd-Warshall',
    pseudocode: `// Dijkstra (non-negative weights)
dist[1..V] = INF; dist[src] = 0
minHeap pq = [(0, src)]
while pq not empty:
    (d, u) = pq.pop()
    if d > dist[u]: continue           // CRITICAL stale check!
    for (v, w) in adj[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            parent[v] = u
            pq.push((dist[v], v))

// Floyd-Warshall (k MUST be outermost!)
for k = 1 to V:
    for i = 1 to V:
        for j = 1 to V:
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`,
    example: {
      title: 'Dijkstra from Node 1 on Weighted Graph',
      problemStatement: 'Edges: 1-2(4), 1-3(1), 3-2(2), 2-4(1), 3-4(5). Find shortest distances from node 1.',
      input: 'src = 1, 4 nodes',
      output: 'dist = [_, 0, 3, 1, 4]',
      steps: [
        'Start: dist[1]=0, pq=[(0,1)].',
        'Pop (0,1): relax 2->4, 3->1. pq=[(1,3), (4,2)].',
        'Pop (1,3): relax 2->min(4, 1+2)=3, 4->1+5=6. pq=[(3,2), (4,2), (6,4)].',
        'Pop (3,2): relax 4->min(6, 3+1)=4. pq=[(4,2), (4,4), (6,4)].',
        'Pop (4,2): d=4 > dist[2]=3 -> SKIP stale entry!',
        'Pop (4,4): no better edges. Pop (6,4): stale -> SKIP. Done!'
      ],
      explanation: 'Notice how (4,2) was pushed earlier and skipped cleanly once (3,2) settled node 2.'
    },
    code: {
      title: 'Dijkstra with Path Reconstruction (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

pair<vector<long long>, vector<int>> dijkstra(
    int n, int src, const vector<vector<pair<int, long long>>>& adj) {
    const long long INF = 4e18;
    vector<long long> dist(n + 1, INF);
    vector<int> parent(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;

    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                parent[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
    return {dist, parent};
}`,
      python: `import heapq

def dijkstra(n: int, src: int, adj: list[list[tuple[int, int]]]) -> tuple[list[int], list[int]]:
    INF = 10**18
    dist = [INF] * (n + 1)
    parent = [-1] * (n + 1)
    dist[src] = 0
    pq = [(0, src)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                parent[v] = u
                heapq.heappush(pq, (nd, v))
    return dist, parent`
    },
    references: [
      { topicId: 'heaps-priority-queues', label: 'Heaps & Priority Queues', reason: 'Min-Heap extracts the closest unsettled node in O(log V).' },
      { topicId: 'pattern-shortest-path-layered', label: 'Layered Graphs / State-Space Dijkstra Pattern', reason: 'Extends Dijkstra to states like (node, coupons_left) or (node, parity).' }
    ],
    problems: [
      {
        id: 'cf-20c',
        title: 'Dijkstra?',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/20/C',
        rating: '1900',
        subtopic: 'Dijkstra + Path Reconstruction',
        hint: 'Classic Dijkstra from 1 to N using 64-bit distances and parent[] pointer backtracking.'
      },
      {
        id: 'cf-295b',
        title: 'Greg and Graph',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/295/B',
        rating: '1700',
        subtopic: 'Reverse-Order Floyd-Warshall',
        hint: 'Instead of deleting vertices, add them in REVERSE order — each newly added vertex is the next `k` in Floyd-Warshall!'
      },
      {
        id: 'atc-abc061-d',
        title: 'Score Attack',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc061/tasks/abc061_d',
        rating: 'ABC-D',
        subtopic: 'Bellman-Ford Negative Cycle Reachability',
        hint: 'Negate edge weights and run Bellman-Ford; check specifically if a negative cycle can reach vertex N.'
      }
    ]
  },
  {
    id: 'mst',
    section: 'ds-algo',
    category: 'Graphs & Network Flow',
    title: 'Minimum Spanning Trees (MST)',
    tagline: 'Cut Property, Cycle Property, Kruskal\'s Algorithm (DSU), Prim\'s Algorithm (Heap), and Second-Best MST.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'A Spanning Tree of a connected undirected graph connects all V vertices using exactly V - 1 edges with no cycles. A **Minimum Spanning Tree (MST)** minimizes the sum of edge weights.',
      'Two fundamental theorems make greedy MST algorithms 100% optimal: (1) **Cut Property**: the minimum-weight edge crossing ANY cut (S, V\\S) belongs to some MST; (2) **Cycle Property**: the heaviest edge in ANY cycle can safely be excluded.',
      '**Kruskal\'s Algorithm** sorts edges by weight and greedily adds an edge iff its endpoints are in different DSU components — O(E log E), ideal for sparse graphs. **Prim\'s Algorithm** grows a single tree from a root using a Min-Heap — O((V + E) log V), or O(V^2) without heap for dense graphs (like complete Euclidean graphs with V = 5000).'
    ],
    whenToUse: [
      'Connecting all nodes/cities/servers with minimum total cost.',
      'Minimizing the MAXIMUM edge weight on a path between u and v (Minimax Path always lies on the MST!).',
      'Clustering into K components with maximum inter-cluster distance -> stop Kruskal\'s when `components == K`!'
    ],
    commonPitfalls: [
      'Forgetting to check if the graph is actually connected (`edgesUsed == V - 1`) before claiming an MST exists.',
      'Using Kruskal\'s on a complete graph of V = 5000 (E = 1.25 * 10^7 edges -> MLE/TLE sorting edges): use O(V^2) Prim\'s without storing the edge list!'
    ],
    subConcepts: [
      {
        title: 'Kruskal\'s Algorithm vs Prim\'s Algorithm',
        summary: 'Edge-centric DSU vs Vertex-centric Priority Queue.',
        details: [
          'Kruskal: Sort E edges O(E log E), iterate and `if (dsu.unite(u, v)) cost += w;`. Super clean in CP.',
          'Prim (Dense O(V^2)): Maintain `minEdge[v]` array; in each of V iterations, scan for unvisited vertex with smallest `minEdge[v]` and relax all neighbors in O(V). Zero heap, zero edge storage!'
        ]
      },
      {
        title: 'MST Minimax Property & Second-Best MST',
        summary: 'Powerful corollaries of the Cycle Property.',
        details: [
          'Minimax Path: The path between u and v in the MST minimizes the maximum edge weight among ALL paths between u and v.',
          'Second-Best MST: Differs from the MST by swapping exactly ONE non-MST edge (u, v, w) for the heaviest MST edge on the tree path between u and v (found via Binary Lifting in O(log V))!'
        ]
      }
    ],
    complexities: [
      { operation: 'Kruskal\'s Algorithm (DSU)', average: 'O(E log E)', worst: 'O(E log E)', space: 'O(V + E)' },
      { operation: 'Prim\'s (Binary Heap)', average: 'O((V + E) log V)', worst: 'O((V + E) log V)', space: 'O(V + E)' },
      { operation: 'Prim\'s (Dense Array, no Heap)', average: 'O(V^2)', worst: 'O(V^2)', space: 'O(V)' }
    ],
    pseudocodeTitle: 'Kruskal\'s MST Algorithm',
    pseudocode: `function kruskal(V, edges):
    sort edges by weight ascending
    dsu = DSU(V)
    mstWeight = 0, used = 0
    for (u, v, w) in edges:
        if dsu.unite(u, v):
            mstWeight += w
            used += 1
            if used == V - 1: break
    return (used == V - 1) ? mstWeight : IMPOSSIBLE`,
    example: {
      title: 'Kruskal\'s MST on 4-Vertex Graph',
      problemStatement: 'Edges: (1,2,1), (2,3,2), (1,3,3), (3,4,4), (2,4,5). Find MST weight.',
      input: 'V = 4, 5 weighted edges',
      output: 'MST Weight = 7 using edges (1,2), (2,3), (3,4)',
      steps: [
        'Sorted edges: (1,2,1), (2,3,2), (1,3,3), (3,4,4), (2,4,5).',
        'Take (1,2,1): unite(1,2) ok -> weight=1, used=1.',
        'Take (2,3,2): unite(2,3) ok -> weight=3, used=2.',
        'Skip (1,3,3): find(1)==find(3) -> would form cycle!',
        'Take (3,4,4): unite(3,4) ok -> weight=7, used=3 == V-1 -> Stop!'
      ],
      explanation: 'Skipping cycle-forming edges while ascending by weight guarantees the global minimum spanning tree.'
    },
    code: {
      title: 'Kruskal\'s MST in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Edge { int u, v; long long w; };

long long kruskal(int n, vector<Edge>& edges) {
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) {
        return a.w < b.w;
    });
    vector<int> p(n + 1), sz(n + 1, 1);
    iota(p.begin(), p.end(), 0);
    function<int(int)> find = [&](int x) { return p[x] == x ? x : p[x] = find(p[x]); };

    long long total = 0;
    int used = 0;
    for (auto& e : edges) {
        int rx = find(e.u), ry = find(e.v);
        if (rx != ry) {
            if (sz[rx] < sz[ry]) swap(rx, ry);
            p[ry] = rx; sz[rx] += sz[ry];
            total += e.w;
            if (++used == n - 1) break;
        }
    }
    return used == n - 1 ? total : -1;
}`,
      python: `def kruskal(n: int, edges: list[tuple[int, int, int]]) -> int:
    """edges: list of (u, v, w), 1-indexed vertices. Returns MST weight or -1."""
    edges.sort(key=lambda e: e[2])
    parent = list(range(n + 1))
    sz = [1] * (n + 1)

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    used = 0
    for u, v, w in edges:
        rx, ry = find(u), find(v)
        if rx != ry:
            if sz[rx] < sz[ry]:
                rx, ry = ry, rx
            parent[ry] = rx
            sz[rx] += sz[ry]
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1`
    },
    references: [
      { topicId: 'dsu', label: 'Disjoint Set Union (DSU)', reason: 'DSU powers Kruskal\'s O(α(V)) cycle check.' },
      { topicId: 'heaps-priority-queues', label: 'Heaps & Priority Queues', reason: 'Min-heap powers Prim\'s algorithm.' }
    ],
    problems: [
      {
        id: 'cf-1245d',
        title: 'Shichikuji and Power Grid',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1245/D',
        rating: '1900',
        subtopic: 'Super-Source Trick + O(V^2) Prim\'s MST',
        hint: 'Add dummy vertex 0 connected to city i with edge weight c_i (power station cost), then find MST of complete graph!'
      },
      {
        id: 'cf-609e',
        title: 'Minimum spanning tree for each edge',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/609/E',
        rating: '2100',
        subtopic: 'MST + Binary Lifting Max Edge on Path',
        hint: 'For each non-MST edge (u, v, w), replace the heaviest MST edge on the u-v path using LCA Binary Lifting.'
      },
      {
        id: 'atc-abc218-e',
        title: 'Destruction',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc218/tasks/abc218_e',
        rating: 'ABC-E',
        subtopic: 'MST with Negative Edge Weights',
        hint: 'Keep all negative-weight edges even if they form cycles; use Kruskal for positive edges to maximize removed sum.'
      }
    ]
  },
  {
    id: 'network-flow',
    section: 'ds-algo',
    category: 'Graphs & Network Flow',
    title: 'Network Flow & Bipartite Matching',
    tagline: 'Max-Flow Min-Cut Theorem, Edmonds-Karp, Dinic\'s Algorithm, Bipartite Matching (Hopcroft-Karp / Kuhn), and Min-Cost Max-Flow.',
    difficulty: 'Expert',
    interviewFrequency: 'CP-Focused',
    overview: [
      'A Flow Network is a directed graph with edge capacities `cap(u, v) >= 0`, a source `S`, and a sink `T`. **Maximum Flow** finds the maximum units pushed from S to T respecting capacity and flow conservation.',
      'By the **Max-Flow Min-Cut Theorem**, the maximum flow from S to T equals the minimum total capacity of edges whose removal disconnects S from T! This lets you model seemingly non-flow problems (project selection, grid coloring, image segmentation, edge-disjoint paths, bipartite matching) as Max-Flow / Min-Cut.',
      '**Dinic\'s Algorithm** builds a BFS Level Graph and pushes blocking flows via DFS with a current-arc pointer `ptr[]`, running in O(V^2 E) worst-case — and astonishingly **O(E sqrt(V))** on unit-capacity networks like Bipartite Matching!'
    ],
    whenToUse: [
      'Maximum Bipartite Matching (assigning jobs to workers, dominoes on chessboard) -> Dinic\'s in O(E sqrt(V)) or Kuhn\'s.',
      'Minimum Vertex Cover in a Bipartite Graph (= Max Matching by König\'s Theorem) & Maximum Independent Set (= V - Max Matching).',
      'Minimum Cut / Project Selection with dependencies (assign each item to set S or set T minimizing penalties).'
    ],
    commonPitfalls: [
      'Forgetting reverse residual edges (initialized with capacity 0) — without residual back-edges, flow cannot be rerouted and gives WRONG answers!',
      'Omitting the current-arc optimization (`for (int& cid = ptr[u]; ...)`): without it, Dinic\'s degrades to O(V E^2) and TLEs.',
      'Vertex capacities: split vertex `v` into `v_in -> v_out` with an edge of capacity `cap(v)`.'
    ],
    subConcepts: [
      {
        title: 'Residual Graph & Augmenting Paths',
        summary: 'Pushing `f` units along `u -> v` subtracts `f` from `cap(u,v)` and adds `f` to `cap(v,u)`.',
        details: [
          'Residual back-edges allow future paths to "undo" earlier greedy flow decisions.',
          'When no S-to-T path exists in the residual graph, the current flow is globally optimal, and the set of vertices reachable from S forms one side of the Minimum Cut!'
        ]
      },
      {
        title: 'Dinic\'s Algorithm (Level Graph + Blocking Flow)',
        summary: 'The gold-standard CP Max-Flow algorithm.',
        details: [
          'Phase 1 (BFS): Compute shortest hop distance `level[v]` from S in residual graph. Stop if `level[T] == -1`.',
          'Phase 2 (DFS): Push flow only along edges where `level[v] == level[u] + 1` until no more flow can be pushed (blocking flow). Advance `ptr[u]` so dead-end edges are never retried in the same phase.'
        ]
      }
    ],
    complexities: [
      { operation: 'Edmonds-Karp (BFS Augment)', average: 'O(V * E^2)', worst: 'O(V * E^2)', space: 'O(V + E)' },
      { operation: 'Dinic\'s (General Capacities)', average: 'O(V^2 * E)', worst: 'O(V^2 * E)', space: 'O(V + E)' },
      { operation: 'Dinic\'s (Bipartite / Unit Cap)', average: 'O(E * sqrt(V))', worst: 'O(E * sqrt(V))', space: 'O(V + E)' }
    ],
    pseudocodeTitle: 'Dinic\'s Max-Flow Algorithm',
    pseudocode: `function dinic(S, T):
    flow = 0
    while bfsLevelGraph(S, T):        // builds level[] from S; false if T unreachable
        reset ptr[0..V-1] = 0
        while (pushed = dfsBlocking(S, T, INF)) > 0:
            flow += pushed
    return flow`,
    example: {
      title: 'Maximum Bipartite Matching via Dinic\'s',
      problemStatement: 'Left workers {1,2}, Right jobs {3,4}. Edges: 1-3, 1-4, 2-3. Find maximum matching.',
      input: 'S=0 -> {1,2} (cap 1); {3,4} -> T=5 (cap 1); 1->3, 1->4, 2->3 (cap 1)',
      output: 'Max Matching = 2 (1->4, 2->3)',
      steps: [
        'Phase 1: Push 1 along 0->1->3->5. Residual back-edge 3->1 now has cap 1.',
        'Phase 2: Push 1 along 0->2->3->1->4->5 (uses back-edge 3->1 to reroute worker 1 from job 3 to job 4!).',
        'No more S->T paths in residual graph -> Max Flow = 2.'
      ],
      explanation: 'Residual back-edges automatically find alternating augmenting paths without manual backtracking.'
    },
    code: {
      title: 'Dinic\'s Maximum Flow Template (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct Dinic {
    struct Edge { int to, rev; long long cap; };
    int n;
    vector<vector<Edge>> adj;
    vector<int> level, ptr;

    Dinic(int n) : n(n), adj(n), level(n), ptr(n) {}

    void addEdge(int u, int v, long long cap) {
        adj[u].push_back({v, (int)adj[v].size(), cap});
        adj[v].push_back({u, (int)adj[u].size() - 1, 0});
    }

    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1);
        queue<int> q;
        level[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (auto& e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] != -1;
    }

    long long dfs(int u, int t, long long pushed) {
        if (pushed == 0 || u == t) return pushed;
        for (int& cid = ptr[u]; cid < (int)adj[u].size(); ++cid) {
            auto& e = adj[u][cid];
            if (e.cap == 0 || level[e.to] != level[u] + 1) continue;
            long long tr = dfs(e.to, t, min(pushed, e.cap));
            if (tr == 0) continue;
            e.cap -= tr;
            adj[e.to][e.rev].cap += tr;
            return tr;
        }
        return 0;
    }

    long long maxFlow(int s, int t) {
        long long flow = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (long long pushed = dfs(s, t, 4e18)) flow += pushed;
        }
        return flow;
    }
};`,
      python: `from collections import deque

class Dinic:
    """Dinic's Max-Flow algorithm: O(V^2 E) general, O(E sqrt(V)) bipartite."""
    def __init__(self, n: int):
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.adj[u].append([v, len(self.adj[v]), cap])
        self.adj[v].append([u, len(self.adj[u]) - 1, 0])

    def _bfs(self, s: int, t: int, level: list[int]) -> bool:
        for i in range(self.n):
            level[i] = -1
        level[s] = 0
        q = deque([s])
        while q:
            u = q.popleft()
            for v, _, cap in self.adj[u]:
                if cap > 0 and level[v] == -1:
                    level[v] = level[u] + 1
                    q.append(v)
        return level[t] != -1

    def _dfs(self, u: int, t: int, pushed: int, level: list[int], ptr: list[int]) -> int:
        if pushed == 0 or u == t:
            return pushed
        while ptr[u] < len(self.adj[u]):
            e = self.adj[u][ptr[u]]
            v, rev, cap = e
            if cap > 0 and level[v] == level[u] + 1:
                tr = self._dfs(v, t, min(pushed, cap), level, ptr)
                if tr > 0:
                    e[2] -= tr
                    self.adj[v][rev][2] += tr
                    return tr
            ptr[u] += 1
        return 0

    def max_flow(self, s: int, t: int) -> int:
        flow = 0
        level = [-1] * self.n
        INF = 10**18
        while self._bfs(s, t, level):
            ptr = [0] * self.n
            while True:
                pushed = self._dfs(s, t, INF, level, ptr)
                if pushed == 0:
                    break
                flow += pushed
        return flow`
    },
    references: [
      { topicId: 'graph-representations-traversals', label: 'Graph Traversals (BFS & DFS)', reason: 'Dinic\'s alternates BFS level graphs and DFS blocking flows.' }
    ],
    problems: [
      {
        id: 'atc-acl-d',
        title: 'Maxflow (AtCoder Library Practice D)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/practice2/tasks/practice2_d',
        rating: 'ACL-D',
        subtopic: 'Bipartite Grid Matching via Dinic',
        hint: 'Color chessboard cells (r+c)%2 into Left and Right; run Dinic to place maximum 1x2 dominoes.'
      },
      {
        id: 'cf-546e',
        title: 'Soldier and Traveling',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/546/E',
        rating: '2100',
        subtopic: 'Flow Modeling & Flow Reconstruction',
        hint: 'Split each city into in-layer (from S with cap a_i) and out-layer (to T with cap b_i); connect adjacent cities with INF cap.'
      },
      {
        id: 'cf-1082g',
        title: 'Petya and Graph',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1082/G',
        rating: '2400',
        subtopic: 'Max-Weight Closure (Min-Cut)',
        hint: 'Classic Project Selection Min-Cut: S -> edge node (cap w_e), edge node -> endpoints (INF), vertex node -> T (cap a_v).'
      }
    ]
  }
];
