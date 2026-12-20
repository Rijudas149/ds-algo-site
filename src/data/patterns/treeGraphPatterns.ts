import { Topic } from '../../types/content';

export const treeGraphPatterns: Topic[] = [
  {
    id: 'pattern-tree-dfs-rerooting',
    section: 'patterns',
    category: 'Tree & Graph Patterns',
    title: 'Tree DFS, Subtree Aggregation & Rerooting DP',
    tagline: 'Bottom-up Subtree DP, Top-down In-Out / Rerooting DP (answers for EVERY root in O(N)), and Euler Tour + Range Queries.',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      'Most tree problems ask for a value computed over a rooted tree (like sum of distances from root, max independent set, or number of colorings). A single bottom-up **Post-order DFS** (`dfs1`) solves it for ONE fixed root (say root = 1) in O(N).',
      'What if the problem asks for the answer **for EVERY vertex u = 1..N as the root** (e.g., "for every node u, find the sum of distances from u to all other nodes")? Running DFS from each node would be O(N^2) TLE!',
      'The **Rerooting Technique (In-Out DP)** solves ALL N roots in **O(N) total** via a second top-down DFS (`dfs2`): when shifting the root along edge `u -> v`, only `u` and `v` change roles (v\'s subtree becomes 1 step closer, and all `N - sz[v]` nodes outside v\'s subtree become 1 step farther!). For non-invertible operations like max/product mod M, use **Prefix & Suffix aggregates** over `u`\'s children list!'
    ],
    whenToUse: [
      'Problem asks to compute an answer for EVERY vertex `u` in a tree (e.g., sum of distances, max distance / eccentricity, number of ways rooted at u).',
      'Path/subtree optimization on trees (House Robber III, Tree Matching, Tree Diameter).',
      'Subtree queries with updates -> combine with Euler Tour (`tin[u], tout[u]`) + Fenwick/Segment Tree.'
    ],
    commonPitfalls: [
      'Using division / subtraction during rerooting when the operation is `max` or `product mod M` (where a child could be 0 mod M)! Use **Prefix & Suffix arrays** over each node\'s children instead of dividing!',
      'Forgetting to initialize `sz[u] = 1` before iterating children in `dfs1`.'
    ],
    subConcepts: [
      {
        title: 'Invertible Rerooting (Sum of Distances)',
        summary: '`ans[v] = ans[u] - sz[v] + (N - sz[v]) = ans[u] + N - 2 * sz[v]`.',
        details: [
          'DFS1 computes `sz[u]` and `down[u]` (sum of distances from u to its subtree). Set `ans[1] = down[1]`.',
          'DFS2 propagates top-down: moving root from `u` to child `v` decreases distance to `sz[v]` nodes by 1 and increases distance to `N - sz[v]` nodes by 1!'
        ]
      },
      {
        title: 'Non-Invertible Rerooting (Prefix & Suffix over Children)',
        summary: 'Works for ANY associative monoid (max, min, product mod M — even with zeros!).',
        details: [
          'At node `u` with children `c_0, c_1, ..., c_{k-1}`, precompute `pref[i]` = combine(c_0..c_{i-1}) and `suff[i]` = combine(c_{i+1}..c_{k-1}).',
          'The contribution to child `c_i` from OUTSIDE `c_i`\'s subtree is `combine(up[u], pref[i], suff[i])` — zero division or subtraction needed!'
        ]
      }
    ],
    complexities: [
      { operation: 'DFS1 (Bottom-Up Subtree DP)', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'DFS2 (Top-Down Rerooting DP)', average: 'O(N)', worst: 'O(N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Rerooting DP — Sum of Distances from Every Node in O(N)',
    pseudocode: `function dfs1(u, p):
    sz[u] = 1, down[u] = 0
    for v in adj[u]:
        if v == p: continue
        dfs1(v, u)
        sz[u] += sz[v]
        down[u] += down[v] + sz[v]

function dfs2(u, p):
    for v in adj[u]:
        if v == p: continue
        ans[v] = ans[u] + (N - 2 * sz[v])
        dfs2(v, u)`,
    example: {
      title: 'Sum of Distances for Every Node on Path 1 - 2 - 3',
      problemStatement: 'Tree edges: 1-2, 2-3 (N = 3). Find sum of distances from every node.',
      input: 'N = 3, edges = [(1,2), (2,3)]',
      output: 'ans = [_, 3, 2, 3]',
      steps: [
        'DFS1 rooted at 1: sz[3]=1, down[3]=0; sz[2]=2, down[2]=0+1=1; sz[1]=3, down[1]=1+2=3.',
        'Set ans[1] = down[1] = 3.',
        'DFS2: shift 1 -> 2: ans[2] = ans[1] + (3 - 2*2) = 3 - 1 = 2.',
        'Shift 2 -> 3: ans[3] = ans[2] + (3 - 2*1) = 2 + 1 = 3.'
      ],
      explanation: 'Moving from root 1 to node 2 gets closer to {2,3} (-2) and farther from {1} (+1), net change -1.'
    },
    code: {
      title: 'Rerooting DP: Sum of Distances to All Nodes (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<long long> sumOfDistancesInTree(int n, const vector<vector<int>>& adj) {
    vector<long long> sz(n + 1, 0), ans(n + 1, 0);

    function<void(int, int)> dfs1 = [&](int u, int p) {
        sz[u] = 1;
        for (int v : adj[u]) if (v != p) {
            dfs1(v, u);
            sz[u] += sz[v];
            ans[u] += ans[v] + sz[v];
        }
    };

    function<void(int, int)> dfs2 = [&](int u, int p) {
        for (int v : adj[u]) if (v != p) {
            ans[v] = ans[u] + (n - 2 * sz[v]);
            dfs2(v, u);
        }
    };

    dfs1(1, 0);
    dfs2(1, 0);
    return ans;
}`,
      python: `import sys
sys.setrecursionlimit(300000)

def sum_of_distances_in_tree(n: int, adj: list[list[int]]) -> list[int]:
    sz = [0] * (n + 1)
    ans = [0] * (n + 1)

    def dfs1(u: int, p: int) -> None:
        sz[u] = 1
        for v in adj[u]:
            if v != p:
                dfs1(v, u)
                sz[u] += sz[v]
                ans[u] += ans[v] + sz[v]

    def dfs2(u: int, p: int) -> None:
        for v in adj[u]:
            if v != p:
                ans[v] = ans[u] + (n - 2 * sz[v])
                dfs2(v, u)

    dfs1(1, 0)
    dfs2(1, 0)
    return ans`
    },
    references: [
      { topicId: 'trees-binary-trees', label: 'Trees & Binary Trees (DS)', reason: 'Rerooting builds directly on rooted tree DFS and Euler Tour.' },
      { topicId: 'dynamic-programming', label: 'Dynamic Programming (Algo)', reason: 'Rerooting is In-Out Dynamic Programming on trees.' }
    ],
    problems: [
      {
        id: 'cf-1187e',
        title: 'Tree Painting',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1187/E',
        rating: '2100',
        subtopic: 'Classic Invertible Rerooting DP',
        hint: 'Starting at root u gives total score `sum_v sz[v]`; rerooting along u->v changes score by `N - 2 * sz[v]`!'
      },
      {
        id: 'cf-1324f',
        title: 'Maximum White Subtree',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1324/F',
        rating: '1800',
        subtopic: 'Rerooting DP with max(0, child)',
        hint: 'First DFS computes `dp[u] = color[u] + sum max(0, dp[v])`; second DFS reroutes `dp[u] - max(0, dp[v])` down to v.'
      },
      {
        id: 'atc-dp-v',
        title: 'Subtree (AtCoder EDPC V)',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/dp/tasks/dp_v',
        rating: 'EDPC-V',
        subtopic: 'Non-Invertible Rerooting (Prefix/Suffix Products mod M)',
        hint: 'Modulo M is NOT guaranteed prime! Use prefix and suffix products over children instead of modular inverse.'
      }
    ]
  },
  {
    id: 'pattern-bfs-shortest-state',
    section: 'patterns',
    category: 'Tree & Graph Patterns',
    title: 'BFS State-Space, Multi-Source & 0-1 BFS',
    tagline: 'Multi-Source simultaneous propagation, Grid BFS, Implicit State-Space BFS, and Deque 0-1 BFS.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'BFS is not just for explicit adjacency lists — its biggest interview & CP superpower is **Implicit State-Space Search** where vertices are configurations like `(row, col, keyBitmask)` or `(jugA, jugB)` and edges are valid 1-step transitions!',
      '**Multi-Source BFS** solves "distance from EVERY cell to the NEAREST source" (Rotting Oranges, Monsters Escape, Nearest Zero in 01-Matrix) in ONE O(V + E) pass by pushing ALL sources into the queue at `dist = 0` simultaneously!',
      '**Bidirectional BFS** searches from both Start and Goal simultaneously, meeting in the middle and shrinking branching factor `b^d` down to `2 * b^(d/2)` (crucial for Word Ladder and 8-puzzle).'
    ],
    whenToUse: [
      'Minimum number of unweighted moves/transformations to reach a target configuration -> State-Space BFS.',
      'Minimum distance to the nearest of K sources (fire spread, nearest hospital/exit) -> Multi-Source BFS.',
      'Minimum cost where moves cost either 0 or 1 (e.g., free walk vs paid wall-break) -> 0-1 BFS with Deque.'
    ],
    commonPitfalls: [
      'Running N separate BFS calls from each source instead of ONE Multi-Source BFS (turns O(NM) into O(K * NM) TLE!).',
      'Forgetting to include ALL state dimensions in `visited` (e.g., visiting `(r, c)` with keymask `01` is a DIFFERENT state from `(r, c)` with keymask `11`!).'
    ],
    subConcepts: [
      {
        title: 'Multi-Source BFS (Simultaneous Wavefront)',
        summary: 'Conceptually equivalent to adding a virtual super-source connected to all sources with 0-weight edges.',
        details: [
          'Initialize `dist[s] = 0` and `q.push(s)` for EVERY source `s` before starting the `while (!q.empty())` loop.',
          'First time any cell `u` is reached is guaranteed to be its shortest distance to the nearest source!'
        ]
      },
      {
        title: 'Grid + Bitmask State-Space BFS',
        summary: 'Encoding small extra state (keys collected, wall-breaks left) inside `dist[r][c][mask]`.',
        details: [
          'Total states = `R * C * 2^K`. With `R, C <= 50` and `K <= 6`, total states = `160,000` -> instant BFS!'
        ]
      }
    ],
    complexities: [
      { operation: 'Multi-Source Grid BFS', average: 'O(R * C)', worst: 'O(R * C)', space: 'O(R * C)' },
      { operation: 'State-Space BFS (States S, Trans T)', average: 'O(S * T)', worst: 'O(S * T)', space: 'O(S)' }
    ],
    pseudocodeTitle: 'Multi-Source Grid BFS (Nearest Source Distance)',
    pseudocode: `dist[0..R-1][0..C-1] = INF
queue q = []
for each source cell (sr, sc):
    dist[sr][sc] = 0
    q.push((sr, sc))

while q not empty:
    (r, c) = q.pop_front()
    for (dr, dc) in [(-1,0), (1,0), (0,-1), (0,1)]:
        nr = r + dr, nc = c + dc
        if inBounds(nr, nc) and grid[nr][nc] != '#' and dist[nr][nc] == INF:
            dist[nr][nc] = dist[r][c] + 1
            q.push((nr, nc))`,
    example: {
      title: 'Multi-Source Distance to Nearest 0 in 3x3 Grid',
      problemStatement: 'Find distance of each cell to nearest 0 in `[[0,1,1],[1,1,1],[1,1,0]]`.',
      input: 'Sources at (0,0) and (2,2)',
      output: '[[0,1,2],[1,2,1],[2,1,0]]',
      steps: [
        'Layer 0: push (0,0) and (2,2) with dist = 0.',
        'Layer 1: neighbors (0,1),(1,0),(1,2),(2,1) get dist = 1.',
        'Layer 2: remaining cells (0,2),(1,1),(2,0) get dist = 2.'
      ],
      explanation: 'Both wavefronts expand in lockstep, touching every cell at most once in O(R * C).'
    },
    code: {
      title: 'Multi-Source Grid BFS Template (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> multiSourceGridBFS(const vector<string>& grid, char srcChar) {
    int R = grid.size(), C = grid[0].size();
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int, int>> q;
    for (int r = 0; r < R; ++r)
        for (int c = 0; c < C; ++c)
            if (grid[r][c] == srcChar) { dist[r][c] = 0; q.push({r, c}); }

    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int d = 0; d < 4; ++d) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] != '#' && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }
    return dist;
}`,
      python: `from collections import deque

def multi_source_grid_bfs(grid: list[str], src_char: str) -> list[list[int]]:
    R, C = len(grid), len(grid[0])
    dist = [[-1] * C for _ in range(R)]
    q: deque[tuple[int, int]] = deque()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == src_char:
                dist[r][c] = 0
                q.append((r, c))

    while q:
        r, c = q.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != '#' and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return dist`
    },
    references: [
      { topicId: 'graph-representations-traversals', label: 'Graph Traversals (DS/Algo)', reason: 'Explains BFS, 0-1 BFS, and graph representations in full detail.' },
      { topicId: 'stacks-queues', label: 'Stacks, Queues & Deques (DS)', reason: 'Queues & Deques back Multi-Source and 0-1 BFS.' }
    ],
    problems: [
      {
        id: 'cf-1272e',
        title: 'Nearest Opposite Parity',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1272/E',
        rating: '1900',
        subtopic: 'Reversed Graph + Multi-Source BFS',
        hint: 'Reverse all jump edges; run ONE Multi-Source BFS from all even indices (to answer odd indices) and ONE from all odd indices!'
      },
      {
        id: 'cf-1063b',
        title: 'Labyrinth',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1063/B',
        rating: '1800',
        subtopic: '0-1 BFS (Minimize Left Moves)',
        hint: 'Up/Down/Right cost 0, Left costs 1 — since right_moves = left_moves + (c - start_c), minimizing left moves minimizes BOTH!'
      },
      {
        id: 'atc-abc302-f',
        title: 'Merge Set',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc302/tasks/abc302_f',
        rating: 'ABC-F',
        subtopic: 'Bipartite Virtual-Node BFS',
        hint: 'Connect each set node S_i to its element nodes v (avoiding O(N^2) set-to-set edges) and run BFS from element 1 to element M!'
      }
    ]
  },
  {
    id: 'pattern-dsu-offline',
    section: 'patterns',
    category: 'Tree & Graph Patterns',
    title: 'Offline DSU, Reverse Time & Small-to-Large',
    tagline: 'Reversing time to turn deletions into DSU insertions, offline threshold sorting, and Small-to-Large (DSU on Tree) O(N log N) merging.',
    difficulty: 'Advanced',
    interviewFrequency: 'CP-Focused',
    overview: [
      'DSU supports **merging** sets in O(α(N)), NOT splitting/deleting! Whenever a problem deletes edges/vertices or asks queries over increasing edge-weight thresholds, **go Offline**:',
      '1. **Reverse Time**: Read all queries first, build the graph with ONLY the edges that are NEVER deleted, then iterate queries **backwards from Q down to 1** so every deletion becomes a DSU `unite()`!',
      '2. **Offline Threshold Sorting**: Sort edges by weight AND sort queries by threshold `W`; advance an edge pointer uniting all edges with `w <= W` before answering each query!',
      '3. **Small-to-Large Merging (Sack / DSU on Tree)**: When merging two sets/maps/vectors across a tree or DSU, ALWAYS iterate over the **SMALLER** set and insert into the **LARGER** set (swapping pointers in O(1) if `a.size() < b.size()`). Every element doubles its container size whenever it moves, so each element moves at most `log2(N)` times -> **O(N log N)** total!'
    ],
    whenToUse: [
      'Graph queries with edge/node DELETIONS and connectivity / component-size queries -> Reverse Time + DSU!',
      'Queries asking "how many pairs are reachable using only edges with weight <= X" -> Sort edges & queries by X + DSU!',
      'Tree queries asking for distinct colors / mode / frequency in every subtree -> Small-to-Large map/set merging in O(N log^2 N) or O(N log N)!'
    ],
    commonPitfalls: [
      'Copying `set/map` instead of `std::swap(a, b)` in C++ Small-to-Large! `swap()` exchanges internal pointers in O(1); copying destroys the O(N log N) bound back to O(N^2)!',
      'In Reverse Time, forgetting that an element deleted MULTIPLE times should only be re-added at its FIRST (earliest) deletion when walking backwards.'
    ],
    subConcepts: [
      {
        title: 'Why Small-to-Large is O(N log N)',
        summary: 'Each time an element is moved, its new set has size >= 2 * its old set.',
        details: [
          'An element starting in a set of size 1 can double at most `log2(N)` times before reaching size N.',
          'Therefore total element insertions across ALL merges is `<= N log2(N)`!'
        ],
        keyTakeaway: 'Adding `if (a.size() < b.size()) swap(a, b);` turns an O(N^2) tree-merging TLE into an instant O(N log N) AC!'
      }
    ],
    complexities: [
      { operation: 'Reverse Time DSU (Q ops)', average: 'O((N + Q) α(N))', worst: 'O((N + Q) α(N))', space: 'O(N + Q)' },
      { operation: 'Small-to-Large Merging (std::set/map)', average: 'O(N log^2 N)', worst: 'O(N log^2 N)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Small-to-Large Distinct Colors per Subtree in O(N log^2 N)',
    pseudocode: `function dfs(u, p):
    mySet = { color[u] }
    for v in adj[u]:
        if v == p: continue
        childSet = dfs(v, u)
        if mySet.size < childSet.size:
            swap(mySet, childSet)      // O(1) pointer swap!
        for x in childSet:
            mySet.insert(x)
    ans[u] = mySet.size
    return mySet`,
    example: {
      title: 'Reverse-Time Array Destruction (Max Remaining Segment Sum)',
      problemStatement: 'Array [1, 3, 2, 5]. Destroy indices in order [2, 0, 3, 1]. Output max contiguous remaining sum after each destruction.',
      input: 'A = [1, 3, 2, 5], order = [2, 0, 3, 1]',
      output: '[5, 5, 3, 0]',
      steps: [
        'Process in REVERSE: [1, 3, 0, 2]. Start with all inactive, maxSum = 0.',
        'Before activating 1 (after last destroy): ans = 0. Activate 1 (val=3) -> maxSum = 3.',
        'Before activating 3: ans = 3. Activate 3 (val=5) -> maxSum = 5.',
        'Before activating 0: ans = 5. Activate 0 (val=1), unite with active 1 -> segSum=4, maxSum = 5.',
        'Before activating 2: ans = 5. Reverse answers -> [5, 5, 3, 0].'
      ],
      explanation: 'Destroying elements splits segments (hard); adding them in reverse merges adjacent active segments with DSU in O(α(N))!'
    },
    code: {
      title: 'Small-to-Large Distinct Colors in Every Subtree (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> distinctColorsPerSubtree(int n, const vector<int>& color, const vector<vector<int>>& adj) {
    vector<int> ans(n + 1);
    vector<unordered_set<int>> sets(n + 1);

    function<void(int, int)> dfs = [&](int u, int p) {
        sets[u].insert(color[u]);
        for (int v : adj[u]) if (v != p) {
            dfs(v, u);
            if (sets[u].size() < sets[v].size()) swap(sets[u], sets[v]); // O(1) swap!
            for (int c : sets[v]) sets[u].insert(c);
            sets[v].clear();
        }
        ans[u] = sets[u].size();
    };
    dfs(1, 0);
    return ans;
}`,
      python: `import sys
sys.setrecursionlimit(300000)

def distinct_colors_per_subtree(n: int, color: list[int], adj: list[list[int]]) -> list[int]:
    ans = [0] * (n + 1)

    def dfs(u: int, p: int) -> set[int]:
        cur = {color[u]}
        for v in adj[u]:
            if v != p:
                child = dfs(v, u)
                if len(cur) < len(child):
                    cur, child = child, cur  # O(1) reference swap!
                cur.update(child)
        ans[u] = len(cur)
        return cur

    dfs(1, 0)
    return ans`
    },
    references: [
      { topicId: 'dsu', label: 'Disjoint Set Union (DS)', reason: 'Reverse-Time and Threshold-Sorting offline tricks directly use DSU.' },
      { topicId: 'trees-binary-trees', label: 'Trees & Binary Trees (DS)', reason: 'Small-to-Large operates on rooted tree DFS.' }
    ],
    problems: [
      {
        id: 'cf-722c',
        title: 'Destroying Array',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/722/C',
        rating: '1600',
        subtopic: 'Reverse-Time DSU',
        hint: 'Add elements in reverse destruction order, uniting adjacent active indices and tracking max segment sum.'
      },
      {
        id: 'cf-600e',
        title: 'Lomsat gelral',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/600/E',
        rating: '2300',
        subtopic: 'Small-to-Large Merging on Tree',
        hint: 'Merge frequency maps from smaller child into larger child while maintaining `(maxFreq, sumOfDominantColors)`!'
      },
      {
        id: 'atc-abc120-d',
        title: 'Decayed Bridges',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc120/tasks/abc120_d',
        rating: 'ABC-D',
        subtopic: 'Reverse-Time Edge Addition DSU',
        hint: 'Start with N(N-1)/2 disconnected pairs; add bridges in reverse, subtracting `sz[rx] * sz[ry]` on each new merge!'
      }
    ]
  },
  {
    id: 'pattern-shortest-path-layered',
    section: 'patterns',
    category: 'Tree & Graph Patterns',
    title: 'Layered Graphs & State-Space Dijkstra',
    tagline: 'Modeling extra constraints (K discount coupons, K edge skips, parity, fuel tank) as K+1 graph layers in Dijkstra.',
    difficulty: 'Advanced',
    interviewFrequency: 'High',
    overview: [
      'A classic CP & interview twist on Shortest Paths adds a small extra constraint: "You may halve the weight of up to K edges", "You can skip 1 edge", "Path length must have even number of edges", or "You have a fuel tank of capacity C".',
      'Instead of inventing a brand-new algorithm, **expand the vertex set into a Layered Graph**: each state becomes `(vertex u, state k)` with distance `dist[u][k]`! Every normal edge `(u -> v, w)` stays in the same layer `(u, k) -> (v, k)` with weight `w`, while a special action (using a coupon) jumps to the next layer `(u, k) -> (v, k + 1)` with weight `w / 2` (or `0`)!',
      'Then run completely standard **Dijkstra** on the expanded graph of `V * (K + 1)` states in `O((V + E) * K * log(V * K))`!'
    ],
    whenToUse: [
      'Weighted shortest path with at most K special moves (coupons, teleports, free flights, wall breaks) where K is small (K <= 20).',
      'Shortest path with parity constraint (`dist[u][0]` = even hops, `dist[u][1]` = odd hops) or mode switching (walking vs driving with switching cost).',
      'Second Shortest Path (track top 2 distances `dist[u][0]` and `dist[u][1]` per vertex!).'
    ],
    commonPitfalls: [
      'Not explicitly building the edges — you do NOT need to allocate a `V * K` adjacency list! Simply store `dist[u][k]` and push `(d, u, k)` tuples into Dijkstra\'s priority queue on the fly!',
      'Taking `dist[target][K]` instead of `min_{0 <= k <= K} dist[target][k]` when you are allowed to use *at most* K coupons (using fewer coupons might be better if the graph is short!).'
    ],
    subConcepts: [
      {
        title: 'Virtual Super-Nodes for Star / Hub Transitions',
        summary: 'Preventing O(V^2) clique edges when groups of vertices can teleport to each other.',
        details: [
          'If all vertices of color `c` can jump to each other at cost `W`, do NOT add O(V^2) edges! Add ONE virtual hub node `hub_c`, connect `u -> hub_c` (cost `W`) and `hub_c -> u` (cost `0`) -> only O(V) edges!'
        ]
      }
    ],
    complexities: [
      { operation: 'Layered Dijkstra (K layers)', average: 'O(K(V + E) log(KV))', worst: 'O(K(V + E) log(KV))', space: 'O(KV)' }
    ],
    pseudocodeTitle: 'State-Space Dijkstra with K Half-Price Coupons',
    pseudocode: `dist[1..N][0..K] = INF
dist[src][0] = 0
minHeap pq = [(0, src, 0)]
while pq not empty:
    (d, u, used) = pq.pop()
    if d > dist[u][used]: continue
    for (v, w) in adj[u]:
        // Option 1: Normal edge (stay in layer 'used')
        if d + w < dist[v][used]:
            dist[v][used] = d + w
            pq.push((d + w, v, used))
        // Option 2: Use 1 coupon (jump to layer 'used + 1')
        if used < K and d + w / 2 < dist[v][used + 1]:
            dist[v][used + 1] = d + w / 2
            pq.push((d + w / 2, v, used + 1))`,
    example: {
      title: '1 Coupon Shortest Path: 1 --(10)--> 2 --(2)--> 3 vs 1 --(4)--> 3',
      problemStatement: 'With K = 1 coupon that halves an edge weight, find shortest path from 1 to 3.',
      input: '1->2 (10), 2->3 (2), 1->3 (4), K = 1',
      output: '2 (halve edge 1->3 from 4 to 2)',
      steps: [
        'dist[1][0] = 0. Pop (0, 1, 0):',
        'Relax (2,0)=10, (2,1)=5, (3,0)=4, (3,1)=2.',
        'Pop (2, 3, 1): reached target 3 with cost 2! Minimum across layers = min(4, 2) = 2.'
      ],
      explanation: 'Evaluating both coupon and non-coupon transitions simultaneously inside Dijkstra guarantees the global optimum.'
    },
    code: {
      title: 'Layered Dijkstra (Up to K Free/Halved Edges) in C++ & Python',
      cpp: `#include <bits/stdc++.h>
using namespace std;

long long shortestPathWithKCoupons(
    int n, int k, int src, int dst,
    const vector<vector<pair<int, long long>>>& adj) {
    const long long INF = 4e18;
    vector<vector<long long>> dist(n + 1, vector<long long>(k + 1, INF));
    using State = tuple<long long, int, int>; // {dist, u, used}
    priority_queue<State, vector<State>, greater<State>> pq;

    dist[src][0] = 0;
    pq.push({0, src, 0});
    while (!pq.empty()) {
        auto [d, u, used] = pq.top(); pq.pop();
        if (d > dist[u][used]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v][used]) {
                dist[v][used] = d + w;
                pq.push({d + w, v, used});
            }
            if (used < k && d + w / 2 < dist[v][used + 1]) {
                dist[v][used + 1] = d + w / 2;
                pq.push({d + w / 2, v, used + 1});
            }
        }
    }
    return *min_element(dist[dst].begin(), dist[dst].end());
}`,
      python: `import heapq

def shortest_path_with_k_coupons(
    n: int, k: int, src: int, dst: int, adj: list[list[tuple[int, int]]]
) -> int:
    INF = 10**18
    dist = [[INF] * (k + 1) for _ in range(n + 1)]
    dist[src][0] = 0
    pq = [(0, src, 0)]

    while pq:
        d, u, used = heapq.heappop(pq)
        if d > dist[u][used]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v][used]:
                dist[v][used] = d + w
                heapq.heappush(pq, (d + w, v, used))
            if used < k and d + (w // 2) < dist[v][used + 1]:
                dist[v][used + 1] = d + (w // 2)
                heapq.heappush(pq, (d + (w // 2), v, used + 1))
    return min(dist[dst])`
    },
    references: [
      { topicId: 'shortest-paths', label: 'Shortest Path Algorithms (Algo)', reason: 'Layered graphs run standard Dijkstra on an expanded state space.' },
      { topicId: 'heaps-priority-queues', label: 'Heaps & Priority Queues (DS)', reason: 'Priority queue orders `(dist, node, layer)` tuples.' }
    ],
    problems: [
      {
        id: 'cf-1473e',
        title: 'Minimum Path',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1473/E',
        rating: '2400',
        subtopic: '4-Layer State-Space Dijkstra',
        hint: 'Model subtracting max edge and adding min edge as 2 boolean flags `(usedSub, usedAdd)` -> 4 layers in Dijkstra!'
      },
      {
        id: 'cf-1725m',
        title: 'Moving Both Hands',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1725/M',
        rating: '1800',
        subtopic: '2-Layer Forward/Reverse Graph Dijkstra',
        hint: 'Layer 0 uses original edges; switch once at cost 0 to Layer 1 which uses REVERSED edges -> single Dijkstra from node 1!'
      },
      {
        id: 'atc-abc164-e',
        title: 'Two Currencies',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc164/tasks/abc164_e',
        rating: 'ABC-E',
        subtopic: 'State-Space Dijkstra `(city, silver_coins)`',
        hint: 'Cap silver coins at `max_A * N <= 2500`; run Dijkstra over `(city, coins)` states!'
      }
    ]
  }
];
