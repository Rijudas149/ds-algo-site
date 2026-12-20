import { DeepDiveSection } from '../../types/content';

export const dsDeepDives1: Record<string, DeepDiveSection[]> = {
  'asymptotic-analysis': [
    {
      heading: 'RAM Model, Operations Counting & Why Constant Factors Still Matter',
      paragraphs: [
        'Asymptotic analysis is built on the Random Access Machine (RAM) model: every primitive operation (integer addition, pointer dereference, array index lookup, comparison) takes 1 unit of time, and memory access is uniform. Under this model, we express runtime as a function T(N) of input size N and strip away lower-order terms and leading constants because for sufficiently large N, growth rate dominates everything else (e.g., 100·N eventually beats 0.001·N² once N > 100,000).',
        'However, in real engineering and Competitive Programming, constants DO decide TLE vs AC! Modern CPUs execute ~10⁸–3×10⁸ simple C++ operations per second, but an L1 cache hit costs ~1 ns while a main-memory RAM miss costs ~100 ns (a 100× gap). That is why a cache-friendly O(N log N) flat-array algorithm (like Fenwick Tree) often runs 5–10× faster than a pointer-chasing O(N log N) Red-Black Tree (std::set), and why Python runs ~20–50× slower than C++ on tight loops unless work is delegated to C-backed primitives like sum(), bisect, or list comprehensions.'
      ],
      callout: 'Rule of Thumb for CP: Budget ≤ 10⁸ elementary ops per 1-second time limit in C++ (≤ 10⁷ in Python). Always check BOTH the asymptotic complexity AND hidden constant factors like hash-map allocations, recursion overhead, or modulo divisions inside inner loops.'
    },
    {
      heading: 'Formal Amortized Analysis: Aggregate vs Banker\'s vs Potential Method',
      paragraphs: [
        'Beginners often confuse "amortized O(1)" with "average-case O(1)". Average-case assumes a random input distribution and can still be broken by an adversarial worst-case input (like QuickSort with a bad pivot). Amortized O(1) is a rock-solid WORST-CASE guarantee over ANY sequence of M operations: total time is guaranteed ≤ c·M even against an adversary!',
        'Take dynamic array doubling (std::vector::push_back): suppose capacity starts at 1 and doubles whenever full. Inserting N elements triggers resizes only at sizes 1, 2, 4, 8, …, 2^k < N. Total copies = 1 + 2 + 4 + … + 2^k = 2^(k+1) - 1 < 2N. Adding the N direct writes gives < 3N total work for N pushes -> strictly < 3 ops per push amortized! By the Potential Method, define Φ(D) = 2·size - capacity (≥ 0 after first resize). Normal push: actual cost 1, ΔΦ = +2 -> amortized = 3. Resize push at size = cap = k: actual cost k + 1, new cap = 2k, ΔΦ = (2(k+1) - 2k) - (2k - k) = 2 - k -> amortized = (k + 1) + (2 - k) = 3! Every single push has amortized cost 3.'
      ]
    },
    {
      heading: 'Solving Non-Standard Recurrences & Multi-Variable Complexity',
      paragraphs: [
        'When the Master Theorem does not apply (for example T(N) = T(N/3) + T(2N/3) + N, or T(N) = 2T(N - 1) + 1), draw the Recursion Tree: sum the work at each depth level and multiply by tree height. For T(N) = T(N/3) + T(2N/3) + N, every level sums to N, shortest path reaches base case at log₃(N) and longest at log_{3/2}(N), proving Θ(N log N). For T(N) = 2T(N - 1) + 1, level d has 2^d nodes -> Θ(2^N).',
        'In interviews, NEVER drop independent variables! Searching a grid of R rows and C columns is O(R·C), NOT O(N²). Building a Trie of N words of average length L is O(N·L), and sorting N strings of length L is O(N·L·log N) because each string comparison costs up to O(L).'
      ]
    }
  ],
  'bit-manipulation': [
    {
      heading: 'Two\'s Complement Representation & Why (x & -x) Isolates the LSB',
      paragraphs: [
        'Computers store signed integers in Two\'s Complement so that addition and subtraction use the EXACT same hardware adder circuit with no separate sign-bit logic. For a w-bit integer, -x is defined as (~x) + 1 (equivalent to 2^w - x mod 2^w).',
        'Let\'s trace why `x & (-x)` extracts the Lowest Set Bit (LSB): suppose x = …1000₂ (some prefix P, then a 1 at bit k, then k trailing 0s). Inverting all bits gives ~x = (~P)0111₂. Adding 1 carries across all k trailing 1s, flipping them back to 0s and turning bit k back into 1: -x = (~P)1000₂! Now bitwise-AND x and -x: every bit above k cancels (P & ~P == 0), every bit below k is 0, and ONLY bit k survives as 1! That single 1-cycle identity powers Fenwick Trees, Brian Kernighan\'s bit-counting loop, and bitmask N-Queens.'
      ],
      callout: 'Mental Model: Think of a 64-bit integer as a 64-element boolean array where &, |, ^, ~ perform 64 parallel array operations in ONE CPU clock cycle.'
    },
    {
      heading: 'Bit Independence, XOR Algebra & GF(2) Linear Basis',
      paragraphs: [
        'Bitwise AND, OR, and XOR never produce carries between bit positions (unlike + and *). This means bit position b in the output depends EXCLUSIVELY on bit position b of the inputs! Whenever a problem asks for the sum of (A[i] ^ A[j]) or (A[i] & A[j]) over all pairs or subarrays, decompose the sum into 30 independent 1-bit binary problems and multiply bit b\'s count by 2^b.',
        'XOR forms a vector space over GF(2) (the finite field {0, 1} where addition is XOR). Every integer is a 60-dimensional binary vector. An XOR Linear Basis performs Gaussian Elimination in O(60) per insert: maintain `basis[b]` = a vector whose highest set bit is b. To insert x, scan b from 59 down to 0; if bit b of x is 1, either store x in `basis[b]` if empty, or eliminate bit b via `x ^= basis[b]`. Any subset XOR is representable as a unique combination of basis vectors — answering "max subset XOR", "can we form target K?", and "k-th smallest subset XOR" in O(60)!'
      ]
    },
    {
      heading: 'Submask Enumeration Proof & Word-Level Parallelism with std::bitset',
      paragraphs: [
        'Iterating all submasks of all masks via `for (int m = 0; m < (1 << N); ++m) for (int s = m; s; s = (s - 1) & m)` looks like O(4^N) at first glance, yet executes in strictly O(3^N). Proof: each bit position i ∈ {0..N-1} has only 3 legal combinations across (m, s): (0, 0), (1, 0), or (1, 1) — (0, 1) is impossible since s ⊆ m. Therefore there are exactly 3^N ordered pairs (m, s).',
        'When N is too big for a 64-bit integer (e.g. Subset Sum up to 10⁶ or transitive closure on a 2000-node DAG), C++ `std::bitset<MAXN>` packs bits into 64-bit machine words. Operations like `bs |= (bs << w)` or `(adj[u] & adj[v]).count()` run in O(MAXN / 64) time — turning a 2000³ = 8×10⁹ TLE into 1.25×10⁸ ops (~80 ms)!'
      ]
    }
  ],
  'math-number-theory': [
    {
      heading: 'Euclidean Algorithm, Extended Euclid & Modular Inverses Explained',
      paragraphs: [
        'Euclid\'s algorithm relies on the identity gcd(a, b) = gcd(b, a mod b). Why is it O(log min(a, b))? Every TWO steps, the larger argument drops by at least half (worst case is consecutive Fibonacci numbers F_{k+1}, F_k, which grow exponentially as φ^k).',
        'Modular division `a / b mod M` is NOT `(a mod M) / (b mod M)`. Instead, dividing by b mod M means multiplying by its Modular Multiplicative Inverse b⁻¹ such that b · b⁻¹ ≡ 1 (mod M). An inverse exists iff gcd(b, M) = 1. When M is prime (like 10⁹ + 7 or 998244353), Fermat\'s Little Theorem gives b^(M-1) ≡ 1 (mod M) => b⁻¹ ≡ b^(M-2) (mod M), computed in O(log M) via Binary Exponentiation. When M is composite, Extended Euclidean Algorithm solves b·x + M·y = 1, giving b⁻¹ = (x mod M + M) mod M!'
      ],
      callout: 'CP Combinatorics Optimization: Never call modPow() inside a loop to compute invFact[i]! Compute invFact[N] = modPow(fact[N], MOD - 2) ONCE, then walk backwards: invFact[i - 1] = invFact[i] * i % MOD. That drops precomputation from O(N log MOD) to pure O(N).'
    },
    {
      heading: 'Sieve of Eratosthenes, Linear Sieve & Divisor Functions',
      paragraphs: [
        'In the Sieve of Eratosthenes, we only mark multiples of primes p starting at p² (because any smaller multiple k·p with k < p already has a prime factor ≤ k < p and was marked earlier). Total inner operations = N · (1/2 + 1/3 + 1/5 + 1/7 + …) = N · sum_{p ≤ N} (1/p) = Θ(N log log N) by Mertens\' theorem — nearly linear!',
        'By storing `spf[i]` (Smallest Prime Factor of i) during the sieve, factorizing ANY integer x ≤ N takes at most log₂(x) divisions (`while x > 1: p = spf[x]; x /= p`). From the prime factorization x = p₁^{e₁} · p₂^{e₂} · … · p_k^{e_k}, you immediately get: (1) Number of divisors d(x) = Π (e_i + 1) (at most 1344 for x ≤ 10⁹!), (2) Sum of divisors σ(x) = Π (p_i^{e_i+1} - 1)/(p_i - 1), and (3) Euler\'s Totient φ(x) = x · Π (1 - 1/p_i).'
      ]
    },
    {
      heading: 'Combinatorics Toolkit: Stars & Bars, Catalan Numbers, CRT & PIE',
      paragraphs: [
        'Most counting problems reduce to 4 patterns: (1) Choosing subsets: C(n, r) = n! / (r!(n-r)!); (2) Distributing N identical balls into K distinct bins (Stars & Bars): C(N + K - 1, K - 1) for non-negative, C(N - 1, K - 1) for positive bins; (3) Balanced parentheses / binary trees / non-crossing paths: Catalan C_n = C(2n, n) / (n + 1); (4) Counting union of overlapping bad sets: Inclusion-Exclusion Principle (PIE), alternating +single -pairs +triples…',
        'Chinese Remainder Theorem (CRT): If you know x ≡ r₁ (mod m₁) and x ≡ r₂ (mod m₂) with gcd(m₁, m₂) = 1, there is a UNIQUE solution mod (m₁·m₂). In CP, CRT is used to reconstruct answers modulo composite M by solving independently modulo each prime power factor p^e.'
      ]
    }
  ],
  'arrays-strings': [
    {
      heading: 'Contiguous Memory, Cache Lines & Why Arrays Beat Linked Lists in Practice',
      paragraphs: [
        'A static array of N 4-byte integers occupies exactly 4N contiguous bytes starting at base address B. Accessing A[i] requires ONE instruction (`B + 4*i`) — zero pointer indirection. When the CPU reads A[0], hardware fetches an entire 64-byte Cache Line (16 consecutive ints: A[0]..A[15]) into L1 cache in one shot. Scanning A[1]..A[15] then hits L1 cache in ~1 nanosecond!',
        'Dynamic arrays (`std::vector` in C++, `list` in Python) allocate a contiguous buffer with `capacity >= size`. When `size == capacity`, pushing one more element allocates a new buffer of `2 * capacity`, copies/moves all elements, and frees the old buffer. While a single resize takes O(N), geometric growth guarantees O(1) amortized append and O(1) random access. Note: in Python, a `list` stores contiguous pointers to heap-allocated `PyObject`s, which is why numeric loops in pure Python have higher constant overhead than C++ `std::vector<int>`.'
      ],
      callout: 'Interview Classic: Always clarify whether the string is ASCII (128/256 chars -> fixed array `int cnt[128]`) or Unicode/UTF-8 (variable-byte -> hash map), and whether you are allowed to mutate the input array in-place.'
    },
    {
      heading: 'String Mutability, Slicing Traps & Zero-Copy Views',
      paragraphs: [
        'In C++, `std::string` is mutable (so `s.push_back(c)` is amortized O(1)), whereas in Python (`str`) and Java (`String`), strings are IMMUTABLE. Writing `res = ""; for ch in chars: res += ch` allocates a brand-new string copying the entire prefix on every iteration -> O(N²) time! Always accumulate into a `list` and call `"".join(parts)` in Python (or `StringBuilder` in Java) for O(N).',
        'Similarly, slicing `s[l:r]` in Python or `s.substr(l, len)` in C++ copies `r - l` characters in O(r - l) time. Inside recursive functions or tight loops, NEVER slice strings — pass `(l, r)` integer indices (or `std::string_view` in C++17) for O(1) zero-copy substrings.'
      ]
    }
  ],
  'linked-lists': [
    {
      heading: 'Pointer Mechanics, Sentinel Nodes & Structural Invariants',
      paragraphs: [
        'Unlike arrays, linked list nodes live at scattered heap addresses connected by pointers. This destroys O(1) random access and spatial cache locality, but unlocks O(1) structural rewiring (insertion, deletion, splicing two lists together, moving a node to the front) whenever you already hold a pointer to the target node.',
        'The #1 reason candidates fail linked list interviews is special-casing `head == nullptr` or `node == head`. A **Dummy (Sentinel) Node** solves this permanently: create `Node dummy(0, head)` so EVERY real node (including the original head!) is guaranteed to have a non-null predecessor. For Doubly Linked Lists (like LRU Cache), use TWO sentinels (`head` and `tail`) so every real node always has BOTH a non-null `prev` and `next` — turning insert and delete into 4 branchless pointer assignments!'
      ],
      callout: 'Proof of Floyd\'s Cycle Start: Let distance from head to cycle start be A, from cycle start to meeting point be B, and cycle length be C. When slow & fast meet, fast traveled 2(A + B) = A + B + k·C => A + B = k·C => A = k·C - B. So walking A steps from head AND A steps from the meeting point MUST collide at the exact cycle entry!'
    },
    {
      heading: 'System Design Connection (LRU Cache) & CP Array-Simulated DLL',
      paragraphs: [
        'An O(1) LRU Cache combines a Hash Map (`key -> DLL Node*`) with a Doubly Linked List ordered by recency: `get(k)` looks up the node in O(1) via hash map and splices it to the front of the DLL in O(1); `put(k, v)` inserts at the front and evicts `tail->prev` in O(1) when over capacity.',
        'In Competitive Programming, dynamic `new Node` allocations are slow and error-prone. Whenever a CP problem deletes elements from a sequence and queries nearest surviving left/right neighbors, simulate a Doubly Linked List with two flat integer arrays `L[i] = i - 1` and `R[i] = i + 1`. Erasing `i` is simply `R[L[i]] = R[i]; L[R[i]] = L[i];` — 100% cache-friendly and bug-free.'
      ]
    }
  ],
  'stacks-queues': [
    {
      heading: 'LIFO/FIFO Semantics, Call Stack Mechanics & Memory Buffers',
      paragraphs: [
        'A Stack (LIFO) models nested/recursive scopes: whatever opened most recently must close first. Every recursive function in C++/Python literally pushes stack frames (return address, arguments, local variables) onto the OS call stack. Converting recursion to an explicit stack eliminates stack overflow on deep trees (depth 2×10⁵) and lets you pause/resume traversal.',
        'A Queue (FIFO) models fair arrival order and expanding wavefronts (BFS layers). Internally, C++ `std::deque` is implemented as a map of fixed-size contiguous blocks (allowing O(1) push/pop at both ends AND O(1) random access without shifting), and Python `collections.deque` is a doubly linked list of 64-element blocks.'
      ],
      callout: 'CP Hidden Gem — Two-Stack Queue for Non-Invertible Sliding Windows: Suppose you want the GCD (or bitwise OR, or matrix product) of every subarray of length K. You CANNOT "subtract" an element from a GCD when the left pointer slides! Using a Two-Stack Queue where each stack stores prefix aggregates computes the window GCD in O(1) amortized with ZERO segment trees!'
    },
    {
      heading: 'Why Two-Stack Queue is Amortized O(1) Even Though Transfer is O(N)',
      paragraphs: [
        'In a Two-Stack Queue (`inStack` for `push`, `outStack` for `pop`), each element follows a fixed 3-step lifecycle: (1) pushed onto `inStack` (cost 1), (2) popped from `inStack` and pushed onto `outStack` when `outStack` empties (cost 2), and (3) popped from `outStack` (cost 1).',
        'No element EVER moves back from `outStack` to `inStack`. Thus every element incurs at most 4 primitive stack operations over its ENTIRE lifetime -> strictly O(1) amortized per operation across any worst-case sequence!'
      ]
    }
  ],
  'hashing-hash-tables': [
    {
      heading: 'Universal Hashing, Collision Resolution & Cache Performance',
      paragraphs: [
        'A Hash Table compresses a huge key space U (like all 64-bit integers or strings) into M buckets via h(k) ∈ [0, M-1]. Under the Simple Uniform Hashing Assumption (each key hashes independently and uniformly to all M buckets), the expected chain length is the load factor α = N / M. Keeping α ≤ 0.75 via 2× rehashing guarantees O(1) expected lookup, insert, and delete.',
        'Separate Chaining stores colliding keys in per-bucket linked lists (used by C++ `std::unordered_map` to guarantee pointer/reference stability on rehash, at the cost of heap-node cache misses). Open Addressing (Linear Probing / Robin Hood Hashing, used by Python `dict`, Rust `HashMap`, and `gp_hash_table`) stores keys directly in one flat array: when slot `h` is occupied, probe `h+1, h+2, …`. Because adjacent slots sit in the SAME CPU cache line, Open Addressing is 3–5× faster in practice!'
      ],
      callout: 'Why Codeforces Hacks Destroy `std::unordered_map`: GCC libstdc++ uses the IDENTITY hash `h(x) = x` for integers, modded by a known prime bucket count (e.g. 107897 or 126271). An attacker feeds N multiples of that prime -> ALL N keys land in bucket 0 -> O(N²) TLE! Always use a time-seeded SplitMix64 custom hash (C++) or random 64-bit XOR salt (Python).'
    },
    {
      heading: 'Deletion Tombstones in Open Addressing & When to Avoid Hash Tables',
      paragraphs: [
        'In Open Addressing, you CANNOT simply mark a deleted slot as EMPTY — doing so would break the probe chain for keys inserted later that skipped past that slot! Instead, deleted slots are marked with a special TOMBSTONE sentinel (skipped during search, reusable during insert) and cleaned up on rehash.',
        'Avoid hash tables when: (1) keys are small integers `[0..10⁶]` (a plain array `cnt[x]` is 10× faster and zero-collision), or (2) you need ordered operations (`min`, `max`, `lower_bound`, range iteration -> use `std::map` / balanced BST).'
      ]
    }
  ],
  'trees-binary-trees': [
    {
      heading: 'Fundamental Tree Equivalences & Structural Properties',
      paragraphs: [
        'For any undirected graph G with N vertices, ALL FIVE statements are mathematically equivalent: (1) G is a tree, (2) G is connected and acyclic, (3) G is connected with N - 1 edges, (4) G is acyclic with N - 1 edges, and (5) there is a UNIQUE simple path between every pair of vertices (u, v). Removing ANY edge splits a tree into two components; adding ANY edge creates exactly ONE cycle.',
        'In any rooted tree, `distance(u, v) = depth[u] + depth[v] - 2 * depth[LCA(u, v)]`. Because paths are unique, path queries on trees decompose cleanly at the LCA: `path(u, v) = path(u -> LCA) + path(LCA -> v)`. For invertible operations like path sum or XOR, even Binary Lifting isn\'t needed after LCA: `pathSum(u, v) = rootSum[u] + rootSum[v] - 2 * rootSum[LCA] + val[LCA]` in O(1)!'
      ],
      callout: 'Proof of 2-BFS Tree Diameter: Let (X, Y) be a true diameter. Starting BFS from ANY arbitrary node A, the farthest node B from A MUST be an endpoint of some diameter (if B\'s path didn\'t intersect X-Y or ended shorter, replacing the branch would create a strictly longer path, contradicting X-Y\'s maximality). Running a second BFS from B therefore finds the exact diameter length!'
    },
    {
      heading: 'Euler Tour Flattening & Binary Lifting Deep Mechanics',
      paragraphs: [
        'Euler Tour DFS records entry time `tin[u]` and exit time `tout[u]`. Because DFS visits u\'s entire subtree before leaving u, every node v in u\'s subtree satisfies `tin[u] <= tin[v] <= tout[u]`. Placing node u\'s value at index `tin[u]` in a flat array maps EVERY subtree to a contiguous range `[tin[u], tout[u]]` — letting a Fenwick Tree or Segment Tree answer dynamic subtree sum/min/update queries in O(log N)!',
        'Binary Lifting precomputes `up[u][j]` = the 2^j-th ancestor of u using the doubling recurrence `up[u][j] = up[up[u][j-1]][j-1]` (jumping 2^(j-1) twice = jumping 2^j). Any integer jump k can be expressed in binary as a sum of at most log₂(N) powers of 2, so `kthAncestor(u, k)` and `LCA(u, v)` run in O(log N). Better yet: you can store `maxEdge[u][j]` alongside `up[u][j]` to query the maximum/minimum edge weight on ANY tree path `(u, v)` in O(log N)!'
      ]
    }
  ],
  'bst-balanced-trees': [
    {
      heading: 'Why Unbalanced BSTs Degrade & How Rotations Preserve Ordering',
      paragraphs: [
        'A Binary Search Tree\'s Inorder Traversal is ALWAYS sorted. Every search/insert/delete walks a single root-to-leaf path of length O(height). If you insert `[1, 2, 3, ..., N]` in sorted order into a naive BST, every node has only a right child -> height = N -> O(N) per operation.',
        'Self-balancing BSTs fix this using **Tree Rotations** (Left Rotation & Right Rotation), which restructure parent-child pointers in O(1) while strictly preserving the inorder sequence (`L < X < M < Y < R`). AVL Trees enforce strict height balance `|h(L) - h(R)| <= 1` (height ≤ 1.44 log₂ N); Red-Black Trees enforce color rules guaranteeing longest path ≤ 2 × shortest path (height ≤ 2 log₂ N, with ≤ 2 rotations per insert and ≤ 3 per delete, making them faster on write-heavy workloads).'
      ],
      callout: 'CP Power Tool: C++ `std::set` does NOT track subtree sizes, so you CANNOT find the k-th smallest element or count elements < X in O(log N). GNU PBDS `ordered_set` augments a Red-Black Tree with subtree sizes, giving `*s.find_by_order(k)` and `s.order_of_key(x)` in O(log N)!'
    },
    {
      heading: 'Treaps & Implicit Treaps: The Ultimate Dynamic Sequence Structure',
      paragraphs: [
        'A Treap assigns each node a random priority and maintains BST order on `key` + Max-Heap order on `priority`. Because priorities are random, the tree structure is mathematically identical to inserting keys in a random permutation -> expected height O(log N) with zero complex rotation cases!',
        'An **Implicit Treap** replaces explicit keys with **subtree sizes** (the node\'s current array index). With just `split(t, k)` and `merge(l, r)` plus a lazy `reverse` flag, an Implicit Treap supports O(log N) insert-at-index, delete-at-index, cut-and-paste subarray, AND reverse any subarray `[L, R]` — things a Segment Tree CANNOT do!'
      ]
    }
  ],
  'heaps-priority-queues': [
    {
      heading: 'Complete Binary Tree Array Mapping & Sift-Up / Sift-Down',
      paragraphs: [
        'Because a Binary Heap is a **Complete Binary Tree** (every level completely filled except possibly the last, filled left-to-right), it needs ZERO child/parent pointers! Storing nodes level-by-level in an array gives `left(i) = 2i + 1`, `right(i) = 2i + 2`, `parent(i) = (i - 1) / 2`. This eliminates pointer memory overhead and makes heap operations extraordinarily cache-friendly.',
        'Note the crucial difference between a Heap and a BST: a Heap ONLY guarantees parent ≥ children (partial order), NOT left < parent < right! That is why finding the global min/max is O(1), inserting/popping is O(log N), building from an unsorted array is O(N) via bottom-up Heapify, while searching for an arbitrary key or finding the median requires O(N) (or Two Heaps).'
      ],
      callout: 'Interview Classic — Why O(N) Build Heap Matters: Calling `push()` N times builds a heap in O(N log N) because the N/2 leaves at the bottom each sift UP O(log N) levels. Bottom-up `heapify()` starts at `i = N/2 - 1` down to `0` and sifts DOWN: the N/2 leaves do 0 work, N/4 nodes move ≤ 1 step, summing to strictly ≤ 2N swaps = O(N)!'
    },
    {
      heading: 'Handling Arbitrary Deletion & Decrease-Key in Interviews and CP',
      paragraphs: [
        'Standard library heaps (`std::priority_queue`, Python `heapq`) do NOT expose `decrease_key(node, newVal)` or `erase(val)`. In practice, there are two battle-tested ways around this:',
        '1. **Lazy Deletion**: Never delete from the middle of the heap. Either push the updated `(newDist, node)` directly and ignore stale pops (`if (d > dist[u]) continue;` — standard in Dijkstra), OR maintain a second `deleted` heap and pop both whenever `active.top() == deleted.top()`. Both keep amortized O(log N) with ~5 lines of code! 2. **Indexed Priority Queue / `std::set`**: Track `pos[id]` inside the heap array (or use `std::set<pair<val, id>>`) when strict O(N) memory cap matters.'
      ]
    }
  ],
  'tries': [
    {
      heading: 'Prefix Sharing, Memory Layout & Why Flat Array Pools Beat Pointers',
      paragraphs: [
        'A Trie merges common prefixes of all stored strings into shared tree paths. Unlike Hash Tables (which hash the entire string and cannot answer prefix queries), a Trie answers "does any word start with prefix P?", "count words with prefix P", and "lexicographically smallest word with prefix P" in O(|P|) time — completely independent of dictionary size N!',
        'The biggest trap with Tries is memory: allocating `struct Node { Node* child[26]; }` via `new` uses 26 × 8 = 208 bytes per node plus allocator metadata (~240 bytes/node). For 10⁶ characters, that\'s 240 MB — risking Memory Limit Exceeded (MLE)! Replacing pointers with a flat integer vector `vector<array<int, 26>> nxt` cuts node size in half (4 bytes per index), eliminates heap fragmentation, and improves cache locality.'
      ],
      callout: 'Bitwise Trie Superpower: Storing 30-bit integers MSB-to-LSB (bit 29 down to bit 0) turns "Find y in set maximizing x ^ y" into a greedy 30-step tree walk: at every bit, try the OPPOSITE bit first! You can also count how many elements `y` satisfy `(x ^ y) < K` in O(30) by checking K\'s bits and summing entire subtrees whenever `(x ^ y)` is forced strictly less than K!'
    },
    {
      heading: 'Persistent Bitwise Trie & Aho-Corasick Automaton',
      paragraphs: [
        'What if a query asks for the maximum XOR of `x` with any element in a SUBARRAY `A[L..R]`? Make the Bitwise Trie **Persistent**: `root[i]` shares unchanged branches with `root[i - 1]` and allocates only 30 new nodes for `A[i]`. An element exists in `[L, R]` iff `cnt[node_in_R] - cnt[node_in_L-1] > 0`! Total space is only O(30·N) and each range max-XOR query runs in O(30).',
        'For multi-pattern string matching (search 10⁵ dictionary words simultaneously in a 10⁶-char text), **Aho-Corasick** augments a Trie with KMP-style failure links built via BFS, scanning the text in a single O(|Text| + sum |P_i| + matches) pass.'
      ]
    }
  ]
};
