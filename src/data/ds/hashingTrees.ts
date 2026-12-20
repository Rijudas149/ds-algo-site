import { Topic } from '../../types/content';

export const hashingTreesTopics: Topic[] = [
  {
    id: 'hashing-hash-tables',
    section: 'ds-algo',
    category: 'Hashing & Trees',
    title: 'Hashing & Hash Tables',
    tagline: 'Hash functions, collision resolution, load factor, anti-hash hacking in CP, and SplitMix64 custom hashes.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'A Hash Table maps arbitrary keys to array indices (buckets) via a deterministic hash function h(key) mod M, delivering O(1) expected time for insert, lookup, and delete.',
      'Because the key universe is vastly larger than table size M, collisions (h(k1) == h(k2) for k1 != k2) are inevitable by the Pigeonhole Principle. How collisions are handled (Separate Chaining vs Open Addressing) determines cache performance and worst-case behavior.',
      'CRITICAL CP KNOWLEDGE: In Codeforces, C++ std::unordered_map uses an identity hash for integers modulo a fixed prime — opponents routinely hack it with multiples of that prime, degrading O(N) to O(N^2) TLE! Always inject a time-seeded SplitMix64 custom hash (or use std::map / gp_hash_table) in CP.'
    ],
    whenToUse: [
      'O(1) frequency counting, deduplication, Two-Sum lookups, caching/memoization.',
      'Mapping non-contiguous or large values (like 10^18 or strings) to dense IDs.',
      'Use std::map / sorted array + binary search instead when you need ordered range queries or guaranteed O(log N) worst-case.'
    ],
    commonPitfalls: [
      'Using raw std::unordered_map<int, int> on Codeforces without a custom SplitMix64 hash -> hacked to O(N^2) TLE!',
      'Using Python dict with integer keys on Codeforces can ALSO be hacked (CPython uses identity hash for ints)! XOR keys with a random 64-bit salt (k ^ RANDOM) to defeat hacks.',
      'Using mutable objects (lists/sets) as dictionary keys in Python raises TypeError; convert to tuples or frozensets.'
    ],
    subConcepts: [
      {
        title: 'Collision Resolution: Separate Chaining vs Open Addressing',
        summary: 'Two fundamentally different ways to store colliding keys.',
        details: [
          'Separate Chaining: Each bucket holds a linked list (or small dynamic array) of (key, value) pairs. Works even when load factor α = N/M > 1, but incurs pointer-chasing cache misses.',
          'Open Addressing (Linear Probing, Quadratic Probing, Robin Hood Hashing): All entries live directly in the flat array; on collision, probe next slots. Requires α < 0.7 and tombstones for deletion, but is blazingly fast due to CPU cache locality (used by Python dict & Google Abseil flat_hash_map).'
        ]
      },
      {
        title: 'Load Factor & Rehashing',
        summary: 'Maintaining O(1) expected performance as elements grow.',
        details: [
          'Load factor α = (number of stored entries) / (bucket count).',
          'When α exceeds a threshold (e.g., 0.75 or 1.0), allocate a ~2x larger bucket table and re-insert all existing keys -> O(N) once, O(1) amortized.'
        ]
      },
      {
        title: 'Anti-Hash Tests & SplitMix64 Custom Hash',
        summary: 'Making hash tables mathematically unhackable in competitive programming.',
        details: [
          'Mix keys with a runtime random salt (steady_clock::now().time_since_epoch().count()) through SplitMix64 bit-mixing.',
          'For Python dicts, generate RANDOM = random.getrandbits(64) once at startup and store keys as key ^ RANDOM.'
        ],
        keyTakeaway: 'Never trust default integer hashing in competitive programming; always salt or use SplitMix64.'
      }
    ],
    complexities: [
      { operation: 'Search / Insert / Delete (Avg)', average: 'O(1)', worst: 'O(N) collision', space: 'O(N)' },
      { operation: 'Rehashing (Resizing)', average: 'O(1) amort.', worst: 'O(N) single', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Subarray Sum Equals K using Prefix Sum + Hash Map in O(N)',
    pseudocode: `function countSubarraysWithSumK(A, K):
    freq = empty HashMap
    freq[0] = 1
    pref = 0, ans = 0
    for x in A:
        pref += x
        if (pref - K) in freq:
            ans += freq[pref - K]
        freq[pref] += 1
    return ans`,
    example: {
      title: 'Counting Subarrays with Sum = 5 in [2, 3, -2, 2, 5]',
      problemStatement: 'Count all contiguous subarrays whose sum equals K = 5.',
      input: 'A = [2, 3, -2, 2, 5], K = 5',
      output: '4',
      steps: [
        'Init freq = {0: 1}, pref = 0, ans = 0.',
        'x = 2: pref = 2. Need 2-5 = -3 (0). freq = {0:1, 2:1}.',
        'x = 3: pref = 5. Need 5-5 = 0 (1 -> ans=1: [2,3]). freq[5]=1.',
        'x = -2: pref = 3. Need 3-5 = -2 (0). freq[3]=1.',
        'x = 2: pref = 5. Need 5-5 = 0 (1 -> ans=2: [2,3,-2,2]). freq[5]=2.',
        'x = 5: pref = 10. Need 10-5 = 5 (2 matches at indices 1 and 3 -> subarrays [-2,2,5] and [5] -> ans = 4!).'
      ],
      explanation: 'At every index r, we ask how many earlier prefixes l had pref[l] == pref[r] - K. Hash map answers this in O(1), reducing O(N^2) to O(N).'
    },
    code: {
      title: 'Unhackable SplitMix64 Hash Map (C++) & Salted Dict (Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct CustomHash {
    static uint64_t splitmix64(uint64_t x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(uint64_t x) const {
        static const uint64_t FIXED_RANDOM =
            chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(x + FIXED_RANDOM);
    }
};

long long countSubarraysWithSum(const vector<long long>& a, long long k) {
    unordered_map<long long, long long, CustomHash> freq;
    freq.reserve(a.size() * 2);
    freq[0] = 1;
    long long pref = 0, ans = 0;
    for (long long x : a) {
        pref += x;
        auto it = freq.find(pref - k);
        if (it != freq.end()) ans += it->second;
        freq[pref]++;
    }
    return ans;
}`,
      python: `import random
from collections import defaultdict

SALT = random.getrandbits(64)

def count_subarrays_with_sum(arr: list[int], k: int) -> int:
    """Anti-hack salted dictionary for O(N) subarray sum equals K."""
    freq: dict[int, int] = defaultdict(int)
    freq[0 ^ SALT] = 1
    pref = 0
    ans = 0
    for x in arr:
        pref += x
        ans += freq[(pref - k) ^ SALT]
        freq[pref ^ SALT] += 1
    return ans`
    },
    references: [
      { topicId: 'string-algorithms', label: 'String Algorithms (Rolling Hash)', reason: 'Extends hashing to substrings for O(1) substring equality checks.' },
      { topicId: 'pattern-prefix-diff', label: 'Prefix Sums & Difference Arrays', reason: 'Prefix Sum + Hash Map solves subarray sum/XOR counting in O(N).' }
    ],
    problems: [
      {
        id: 'cf-4c',
        title: 'Registration system',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/4/C',
        rating: '1300',
        subtopic: 'String Hash Map',
        hint: 'Track the count of each username seen so far and append the count on duplicates.'
      },
      {
        id: 'atc-abc233-d',
        title: 'Count Interval',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc233/tasks/abc233_d',
        rating: 'ABC-D',
        subtopic: 'Prefix Sum + Hash Map',
        hint: 'Direct application of counting pairs (l, r) with pref[r] - pref[l] == K.'
      },
      {
        id: 'cc-subarrayxor',
        title: 'Count Subarrays with Given XOR (Practice)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/XORCMPNT',
        rating: '1500',
        subtopic: 'Hashing & XOR',
        hint: 'Use hash maps / sets to track distinct components or prefix XOR frequencies.'
      }
    ]
  },
  {
    id: 'trees-binary-trees',
    section: 'ds-algo',
    category: 'Hashing & Trees',
    title: 'Trees & Binary Trees',
    tagline: 'Tree properties, DFS/BFS traversals, Morris O(1) space, Tree Diameter, Euler Tour, and LCA via Binary Lifting.',
    difficulty: 'Intermediate',
    interviewFrequency: 'Very High',
    overview: [
      'A Tree is a connected, acyclic undirected graph with N vertices and exactly N - 1 edges. Between any two vertices u and v, there is a UNIQUE simple path.',
      'Binary Trees restrict each node to at most two children (left, right) and are the foundation of heaps, BSTs, expression trees, and segment trees. General rooted trees (N-ary trees) dominate competitive programming.',
      'Three CP superpowers turn hard tree problems into routine ones: (1) Tree Diameter via two BFS/DFS runs, (2) Euler Tour Flattening (tin[u], tout[u]) which converts EVERY subtree into a contiguous array range [tin[u], tout[u]], and (3) Binary Lifting for O(log N) Lowest Common Ancestor (LCA) and k-th ancestor queries.'
    ],
    whenToUse: [
      'Hierarchical data, recursive divide-and-conquer on subtrees, path queries between pairs of nodes.',
      'When you need subtree updates/queries -> flatten with Euler Tour + Fenwick/Segment Tree.',
      'When you need distance(u, v) = depth[u] + depth[v] - 2 * depth[LCA(u, v)] -> use Binary Lifting.'
    ],
    commonPitfalls: [
      'Forgetting to pass parent `p` in undirected tree DFS (causing infinite recursion back to parent).',
      'Stack overflow on skewed trees of depth 2*10^5 in Python: ALWAYS call sys.setrecursionlimit(300000) or use iterative DFS!',
      'Off-by-one in Euler Tour: decide clearly whether tout[u] is inclusive (timer) or exclusive (timer) and be consistent.'
    ],
    subConcepts: [
      {
        title: 'Tree Traversals (Preorder, Inorder, Postorder, Level-Order, Morris)',
        summary: 'Systematic ways to visit all nodes of a binary or general tree.',
        details: [
          'Preorder (Root-L-R): serialization, cloning, Euler Tour entry.',
          'Inorder (L-Root-R): produces sorted sequence on a BST.',
          'Postorder (L-R-Root): bottom-up subtree aggregation (size, height, Tree DP).',
          'Morris Traversal: achieves O(N) time and O(1) extra space (no stack/recursion!) by temporarily threading rightmost node of left subtree back to current node.'
        ]
      },
      {
        title: 'Tree Diameter (2-BFS / Tree DP)',
        summary: 'Longest simple path between any two nodes in a tree in O(N).',
        details: [
          '2-BFS Method (non-negative weights): Pick any node A, find farthest node B from A, then find farthest node C from B. Path B-C is guaranteed to be a diameter!',
          'DP Method (works even with negative edge weights): At each node u, combine the two deepest downward paths from its children.'
        ]
      },
      {
        title: 'Euler Tour Flattening (tin / tout)',
        summary: 'Maps every subtree of u to a contiguous interval [tin[u], tout[u]].',
        details: [
          'Maintain global timer. On entering u: tin[u] = ++timer. Recurse on children. On exiting u: tout[u] = timer.',
          'Property 1: v is in u\'s subtree iff tin[u] <= tin[v] && tout[v] <= tout[u] (O(1) ancestor check!).',
          'Property 2: Subtree sum/update of u becomes a range sum/update on [tin[u], tout[u]]!'
        ],
        keyTakeaway: 'Euler Tour is the bridge between Tree problems and Range Query data structures (BIT/SegTree).'
      },
      {
        title: 'Lowest Common Ancestor (LCA) via Binary Lifting',
        summary: 'O(N log N) build, O(log N) LCA & k-th ancestor queries.',
        details: [
          'up[u][j] stores the 2^j-th ancestor of u. Recurrence: up[u][0] = parent[u]; up[u][j] = up[up[u][j-1]][j-1].',
          'To find LCA(u, v): lift the deeper node up by (depth[u] - depth[v]) using binary bits of diff. If u == v return u. Otherwise lift both from j = LOG-1 down to 0 whenever up[u][j] != up[v][j]; answer is up[u][0].'
        ]
      }
    ],
    complexities: [
      { operation: 'DFS / BFS Traversal', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Tree Diameter', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Euler Tour Flattening', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Binary Lifting Build', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N log N)' },
      { operation: 'LCA / k-th Ancestor Query', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Binary Lifting Build & LCA Query',
    pseudocode: `function dfs(u, p):
    up[u][0] = p
    for j = 1 to LOG - 1:
        up[u][j] = up[ up[u][j-1] ][j-1]
    for v in adj[u]:
        if v != p:
            depth[v] = depth[u] + 1
            dfs(v, u)

function lca(u, v):
    if depth[u] < depth[v]: swap(u, v)
    diff = depth[u] - depth[v]
    for j = 0 to LOG - 1:
        if (diff >> j) & 1: u = up[u][j]
    if u == v: return u
    for j = LOG - 1 down to 0:
        if up[u][j] != up[v][j]:
            u = up[u][j]
            v = up[v][j]
    return up[u][0]`,
    example: {
      title: 'Finding LCA(6, 7) in a Rooted Tree',
      problemStatement: 'Tree edges: 1-2, 1-3, 2-4, 2-5, 4-6, 5-7 (root = 1). Find LCA(6, 7) and distance(6, 7).',
      input: 'u = 6 (depth 3), v = 7 (depth 3)',
      output: 'LCA = 2, distance = 3 + 3 - 2*1 = 4',
      steps: [
        'depth[6] == depth[7] == 3, so diff = 0 (no initial lifting).',
        'j = 1 (jump 2): up[6][1] = 2, up[7][1] = 2 -> equal, do NOT jump.',
        'j = 0 (jump 1): up[6][0] = 4, up[7][0] = 5 -> different! Jump u = 4, v = 5.',
        'Return up[4][0] = 2. Distance = 3 + 3 - 2 * depth[2] = 6 - 2 = 4.'
      ],
      explanation: 'Jumping whenever ancestors differ stops u and v at the exact children of their LCA.'
    },
    code: {
      title: 'Euler Tour + Binary Lifting LCA Template (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct TreeLCA {
    int n, LOG, timer = 0;
    vector<vector<int>> adj, up;
    vector<int> depth, tin, tout;

    TreeLCA(int n) : n(n), LOG(__lg(n) + 1), adj(n + 1),
                     up(n + 1, vector<int>(LOG + 1, 0)),
                     depth(n + 1), tin(n + 1), tout(n + 1) {}

    void addEdge(int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    void dfs(int u, int p) {
        tin[u] = ++timer;
        up[u][0] = p;
        for (int j = 1; j <= LOG; ++j)
            up[u][j] = up[up[u][j - 1]][j - 1];
        for (int v : adj[u]) if (v != p) {
            depth[v] = depth[u] + 1;
            dfs(v, u);
        }
        tout[u] = timer;
    }

    bool isAncestor(int u, int v) const {
        return tin[u] <= tin[v] && tout[v] <= tout[u];
    }

    int lca(int u, int v) const {
        if (isAncestor(u, v)) return u;
        if (isAncestor(v, u)) return v;
        for (int j = LOG; j >= 0; --j)
            if (up[u][j] && !isAncestor(up[u][j], v))
                u = up[u][j];
        return up[u][0];
    }
};`,
      python: `import sys
sys.setrecursionlimit(300000)

class TreeLCA:
    def __init__(self, n: int):
        self.n = n
        self.LOG = n.bit_length()
        self.adj = [[] for _ in range(n + 1)]
        self.up = [[0] * (self.LOG + 1) for _ in range(n + 1)]
        self.depth = [0] * (n + 1)
        self.tin = [0] * (n + 1)
        self.tout = [0] * (n + 1)
        self.timer = 0

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        self.adj[v].append(u)

    def build(self, root: int = 1) -> None:
        def dfs(u: int, p: int) -> None:
            self.timer += 1
            self.tin[u] = self.timer
            self.up[u][0] = p
            for j in range(1, self.LOG + 1):
                self.up[u][j] = self.up[self.up[u][j - 1]][j - 1]
            for v in self.adj[u]:
                if v != p:
                    self.depth[v] = self.depth[u] + 1
                    dfs(v, u)
            self.tout[u] = self.timer
        dfs(root, 0)

    def is_ancestor(self, u: int, v: int) -> bool:
        return self.tin[u] <= self.tin[v] and self.tout[v] <= self.tout[u]

    def lca(self, u: int, v: int) -> int:
        if self.is_ancestor(u, v): return u
        if self.is_ancestor(v, u): return v
        for j in range(self.LOG, -1, -1):
            anc = self.up[u][j]
            if anc and not self.is_ancestor(anc, v):
                u = anc
        return self.up[u][0]`
    },
    references: [
      { topicId: 'pattern-tree-dfs-rerooting', label: 'Tree DFS & Rerooting DP Pattern', reason: 'Extends tree traversals to compute answers for every root in O(N).' },
      { topicId: 'fenwick-tree', label: 'Fenwick Tree (BIT)', reason: 'Combine with Euler Tour tin/tout for O(log N) subtree sum queries.' }
    ],
    problems: [
      {
        id: 'cf-580c',
        title: 'Kefa and Park',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/580/C',
        rating: '1500',
        subtopic: 'Rooted Tree DFS',
        hint: 'Pass consecutive cat count down DFS; prune branch if count exceeds m.'
      },
      {
        id: 'atc-abc202-e',
        title: 'Count Descendants',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc202/tasks/abc202_e',
        rating: 'ABC-E',
        subtopic: 'Euler Tour + Binary Search',
        hint: 'Group tin[v] values by depth[v]; count how many at target depth fall inside [tin[u], tout[u]].'
      },
      {
        id: 'cc-lca',
        title: 'Lowest Common Ancestor (TALCA)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/TALCA',
        rating: '1900',
        subtopic: 'LCA under Arbitrary Root',
        hint: 'LCA of (u, v) when tree is rooted at r is the deepest among LCA(u,v), LCA(u,r), LCA(v,r) in a fixed-root tree!'
      }
    ]
  },
  {
    id: 'bst-balanced-trees',
    section: 'ds-algo',
    category: 'Hashing & Trees',
    title: 'BST & Self-Balancing Trees',
    tagline: 'BST invariants, AVL rotations, Red-Black Trees, Treaps, and GNU PBDS Order Statistic Tree.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'A Binary Search Tree (BST) maintains the invariant: for every node u, all keys in u.left are strictly smaller than u.key, and all keys in u.right are strictly larger. This yields O(h) search, insert, delete, predecessor, and successor.',
      'However, inserting sorted data into a naive BST creates a degenerate linked list of height h = N (O(N) per op). Self-Balancing BSTs (AVL Trees, Red-Black Trees, Treaps, Splay Trees) enforce h = O(log N) via rotations or randomized priorities.',
      'In C++, std::set and std::map are Red-Black Trees; GNU PBDS (__gnu_pbds::tree) adds order-statistic operations: find_by_order(k) (k-th smallest) and order_of_key(x) (count of elements < x) in O(log N)!'
    ],
    whenToUse: [
      'Dynamic ordered sets where you need lower_bound, upper_bound, predecessor/successor, and ordered iteration.',
      'When you need k-th smallest element dynamically -> PBDS ordered_set or Treap or Fenwick/SegTree with coordinate compression.',
      'Implicit Treap when you need O(log N) array split, merge, and subarray reversal.'
    ],
    commonPitfalls: [
      'Calling std::distance(s.begin(), it) on std::set is O(N), NOT O(log N)! Use PBDS ordered_set for O(log N) rank queries.',
      'Using std::multiset::erase(val) erases ALL occurrences of val; to erase a single copy, write ms.erase(ms.find(val))!',
      'Validating a BST by checking only left.val < root.val < right.val is WRONG — you must pass (minBound, maxBound) down recursively.'
    ],
    subConcepts: [
      {
        title: 'BST Operations & Deletion Cases',
        summary: 'Handling 0, 1, and 2 children cleanly during BST deletion.',
        details: [
          '0 children (leaf): remove directly.',
          '1 child: replace node with its single child.',
          '2 children: find inorder successor (leftmost node in right subtree), copy its key, and recursively delete that successor.'
        ]
      },
      {
        title: 'AVL Trees vs Red-Black Trees',
        summary: 'Strict height balance vs relaxed color balance.',
        details: [
          'AVL Tree: |height(L) - height(R)| <= 1 at every node. Strictly shorter height (~1.44 log2 N) -> slightly faster lookups, more rotations (LL, RR, LR, RL) on insert/delete.',
          'Red-Black Tree: Longest root-to-leaf path <= 2 * shortest path (max height 2 log2 N). At most 2 rotations on insert and 3 on delete -> faster writes, used by C++ std::map/set and Java TreeMap.'
        ]
      },
      {
        title: 'Treap (Tree + Heap) & PBDS Order Statistic Tree',
        summary: 'Randomized balanced BST with trivial split/merge, plus GCC built-in PBDS.',
        details: [
          'Treap assigns each node a random priority. BST property on keys + Max-Heap property on priorities guarantees expected height O(log N) with just two operations: split(t, key) and merge(l, r).',
          'GNU PBDS tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> gives order_of_key(x) and *find_by_order(k) in 3 lines of C++.'
        ]
      }
    ],
    complexities: [
      { operation: 'Search / Insert / Delete (Balanced)', average: 'O(log N)', worst: 'O(log N)', space: 'O(N)' },
      { operation: 'lower_bound / Predecessor / Successor', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' },
      { operation: 'k-th smallest / order_of_key (PBDS/Treap)', average: 'O(log N)', worst: 'O(log N)', space: 'O(N)' },
      { operation: 'Inorder Traversal (Sorted output)', average: 'O(N)', worst: 'O(N)', space: 'O(H)' }
    ],
    pseudocodeTitle: 'BST Validation & Treap Split/Merge',
    pseudocode: `function isValidBST(node, low, high):
    if node == NULL: return true
    if node.val <= low or node.val >= high: return false
    return isValidBST(node.left, low, node.val) and
           isValidBST(node.right, node.val, high)

// Treap Split: L gets keys <= key, R gets keys > key
function split(t, key):
    if t == NULL: return (NULL, NULL)
    if t.key <= key:
        (t.right, R) = split(t.right, key)
        return (t, R)
    else:
        (L, t.left) = split(t.left, key)
        return (L, t)`,
    example: {
      title: 'Multiset Single-Erase & Predecessor Lookup',
      problemStatement: 'Maintain dynamic multiset {3, 5, 5, 8}, query largest element <= 6, then delete ONE copy of 5.',
      input: 'Set = {3, 5, 5, 8}',
      output: 'Predecessor = 5; after single erase -> {3, 5, 8}',
      steps: [
        'upper_bound(6) points to 8 (first element > 6).',
        'Decrement iterator -> points to 5 (largest element <= 6).',
        'Delete single copy: it = ms.find(5); if (it != ms.end()) ms.erase(it).',
        'Remaining multiset: {3, 5, 8}.'
      ],
      explanation: 'Using upper_bound and stepping back one iterator is the cleanest idiom for finding floor(x) in C++ std::set/multiset.'
    },
    code: {
      title: 'GNU PBDS Ordered Set (C++) & BST Validation + Treap (Python)',
      cpp: `#include <bits/stdc++.h>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace std;
using namespace __gnu_pbds;

template<typename T>
using ordered_set = tree<T, null_type, less<T>, rb_tree_tag,
                         tree_order_statistics_node_update>;

// Count inversions in O(N log N) using PBDS ordered_set
long long countInversions(const vector<int>& a) {
    ordered_set<pair<int, int>> os; // {val, idx} handles duplicates
    long long inv = 0;
    for (int i = 0; i < (int)a.size(); ++i) {
        // Number of elements inserted so far strictly greater than a[i]
        inv += (long long)os.size() - os.order_of_key({a[i], i});
        os.insert({a[i], i});
    }
    return inv;
}`,
      python: `import random

class TreapNode:
    __slots__ = ("key", "prio", "left", "right", "sz")
    def __init__(self, key: int):
        self.key = key
        self.prio = random.getrandbits(32)
        self.left: TreapNode | None = None
        self.right: TreapNode | None = None
        self.sz = 1

def size(t: TreapNode | None) -> int:
    return t.sz if t else 0

def pull(t: TreapNode | None) -> None:
    if t:
        t.sz = 1 + size(t.left) + size(t.right)

def split(t: TreapNode | None, key: int):
    if not t:
        return None, None
    if t.key <= key:
        t.right, r = split(t.right, key)
        pull(t)
        return t, r
    else:
        l, t.left = split(t.left, key)
        pull(t)
        return l, t

def merge(l: TreapNode | None, r: TreapNode | None):
    if not l or not r:
        return l or r
    if l.prio > r.prio:
        l.right = merge(l.right, r)
        pull(l)
        return l
    else:
        r.left = merge(l, r.left)
        pull(r)
        return r`
    },
    references: [
      { topicId: 'trees-binary-trees', label: 'Trees & Binary Trees', reason: 'BSTs specialize binary trees with an ordering invariant.' },
      { topicId: 'fenwick-tree', label: 'Fenwick Tree (BIT)', reason: 'Alternative O(log N) order-statistic structure when keys can be offline-compressed.' }
    ],
    problems: [
      {
        id: 'cf-1915f',
        title: 'Greetings',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1915/F',
        rating: '1500',
        subtopic: 'PBDS Ordered Set / Inversion Count',
        hint: 'Sort segments by start point a_i; count how many previous segments have b_j > b_i using ordered_set.'
      },
      {
        id: 'atc-abc217-d',
        title: 'Cutting Woods',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc217/tasks/abc217_d',
        rating: 'ABC-D',
        subtopic: 'Balanced BST Predecessor & Successor',
        hint: 'Store cut coordinates in std::set initialized with {0, L}; query upper_bound(x) and prev(it).'
      },
      {
        id: 'cc-orderst',
        title: 'Order statistic set (Practice)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/TREEROOT',
        rating: '1400',
        subtopic: 'Tree & BST Properties',
        hint: 'Sum of all node IDs minus sum of all child sums uniquely identifies the root!'
      }
    ]
  },
  {
    id: 'heaps-priority-queues',
    section: 'ds-algo',
    category: 'Hashing & Trees',
    title: 'Heaps & Priority Queues',
    tagline: 'Binary Heap array layout, O(N) Floyd Heapify, Min/Max heaps, Lazy Deletion, and Indexed PQ.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'A Binary Heap is a complete binary tree stored compactly in a flat array (no pointers!): for 0-indexed node i, left child = 2i + 1, right child = 2i + 2, parent = (i - 1) / 2. In a Max-Heap, every parent >= its children (Min-Heap: parent <= children).',
      'Heaps implement the Priority Queue ADT: O(1) peek at the extreme element, O(log N) insert (sift-up) and extract-extreme (sift-down), and surprisingly O(N) bottom-up build (Floyd\'s Heapify) rather than O(N log N)!',
      'In CP and interviews, heaps drive Dijkstra\'s shortest path, Prim\'s MST, Huffman coding, K-way merge, streaming median (Two Heaps), and Regret Greedy algorithms.'
    ],
    whenToUse: [
      'Whenever you repeatedly need the current minimum or maximum element while new elements arrive dynamically.',
      'Top-K problems in O(N log K) instead of O(N log N) full sorting.',
      'Graph algorithms (Dijkstra, Prim) and greedy scheduling.'
    ],
    commonPitfalls: [
      'C++ std::priority_queue<int> is a MAX-heap by default (use priority_queue<int, vector<int>, greater<int>> for MIN-heap), whereas Python heapq is a MIN-heap by default (negate values for MAX-heap)!',
      'Standard heaps do NOT support O(log N) arbitrary deletion — use Lazy Deletion (push stale items to a second "deleted" heap or mark visited) or std::multiset.',
      'In Python heapq with tuples (priority, obj), if two priorities tie, Python tries to compare obj — include a tie-breaker index (priority, idx, obj) if obj is not comparable.'
    ],
    subConcepts: [
      {
        title: 'Why Bottom-Up Heapify is O(N), Not O(N log N)',
        summary: 'Most nodes are near the bottom and sift down only 0–2 levels.',
        details: [
          'Half the nodes are leaves (height 0, 0 work), N/4 are at height 1 (<= 1 swap), N/8 at height 2 (<= 2 swaps)...',
          'Total work <= sum_{h=0}^{log N} (N / 2^{h+1}) * h <= N * sum (h / 2^{h+1}) = O(N).'
        ]
      },
      {
        title: 'Lazy Deletion Pattern',
        summary: 'Simulating arbitrary erase in O(log N) amortized using two heaps.',
        details: [
          'Maintain two heaps: active and removed (both same orientation).',
          'To delete x: removed.push(x).',
          'Before reading top(): while (!removed.empty() && active.top() == removed.top()) { active.pop(); removed.pop(); }.'
        ]
      }
    ],
    complexities: [
      { operation: 'Peek min / max', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Push (sift-up) / Pop (sift-down)', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' },
      { operation: 'Build Heap (Floyd Heapify)', average: 'O(N)', worst: 'O(N)', space: 'O(1) in-place' },
      { operation: 'Heap Sort', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(1) in-place' }
    ],
    pseudocodeTitle: 'Binary Min-Heap Sift-Up & Sift-Down',
    pseudocode: `function push(H, x):
    H.append(x)
    i = H.size - 1
    while i > 0 and H[i] < H[(i - 1) / 2]:
        swap(H[i], H[(i - 1) / 2])
        i = (i - 1) / 2

function popMin(H):
    res = H[0]
    H[0] = H.pop_back()
    i = 0
    while true:
        smallest = i
        l = 2*i + 1, r = 2*i + 2
        if l < H.size and H[l] < H[smallest]: smallest = l
        if r < H.size and H[r] < H[smallest]: smallest = r
        if smallest == i: break
        swap(H[i], H[smallest])
        i = smallest
    return res`,
    example: {
      title: 'Minimum Cost to Connect Ropes (Huffman Greedy)',
      problemStatement: 'Given rope lengths [4, 3, 2, 6], merging two ropes of lengths a, b costs a + b. Find minimum total cost to connect all into one.',
      input: '[4, 3, 2, 6]',
      output: '29',
      steps: [
        'Min-heap: [2, 3, 4, 6].',
        'Pop 2 and 3 -> cost += 5 (total 5), push 5. Heap: [4, 5, 6].',
        'Pop 4 and 5 -> cost += 9 (total 14), push 9. Heap: [6, 9].',
        'Pop 6 and 9 -> cost += 15 (total 29), push 15. Heap: [15].',
        'Only 1 rope left -> return 29.'
      ],
      explanation: 'Always merging the two shortest ropes minimizes how many times longer lengths are re-added.'
    },
    code: {
      title: 'Min-Heap with Lazy Deletion (C++ & Python)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct LazyMinHeap {
    priority_queue<long long, vector<long long>, greater<long long>> pq, del;

    void push(long long x) { pq.push(x); }
    void erase(long long x) { del.push(x); }

    void clean() {
        while (!del.empty() && !pq.empty() && pq.top() == del.top()) {
            pq.pop();
            del.pop();
        }
    }
    long long top() { clean(); return pq.top(); }
    void pop() { clean(); pq.pop(); }
    bool empty() { clean(); return pq.empty(); }
};`,
      python: `import heapq

class LazyMinHeap:
    """Min-heap supporting amortized O(log N) arbitrary deletion."""
    def __init__(self) -> None:
        self.pq: list[int] = []
        self.removed: list[int] = []

    def push(self, x: int) -> None:
        heapq.heappush(self.pq, x)

    def erase(self, x: int) -> None:
        heapq.heappush(self.removed, x)

    def _clean(self) -> None:
        while self.removed and self.pq and self.pq[0] == self.removed[0]:
            heapq.heappop(self.pq)
            heapq.heappop(self.removed)

    def top(self) -> int:
        self._clean()
        return self.pq[0]

    def pop(self) -> int:
        self._clean()
        return heapq.heappop(self.pq)`
    },
    references: [
      { topicId: 'shortest-paths', label: 'Shortest Path Algorithms', reason: 'Min-heap drives O((V+E) log V) Dijkstra.' },
      { topicId: 'pattern-top-k-two-heaps', label: 'Top-K & Two Heaps Pattern', reason: 'Uses dual heaps for streaming median and K-way merge.' },
      { topicId: 'pattern-greedy-exchange', label: 'Regret Greedy Pattern', reason: 'Uses priority queue to undo suboptimal greedy choices.' }
    ],
    problems: [
      {
        id: 'cf-1526c2',
        title: 'Potions (Hard Version)',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1526/C2',
        rating: '1600',
        subtopic: 'Min-Heap Regret Greedy',
        hint: 'Drink every potion; whenever health < 0, pop the most negative potion consumed so far from a min-heap.'
      },
      {
        id: 'atc-abc141-d',
        title: 'Powerful Discount Tickets',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc141/tasks/abc141_d',
        rating: 'ABC-D',
        subtopic: 'Max-Heap Greedy',
        hint: 'Always apply the next halving ticket to the currently most expensive item.'
      },
      {
        id: 'cc-ipctrain',
        title: 'IPC Trainers',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/IPCTRAIN',
        rating: '1600',
        subtopic: 'Day-by-Day Max-Heap Scheduling',
        hint: 'Push trainers arriving on day d into a max-heap by sadness; greedily schedule the saddest available trainer each day.'
      }
    ]
  },
  {
    id: 'tries',
    section: 'ds-algo',
    category: 'Hashing & Trees',
    title: 'Tries (Prefix Trees & Bitwise Tries)',
    tagline: 'String prefix trees, autocomplete, Bitwise Trie for Maximum XOR pair/subarray, and Aho-Corasick overview.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'A Trie (Prefix Tree) is a rooted tree where each edge represents a character (or bit 0/1) and each path from the root spells a prefix. Inserting or querying a word of length L takes strictly O(L) time, completely independent of the number of stored words N.',
      'Unlike hash maps, Tries have zero hash collisions and natively support prefix queries (count words starting with P, longest common prefix, lexicographical traversal).',
      'In Competitive Programming, the **Bitwise Binary Trie** (storing 30-bit or 60-bit integers from MSB to LSB) is the #1 weapon for Maximum/Minimum XOR Pair, Maximum XOR Subarray, and counting pairs with (a[i] ^ a[j]) < K in O(N log MAXV)!'
    ],
    whenToUse: [
      'Dictionary autocomplete, spell-checking, word search boards (Word Search II), longest prefix matching (IP routing).',
      'ANY CP problem asking for Maximum/Minimum XOR of two elements or a subarray -> Bitwise Trie!',
      'Multi-pattern string matching simultaneously -> Aho-Corasick automaton (Trie + KMP failure links).'
    ],
    commonPitfalls: [
      'Memory Explosion: allocating `Node* child[26]` per node for 10^6 characters consumes ~200 MB in 64-bit C++. Use flat integer array `int nxt[MAXNODES][26]` (4 bytes per edge instead of 8-byte pointers) or hash maps for large alphabets.',
      'Forgetting to decrement subtree counts `cnt[node]` when deleting from a Bitwise Trie.',
      'Inserting bits from LSB to MSB instead of MSB to LSB in a Bitwise Trie — greedy XOR maximization MUST decide the highest bit first!'
    ],
    subConcepts: [
      {
        title: 'Standard String Trie (Array-Pooled)',
        summary: 'Fast, cache-friendly static pool implementation without dynamic `new`.',
        details: [
          'Maintain `nxt[node][26]`, `passCnt[node]` (how many words pass through), and `endCnt[node]` (how many words end here).',
          'To delete a word, walk its path decrementing passCnt and endCnt.'
        ]
      },
      {
        title: 'Bitwise Trie for Max XOR',
        summary: 'Greedily pick the opposite bit from MSB (bit 29) down to LSB (bit 0).',
        details: [
          'To maximize `x ^ y` over all `y` in the trie: at bit `b`, let `bit = (x >> b) & 1`. Desired bit is `1 - bit`.',
          'If child `1 - bit` exists with `cnt > 0`, take it and add `(1 << b)` to answer; else take `bit`.',
          'Max XOR Subarray: Compute prefix XORs `pref[i]` and query max `pref[i] ^ pref[j]` as you insert `pref[i]` into the Bitwise Trie!'
        ]
      },
      {
        title: 'Aho-Corasick Automaton (Overview)',
        summary: 'Multi-pattern KMP on a Trie in O(sum |P_i| + |Text|).',
        details: [
          'Build a Trie of all pattern strings, then run BFS to compute failure links (longest proper suffix of current node that is also a prefix in the Trie).',
          'Matches all K patterns simultaneously in a single linear scan of the text.'
        ]
      }
    ],
    complexities: [
      { operation: 'Insert / Search / Delete (String len L)', average: 'O(L)', worst: 'O(L)', space: 'O(Σ * total_chars)' },
      { operation: 'Bitwise Trie Insert / Max XOR Query', average: 'O(log MAXV)', worst: 'O(30) / O(60)', space: 'O(N log MAXV)' }
    ],
    pseudocodeTitle: 'Bitwise Trie Max XOR Query',
    pseudocode: `function queryMaxXor(root, x):
    curr = root, ans = 0
    for b = 29 down to 0:
        bit = (x >> b) & 1
        want = 1 - bit
        if curr.child[want] != NULL and curr.child[want].cnt > 0:
            ans |= (1 << b)
            curr = curr.child[want]
        else:
            curr = curr.child[bit]
    return ans`,
    example: {
      title: 'Maximum XOR Pair in [3, 10, 5, 25] (5-bit binary)',
      problemStatement: 'Find the maximum XOR of any two numbers in [3, 10, 5, 25].',
      input: '3 (00011), 10 (01010), 5 (00101), 25 (11001)',
      output: '28 (5 ^ 25 = 00101 ^ 11001 = 11100 = 28)',
      steps: [
        'Insert 3 (00011), 10 (01010), 5 (00101) into Bitwise Trie.',
        'Query 25 (11001):',
        'Bit 4 (1): want 0 -> exists (3,10,5). ans = 10000.',
        'Bit 3 (1): want 0 -> exists (3,5). ans = 11000.',
        'Bit 2 (0): want 1 -> exists (5 = 00101). ans = 11100.',
        'Bits 1,0: forced along 5 -> 0, 0. Final ans = 11100_2 = 28.'
      ],
      explanation: 'At each bit from MSB to LSB, choosing the opposite bit immediately locks in a 1 in that position of the XOR result.'
    },
    code: {
      title: 'Array-Pooled Bitwise Trie (Insert, Erase, Max XOR)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct BitTrie {
    static const int BITS = 30;
    vector<array<int, 2>> nxt;
    vector<int> cnt;

    BitTrie(int maxInsertions = 200005) {
        nxt.reserve(maxInsertions * BITS);
        cnt.reserve(maxInsertions * BITS);
        nxt.push_back({-1, -1});
        cnt.push_back(0);
    }

    void update(int x, int delta) { // delta = +1 insert, -1 erase
        int u = 0;
        for (int b = BITS - 1; b >= 0; --b) {
            int bit = (x >> b) & 1;
            if (nxt[u][bit] == -1) {
                nxt[u][bit] = nxt.size();
                nxt.push_back({-1, -1});
                cnt.push_back(0);
            }
            u = nxt[u][bit];
            cnt[u] += delta;
        }
    }

    int maxXor(int x) const {
        int u = 0, ans = 0;
        for (int b = BITS - 1; b >= 0; --b) {
            int bit = (x >> b) & 1, want = 1 - bit;
            if (nxt[u][want] != -1 && cnt[nxt[u][want]] > 0) {
                ans |= (1 << b);
                u = nxt[u][want];
            } else {
                u = nxt[u][bit];
            }
        }
        return ans;
    }
};`,
      python: `class BitTrie:
    """Bitwise Trie supporting insert, delete, and max XOR query in O(BITS)."""
    def __init__(self, bits: int = 30):
        self.bits = bits
        self.nxt = [[-1, -1]]
        self.cnt = [0]

    def update(self, x: int, delta: int = 1) -> None:
        u = 0
        for b in range(self.bits - 1, -1, -1):
            bit = (x >> b) & 1
            if self.nxt[u][bit] == -1:
                self.nxt[u][bit] = len(self.nxt)
                self.nxt.append([-1, -1])
                self.cnt.append(0)
            u = self.nxt[u][bit]
            self.cnt[u] += delta

    def max_xor(self, x: int) -> int:
        u = 0
        ans = 0
        for b in range(self.bits - 1, -1, -1):
            bit = (x >> b) & 1
            want = 1 - bit
            v = self.nxt[u][want]
            if v != -1 and self.cnt[v] > 0:
                ans |= (1 << b)
                u = v
            else:
                u = self.nxt[u][bit]
        return ans`
    },
    references: [
      { topicId: 'bit-manipulation', label: 'Bit Manipulation & Bitmasks', reason: 'Bitwise Trie directly leverages binary MSB-to-LSB bit extraction.' },
      { topicId: 'string-algorithms', label: 'String Algorithms', reason: 'Aho-Corasick generalizes KMP onto a Trie.' }
    ],
    problems: [
      {
        id: 'cf-706d',
        title: 'Vasiliy\'s Multiset',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/706/D',
        rating: '1800',
        subtopic: 'Bitwise Trie with Insert/Delete/Max-XOR',
        hint: 'Direct implementation of BitTrie with update(x, +1), update(x, -1), and maxXor(x); don\'t forget to pre-insert 0!'
      },
      {
        id: 'atc-abc287-e',
        title: 'Karuta',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc287/tasks/abc287_e',
        rating: 'ABC-E',
        subtopic: 'String Trie Longest Common Prefix',
        hint: 'Insert all strings into a Trie tracking passCnt; for each string, deepest node with passCnt >= 2 is its max LCP!'
      },
      {
        id: 'cc-subxor',
        title: 'Subarray XOR Less Than K (Practice)',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/XRQRS',
        rating: '2100',
        subtopic: 'Persistent Bitwise Trie',
        hint: 'Persistent Bitwise Trie answers range [L, R] max XOR, count <= x, and k-th smallest queries.'
      }
    ]
  }
];
