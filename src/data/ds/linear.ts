import { Topic } from '../../types/content';

export const linearTopics: Topic[] = [
  {
    id: 'arrays-strings',
    section: 'ds-algo',
    category: 'Linear Data Structures',
    title: 'Arrays, Dynamic Arrays & Strings',
    tagline: 'Contiguous memory layout, CPU cache locality, amortized resizing, string immutability & character encoding.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'An array is the most fundamental data structure in computer science: a contiguous block of memory storing homogeneous elements, allowing O(1) random access via simple address arithmetic: address(A[i]) = base_address + i * sizeof(T).',
      'Because array elements sit side-by-side in RAM, sequential traversal enjoys massive CPU cache-line prefetching (spatial locality), making arrays dramatically faster in practice than pointer-chasing structures like linked lists even when both are O(N).',
      'Dynamic arrays (C++ std::vector, Python list) wrap a fixed array and double capacity when full, achieving O(1) amortized append while preserving O(1) random access. Strings are specialized arrays of characters — mutable in C++ (std::string), immutable in Python (str) and Java.'
    ],
    whenToUse: [
      'Default choice for storing sequences when you need fast O(1) indexing and cache-friendly iteration.',
      'Whenever order matters and insertions/deletions happen primarily at the end.',
      'As the backing storage for heaps, hash tables, adjacency lists (CSR/vectors), and segment trees.'
    ],
    commonPitfalls: [
      'Inserting or deleting at index 0 or middle of an array shifts O(N) elements — doing this inside a loop creates an accidental O(N^2) algorithm.',
      'Python string concatenation in a loop (s += ch) can be O(N^2); always collect parts in a list and call "".join(parts) for O(N).',
      'Out-of-bounds indexing in C++ causes Undefined Behavior (silent corruption or SIGSEGV); reserve capacity with v.reserve(n) when size is known.',
      '2D array traversal order matters for cache: row-major order (a[i][j] with j inner) is significantly faster than column-major order.'
    ],
    subConcepts: [
      {
        title: 'Static vs Dynamic Arrays & Resizing Mechanics',
        summary: 'How std::vector and Python list grow in amortized O(1).',
        details: [
          'Static array: fixed compile-time or allocation-time size; zero overhead.',
          'Dynamic array maintains (pointer, size, capacity). When size == capacity, it allocates 2x capacity (or 1.5x in MSVC), moves existing elements, and frees the old buffer.',
          'Calling v.reserve(N) up front eliminates all reallocations and pointer invalidations.'
        ]
      },
      {
        title: 'Subarray vs Subsequence vs Subset',
        summary: 'Three terms that MUST never be confused in interviews or CP.',
        details: [
          'Subarray / Substring: Contiguous slice A[l..r]. Total non-empty subarrays = N(N+1)/2.',
          'Subsequence: Obtained by deleting 0 or more elements while preserving relative order. Total = 2^N.',
          'Subset: Any selection of elements regardless of order. Total = 2^N.'
        ],
        keyTakeaway: 'Subarray problems lean toward Sliding Window / Prefix Sums / Kadane; Subsequence problems lean toward DP / Greedy.'
      },
      {
        title: 'Strings, ASCII, UTF-8 & Frequency Arrays',
        summary: 'Mapping characters to indices for O(1) alphabet lookups.',
        details: [
          'Lowercase English letters \'a\'..\'z\' have ASCII 97..122; map to 0..25 via ch - \'a\' (or ord(ch) - ord(\'a\') in Python).',
          'A fixed int freq[26] array is O(1) space and vastly faster than a hash map for anagram/character-count problems.',
          'String slicing s[l:r] creates an O(r - l) copy in Python and C++ std::string::substr; use C++ std::string_view or index pairs (l, r) for O(1) views.'
        ]
      }
    ],
    complexities: [
      { operation: 'Access A[i]', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Append at end (push_back)', average: 'O(1) amort.', worst: 'O(N) resize', space: 'O(1)' },
      { operation: 'Insert / Delete at index i', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Linear Search (unsorted)', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Binary Search (sorted)', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'In-Place Array Rotation by K (Reversal Algorithm in O(N) time, O(1) space)',
    pseudocode: `function rotateRight(A, n, k):
    k = k % n
    reverse(A, 0, n - 1)       // Reverse entire array
    reverse(A, 0, k - 1)       // Reverse first k elements
    reverse(A, k, n - 1)       // Reverse remaining n - k elements`,
    example: {
      title: 'Rotate Array Right by K = 2 using 3 Reversals',
      problemStatement: 'Rotate [1, 2, 3, 4, 5] to the right by k = 2 positions in O(N) time and O(1) extra space.',
      input: 'A = [1, 2, 3, 4, 5], k = 2',
      output: '[4, 5, 1, 2, 3]',
      steps: [
        'k = 2 % 5 = 2.',
        'Reverse all [0..4]: [5, 4, 3, 2, 1].',
        'Reverse first k [0..1]: [4, 5, 3, 2, 1].',
        'Reverse remaining [2..4]: [4, 5, 1, 2, 3].'
      ],
      explanation: 'Splitting A into [X, Y] where |Y| = k: reversing all yields [rev(Y), rev(X)]. Reversing each part individually restores [Y, X] without allocating a temporary array.'
    },
    code: {
      title: 'In-Place Rotation & Anagram Check (Frequency Array)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

void rotateRight(vector<int>& a, int k) {
    int n = a.size();
    if (n == 0) return;
    k %= n;
    reverse(a.begin(), a.end());
    reverse(a.begin(), a.begin() + k);
    reverse(a.begin() + k, a.end());
}

bool areAnagrams(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {};
    for (char c : s) freq[c - 'a']++;
    for (char c : t) if (--freq[c - 'a'] < 0) return false;
    return true;
}`,
      python: `def rotate_right(a: list[int], k: int) -> None:
    """Rotates list in-place right by k in O(N) time and O(1) space."""
    n = len(a)
    if n == 0:
        return
    k %= n

    def rev(l: int, r: int) -> None:
        while l < r:
            a[l], a[r] = a[r], a[l]
            l += 1
            r -= 1

    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)

def are_anagrams(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    freq = [0] * 26
    for ch in s:
        freq[ord(ch) - 97] += 1
    for ch in t:
        idx = ord(ch) - 97
        freq[idx] -= 1
        if freq[idx] < 0:
            return False
    return True`
    },
    references: [
      { topicId: 'pattern-two-pointers', label: 'Two Pointers Pattern', reason: 'Primary technique for O(N) in-place array & string problems.' },
      { topicId: 'pattern-sliding-window', label: 'Sliding Window Pattern', reason: 'Optimal technique for contiguous subarray/substring constraints.' },
      { topicId: 'pattern-prefix-diff', label: 'Prefix Sums & Difference Arrays', reason: 'Transforms range sum queries and range updates on arrays to O(1).' }
    ],
    problems: [
      {
        id: 'cf-71a',
        title: 'Way Too Long Words',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/71/A',
        rating: '800',
        subtopic: 'String Indexing & Length',
        hint: 'Check length > 10 and format first char + (len - 2) + last char.'
      },
      {
        id: 'atc-abc258-c',
        title: 'Rotation',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc258/tasks/abc258_c',
        rating: 'ABC-C',
        subtopic: 'Virtual Array Rotation O(1)',
        hint: 'Never actually rotate the string! Maintain a single offset pointer modulo N.'
      },
      {
        id: 'cc-lapin',
        title: 'Lapindromes',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/LAPIN',
        rating: '1100',
        subtopic: 'Frequency Arrays on Strings',
        hint: 'Compare 26-letter frequency arrays of the left and right halves.'
      }
    ]
  },
  {
    id: 'linked-lists',
    section: 'ds-algo',
    category: 'Linear Data Structures',
    title: 'Linked Lists',
    tagline: 'Singly, Doubly, Circular linked lists, sentinel dummy nodes, pointer reversal, and LRU Cache mechanics.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'A Linked List stores elements in dynamically allocated nodes connected via pointers rather than contiguous memory. Each node holds data and a next pointer (plus prev in a doubly linked list).',
      'Its superpower is O(1) insertion and deletion anywhere in the list ONCE you hold a pointer/iterator to that node — no shifting of elements is needed. Its weakness is O(N) random access and poor CPU cache locality.',
      'In system design and interviews, Doubly Linked Lists paired with Hash Maps power O(1) LRU/LFU Caches, undo/redo histories, and intrusive kernel lists. In CP, array-indexed linked lists (next[i], prev[i] arrays) give O(1) node deletion without heap allocation overhead.'
    ],
    whenToUse: [
      'When you need O(1) splice/delete/move-to-front given a node reference (e.g., LRU Cache).',
      'When implementing stacks, queues, or adjacency lists dynamically.',
      'In CP problems where elements are deleted from a sequence and you repeatedly query nearest surviving left/right neighbors (simulate via L[i], R[i] index arrays).'
    ],
    commonPitfalls: [
      'Losing reference to the rest of the list during pointer rewiring — ALWAYS save nxt = curr->next before modifying curr->next.',
      'Forgetting edge cases: empty list (head == nullptr), single-node list, deleting head or tail.',
      'Not using a Sentinel (Dummy) Node: a dummy head eliminates 90% of null-head special cases.',
      'Memory leaks in C++ when deleting nodes without freeing or using smart pointers / arena pools.'
    ],
    subConcepts: [
      {
        title: 'Singly vs Doubly vs Circular Linked Lists',
        summary: 'Tradeoffs between pointer overhead and bidirectional navigation.',
        details: [
          'Singly Linked List: 1 pointer per node (next). Can only traverse forward; deleting a node requires knowing its predecessor.',
          'Doubly Linked List: 2 pointers (prev, next). Allows O(1) deletion given ONLY the node pointer itself (node->prev->next = node->next).',
          'Circular Linked List: Tail points back to head. Useful for round-robin schedulers and Josephus problem.'
        ]
      },
      {
        title: 'Dummy (Sentinel) Nodes & Fast/Slow Pointers',
        summary: 'The two golden idioms that make linked list code bug-free.',
        details: [
          'Dummy Head: Create Node dummy(0, head); operate starting from &dummy; return dummy.next. Eliminates if (head == null) branches.',
          'Fast & Slow Pointers (Tortoise & Hare): slow moves 1 step, fast moves 2 steps. Finds middle node in 1 pass and detects cycles in O(N) time, O(1) space (Floyd\'s Cycle Finding).'
        ]
      },
      {
        title: 'Array-Simulated Doubly Linked List (CP Trick)',
        summary: 'Zero-allocation O(1) neighbor deletion using integer arrays L[] and R[].',
        details: [
          'Store L[i] = i - 1 and R[i] = i + 1 for elements 1..N.',
          'Deleting element i is just 2 lines: R[L[i]] = R[i]; L[R[i]] = L[i];',
          'Cache-friendly, zero pointers, impossible to leak memory!'
        ]
      }
    ],
    complexities: [
      { operation: 'Access k-th element', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Insert / Delete at head', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Insert / Delete given node ptr (DLL)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Search by value', average: 'O(N)', worst: 'O(N)', space: 'O(1)' },
      { operation: 'Reverse entire list', average: 'O(N)', worst: 'O(N)', space: 'O(1)' }
    ],
    pseudocodeTitle: 'Iterative Reversal & Floyd\'s Cycle Detection',
    pseudocode: `function reverseList(head):
    prev = NULL, curr = head
    while curr != NULL:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

function detectCycleStart(head):
    slow = fast = head
    while fast != NULL and fast.next != NULL:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            slow = head
            while slow != fast:
                slow = slow.next
                fast = fast.next
            return slow
    return NULL`,
    example: {
      title: 'Reversing 1 -> 2 -> 3 -> NULL in O(1) Space',
      problemStatement: 'Reverse the pointer directions of a singly linked list iteratively.',
      input: '1 -> 2 -> 3 -> NULL',
      output: '3 -> 2 -> 1 -> NULL',
      steps: [
        'Init: prev = NULL, curr = 1.',
        'Step 1: nxt = 2; 1.next = NULL; prev = 1; curr = 2.',
        'Step 2: nxt = 3; 2.next = 1; prev = 2; curr = 3.',
        'Step 3: nxt = NULL; 3.next = 2; prev = 3; curr = NULL.',
        'Loop ends. Return prev (node 3): 3 -> 2 -> 1 -> NULL.'
      ],
      explanation: 'At every iteration, prev is the head of the already-reversed prefix and curr is the head of the remaining unreversed suffix.'
    },
    code: {
      title: 'Singly Linked List Reversal & Array-Based O(1) Deletion List',
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

// CP Trick: O(1) deletion Doubly Linked List with sentinel 0 and N+1
struct ArrayDLL {
    vector<int> L, R;
    ArrayDLL(int n) : L(n + 2), R(n + 2) {
        for (int i = 0; i <= n + 1; ++i) {
            L[i] = i - 1;
            R[i] = i + 1;
        }
    }
    void erase(int i) {
        R[L[i]] = R[i];
        L[R[i]] = L[i];
    }
};`,
      python: `class ListNode:
    def __init__(self, val: int = 0, nxt: "ListNode | None" = None):
        self.val = val
        self.next = nxt

def reverse_list(head: ListNode | None) -> ListNode | None:
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

class ArrayDLL:
    """Array-indexed Doubly Linked List for O(1) deletion in CP."""
    def __init__(self, n: int):
        self.L = [i - 1 for i in range(n + 2)]
        self.R = [i + 1 for i in range(n + 2)]

    def erase(self, i: int) -> None:
        self.R[self.L[i]] = self.R[i]
        self.L[self.R[i]] = self.L[i]`
    },
    references: [
      { topicId: 'hashing-hash-tables', label: 'Hashing & Hash Tables', reason: 'Combine DLL + Hash Map to build an O(1) LRU Cache.' },
      { topicId: 'pattern-two-pointers', label: 'Two Pointers Pattern', reason: 'Fast & Slow pointer cycle detection and midpoint finding.' }
    ],
    problems: [
      {
        id: 'atc-abc237-d',
        title: 'LR insertion',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc237/tasks/abc237_d',
        rating: 'ABC-D',
        subtopic: 'Doubly Linked List / Deque',
        hint: 'Insert i to the left or right of i-1 using array-based L[]/R[] pointers or by building in reverse with a deque.'
      },
      {
        id: 'atc-abc344-e',
        title: 'Insert or Erase',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc344/tasks/abc344_e',
        rating: 'ABC-E',
        subtopic: 'Hash Map + Doubly Linked List',
        hint: 'Map each value to its prev and next values for O(1) insert-after and erase.'
      },
      {
        id: 'cf-1154e',
        title: 'Two Teams',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1154/E',
        rating: '1800',
        subtopic: 'Array-Simulated DLL + Greedy',
        hint: 'Process students from highest skill to lowest; erase k left and k right surviving neighbors in O(1) each via L[] and R[].'
      }
    ]
  },
  {
    id: 'stacks-queues',
    section: 'ds-algo',
    category: 'Linear Data Structures',
    title: 'Stacks, Queues & Deques',
    tagline: 'LIFO/FIFO semantics, circular buffers, Min-Stack, Queue via 2 Stacks, and monotonic foundations.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'A Stack enforces Last-In, First-Out (LIFO) order — ideal for matching nested structures (parentheses, HTML tags), expression evaluation, iterative DFS, and tracking the "most recent unresolved element".',
      'A Queue enforces First-In, First-Out (FIFO) order — the backbone of Breadth-First Search (BFS), level-order traversals, and task scheduling.',
      'A Deque (Double-Ended Queue) supports O(1) push and pop from BOTH front and back. It powers 0-1 BFS (push 0-weight edges to front, 1-weight to back) and Monotonic Deques for O(N) sliding window min/max.'
    ],
    whenToUse: [
      'Stack: Bracket matching, RPN/infix expression parsing, undo operations, Next Greater Element (Monotonic Stack).',
      'Queue: Shortest path in unweighted graphs (BFS), streaming buffers, round-robin simulation.',
      'Deque: Sliding window maximum/minimum, 0-1 BFS, palindrome checking.'
    ],
    commonPitfalls: [
      'Calling top()/front()/pop() on an empty stack or queue causes Undefined Behavior in C++ — ALWAYS check !st.empty().',
      'Using Python list.pop(0) as a queue is O(N) per pop! Always use collections.deque.popleft() for O(1).',
      'In C++, std::stack and std::queue default to std::deque internally; for ultra-fast CP stacks, std::vector with push_back/pop_back has better cache locality.'
    ],
    subConcepts: [
      {
        title: 'Min-Stack / Max-Stack in O(1)',
        summary: 'Support push, pop, top, and getMin() all in O(1) worst-case time.',
        details: [
          'Store pairs (value, current_min_so_far) on the stack.',
          'When pushing x, push (x, min(x, stack.top().second)).',
          'Popping automatically restores the previous minimum without any extra search!'
        ]
      },
      {
        title: 'Queue Using Two Stacks (Amortized O(1)) — Generalized Min-Queue!',
        summary: 'Turns ANY associative operation (min, max, GCD, AND, OR) into an O(1) sliding window queue.',
        details: [
          'Maintain two stacks: inStack (for push) and outStack (for pop).',
          'When outStack is empty and a pop is requested, transfer all elements from inStack to outStack (reversing their order). Each element is moved at most once -> amortized O(1).',
          'CP Superpower: If each stack stores prefix aggregates (e.g. GCD), the aggregate of the whole queue is combine(inStack.agg(), outStack.agg()) in O(1) — works for GCD where inverse doesn\'t exist!'
        ],
        keyTakeaway: 'Two-Stack Queue supports O(1) sliding window GCD/OR/AND/min/max where standard removal is impossible!'
      },
      {
        title: 'Circular Array Queue',
        summary: 'Fixed-capacity O(1) queue using modular wrap-around.',
        details: [
          'Maintain head, tail, size, and capacity CAP.',
          'Enqueue: buf[tail] = x; tail = (tail + 1) % CAP; size++.',
          'Dequeue: head = (head + 1) % CAP; size--.'
        ]
      }
    ],
    complexities: [
      { operation: 'Stack push / pop / top', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Queue enqueue / dequeue', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Deque push/pop front & back', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Two-Stack Aggregated Queue', average: 'O(1) amort.', worst: 'O(N) single', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Balanced Brackets & Two-Stack GCD Queue',
    pseudocode: `// Balanced Brackets Check
function isValidBrackets(s):
    st = empty stack
    for ch in s:
        if ch in "([{": st.push(ch)
        else:
            if st.empty() or not matches(st.top(), ch): return false
            st.pop()
    return st.empty()`,
    example: {
      title: 'Evaluating Balanced Parentheses on "({[]})"',
      problemStatement: 'Verify whether the bracket string "({[]})" is validly nested.',
      input: 's = "({[]})"',
      output: 'true',
      steps: [
        'Read \'(\': push -> stack = [\'(\']',
        'Read \'{\': push -> stack = [\'(\', \'{\']',
        'Read \'[\': push -> stack = [\'(\', \'{\', \'[\']',
        'Read \']\': matches top \'[\', pop -> stack = [\'(\', \'{\']',
        'Read \'}\': matches top \'{\', pop -> stack = [\'(\']',
        'Read \')\': matches top \'(\', pop -> stack = []',
        'End of string & stack empty -> return true.'
      ],
      explanation: 'The most recently opened bracket must be the very first one closed, which is the exact definition of LIFO.'
    },
    code: {
      title: 'Min-Stack & Two-Stack Aggregate Queue (Works for Min, Max, GCD)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Min-Stack: O(1) push, pop, getMin
struct MinStack {
    vector<pair<int, int>> st; // {val, minSoFar}
    void push(int x) {
        int curMin = st.empty() ? x : min(x, st.back().second);
        st.push_back({x, curMin});
    }
    void pop() { st.pop_back(); }
    int top() const { return st.back().first; }
    int getMin() const { return st.back().second; }
};

// Two-Stack Queue supporting O(1) amortized range GCD
struct GcdQueue {
    vector<pair<long long, long long>> s1, s2; // {val, aggGcd}
    void push(long long x) {
        long long g = s1.empty() ? x : std::gcd(x, s1.back().second);
        s1.push_back({x, g});
    }
    void pour() {
        if (s2.empty()) {
            while (!s1.empty()) {
                long long x = s1.back().first; s1.pop_back();
                long long g = s2.empty() ? x : std::gcd(x, s2.back().second);
                s2.push_back({x, g});
            }
        }
    }
    void pop() { pour(); s2.pop_back(); }
    long long queryGcd() const {
        if (s1.empty()) return s2.back().second;
        if (s2.empty()) return s1.back().second;
        return std::gcd(s1.back().second, s2.back().second);
    }
};`,
      python: `import math

class MinStack:
    def __init__(self) -> None:
        self.st: list[tuple[int, int]] = []

    def push(self, x: int) -> None:
        cur_min = x if not self.st else min(x, self.st[-1][1])
        self.st.append((x, cur_min))

    def pop(self) -> None:
        self.st.pop()

    def top(self) -> int:
        return self.st[-1][0]

    def get_min(self) -> int:
        return self.st[-1][1]

class GcdQueue:
    """Two-stack queue supporting amortized O(1) push, pop, and window GCD."""
    def __init__(self) -> None:
        self.s1: list[tuple[int, int]] = []
        self.s2: list[tuple[int, int]] = []

    def push(self, x: int) -> None:
        g = x if not self.s1 else math.gcd(x, self.s1[-1][1])
        self.s1.append((x, g))

    def _pour(self) -> None:
        if not self.s2:
            while self.s1:
                x, _ = self.s1.pop()
                g = x if not self.s2 else math.gcd(x, self.s2[-1][1])
                self.s2.append((x, g))

    def pop(self) -> None:
        self._pour()
        self.s2.pop()

    def query_gcd(self) -> int:
        if not self.s1:
            return self.s2[-1][1]
        if not self.s2:
            return self.s1[-1][1]
        return math.gcd(self.s1[-1][1], self.s2[-1][1])`
    },
    references: [
      { topicId: 'pattern-monotonic-stack-queue', label: 'Monotonic Stack & Queue Pattern', reason: 'Extends stacks and deques to solve Next Greater Element and Sliding Window Max in O(N).' },
      { topicId: 'graph-representations-traversals', label: 'Graph Traversals (BFS & DFS)', reason: 'Queues power BFS; deques power 0-1 BFS; stacks power iterative DFS.' }
    ],
    problems: [
      {
        id: 'cf-5c',
        title: 'Longest Regular Bracket Sequence',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/5/C',
        rating: '1900',
        subtopic: 'Stack Bracket Matching',
        hint: 'Store indices on the stack, initialized with -1 as the base sentinel.'
      },
      {
        id: 'cf-343b',
        title: 'Alternating Current',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/343/B',
        rating: '1600',
        subtopic: 'Stack Cancellation',
        hint: 'Adjacent equal characters cancel out; simulate with a stack and check if empty at the end.'
      },
      {
        id: 'cc-compiler',
        title: 'Compilers and parsers',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/COMPILER',
        rating: '1400',
        subtopic: 'Longest Valid Prefix with Stack/Balance',
        hint: 'Track balance of < and >; whenever balance hits 0, update longest valid prefix; stop if balance < 0.'
      }
    ]
  }
];
