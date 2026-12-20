import { Topic } from '../../types/content';

export const foundationsTopics: Topic[] = [
  {
    id: 'asymptotic-analysis',
    section: 'ds-algo',
    category: 'Foundations & Complexity',
    title: 'Asymptotic Analysis & Complexity',
    tagline: 'Big-O, Omega, Theta, Amortized Analysis, Master Theorem, and mapping CP constraints to algorithms.',
    difficulty: 'Beginner',
    interviewFrequency: 'Very High',
    overview: [
      'Asymptotic analysis measures how an algorithm\'s running time and memory usage scale as input size N grows toward infinity, abstracting away hardware clock speeds, compiler flags, and constant factors.',
      'In both technical interviews and competitive programming, complexity analysis is your compass: before writing a single line of code, reading N <= 2 * 10^5 immediately tells you O(N^2) will Time Limit Exceed (TLE), whereas O(N log N) or O(N) will pass comfortably within 1–2 seconds (roughly 10^8 simple CPU operations per second in C++).',
      'Beyond worst-case Big-O, true mastery requires understanding Tight Bounds (Theta), Lower Bounds (Omega), Amortized Complexity (why std::vector::push_back is O(1) amortized despite O(N) reallocations), and solving recurrence relations via the Master Theorem and Recursion Trees.'
    ],
    whenToUse: [
      'Always before coding: map N from constraints to target complexity (N <= 20 -> O(2^N), N <= 500 -> O(N^3), N <= 5000 -> O(N^2), N <= 2*10^5 -> O(N log N), N <= 10^7 -> O(N), N <= 10^18 -> O(log N) or O(1)).',
      'When analyzing recursive Divide & Conquer algorithms using the Master Theorem.',
      'When justifying why data structures with occasional expensive operations (dynamic arrays, splay trees, monotonic stacks, DSU) are fast in total across M operations.'
    ],
    commonPitfalls: [
      'Confusing Big-O (upper bound) with worst-case input: an algorithm can have an O(N^2) upper bound on best-case too; specify BOTH the case (worst/average/best) and the bound.',
      'Forgetting hidden factors: std::string concatenation in a loop can be O(N^2) in Python/Java if immutable strings are copied; sorting N strings of length L is O(N L log N), not O(N log N).',
      'Ignoring space complexity of recursion: a recursive DFS of depth N uses O(N) call-stack space even with no auxiliary arrays.',
      'Ignoring constant factors in CP: O(N log^2 N) with heavy STL maps can TLE at N = 2*10^5 while a cache-friendly O(N sqrt(N)) bitset or array solution passes.'
    ],
    subConcepts: [
      {
        title: 'Big-O (O), Big-Omega (Ω), and Big-Theta (Θ)',
        summary: 'Formal asymptotic bounds describing upper, lower, and tight growth rates.',
        details: [
          'f(n) = O(g(n)) if there exist constants c > 0 and n0 >= 0 such that 0 <= f(n) <= c * g(n) for all n >= n0 (asymptotic upper bound).',
          'f(n) = Ω(g(n)) if 0 <= c * g(n) <= f(n) for all n >= n0 (asymptotic lower bound).',
          'f(n) = Θ(g(n)) iff f(n) = O(g(n)) AND f(n) = Ω(g(n)) (asymptotically tight bound).',
          'Little-o (o) and Little-omega (ω) denote strictly looser upper/lower bounds where lim f(n)/g(n) = 0 or ∞.'
        ],
        keyTakeaway: 'In interviews, when people say "Big-O" they usually mean tight worst-case Θ, but knowing the exact distinction shows deep CS rigor.'
      },
      {
        title: 'Amortized Analysis (Aggregate, Accounting, Potential)',
        summary: 'Proving average cost per operation over ANY worst-case sequence of operations (no probability involved).',
        details: [
          'Aggregate Method: Sum total cost of N operations and divide by N. Example: doubling a dynamic array of size 1->2->4->...->N costs 1+2+4+...+N < 2N copies, so N pushes cost < 3N total -> O(1) amortized.',
          'Accounting (Banker\'s) Method: Overcharge cheap operations and store "credits" on elements to pay for expensive operations later (e.g., charge 3 credits per push_back: 1 for insert, 2 saved for future copy).',
          'Potential Method: Define a potential function Φ(D) >= 0 on data structure state. Amortized cost c_i_hat = c_i + Φ(D_i) - Φ(D_{i-1}). Used to prove Fibonacci Heap and Splay Tree bounds.'
        ],
        keyTakeaway: 'Amortized O(1) is a worst-case guarantee over a sequence — NOT expected/average-case over random inputs.'
      },
      {
        title: 'Master Theorem & Recurrence Relations',
        summary: 'Solving T(n) = a * T(n / b) + f(n) for Divide & Conquer algorithms.',
        details: [
          'Let c_crit = log_b(a). Compare f(n) against n^(c_crit):',
          'Case 1 (Leaves dominate): f(n) = O(n^(c_crit - ε)) for ε > 0 => T(n) = Θ(n^(c_crit)). Example: T(n) = 4T(n/2) + n => Θ(n^2).',
          'Case 2 (Balanced across levels): f(n) = Θ(n^(c_crit) * log^k n) => T(n) = Θ(n^(c_crit) * log^(k+1) n). Example: Merge Sort T(n) = 2T(n/2) + n => Θ(n log n).',
          'Case 3 (Root dominates): f(n) = Ω(n^(c_crit + ε)) and a*f(n/b) <= k*f(n) for k < 1 => T(n) = Θ(f(n)).',
          'Note: Recurrences like T(n) = T(n-1) + n solve via summation (n(n+1)/2 = Θ(n^2)), not Master Theorem.'
        ]
      },
      {
        title: 'CP Constraints to Complexity Cheat Sheet',
        summary: 'Translating judge limits (1–2s, ~10^8 ops/sec in C++) directly into algorithm families.',
        details: [
          'N <= 10: O(N!) — Permutations, brute-force backtracking.',
          'N <= 20–22: O(2^N * N) — Bitmask DP, subset enumeration.',
          'N <= 40: O(2^(N/2)) — Meet in the Middle.',
          'N <= 100–500: O(N^3) — Floyd-Warshall, Matrix Exponentiation, Interval DP.',
          'N <= 2,000–5,000: O(N^2) — 2D DP, all-pairs checks.',
          'N <= 10^5–5*10^5: O(N log N) or O(N sqrt(N)) — Sorting, Segment Trees, Binary Search, Mo\'s Algorithm.',
          'N <= 10^7: O(N) — Linear scan, Two Pointers, Linear Sieve.',
          'N <= 10^18: O(log N) or O(1) — Binary Search, Binary Exponentiation, Math formulas.'
        ]
      }
    ],
    complexities: [
      { operation: 'Constant (Array index, Hash avg)', average: 'O(1)', worst: 'O(1)', space: 'O(1)', notes: 'Independent of N' },
      { operation: 'Logarithmic (Binary Search)', average: 'O(log N)', worst: 'O(log N)', space: 'O(1)', notes: 'Halves search space each step' },
      { operation: 'Linear (Two Pointers, BFS/DFS)', average: 'O(N)', worst: 'O(N)', space: 'O(N)', notes: 'Touches each element O(1) times' },
      { operation: 'Linearithmic (Merge/Heap Sort)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)', notes: 'Comparison sort lower bound Ω(N log N)' },
      { operation: 'Quadratic (Nested Loops, Bubble)', average: 'O(N^2)', worst: 'O(N^2)', space: 'O(1)', notes: 'Feasible up to N ≈ 5000' },
      { operation: 'Exponential (Subsets / Bitmask)', average: 'O(2^N)', worst: 'O(2^N)', space: 'O(2^N)', notes: 'Feasible up to N ≈ 20-22' }
    ],
    pseudocodeTitle: 'Amortized Dynamic Array Push & Harmonic Series Loop Analysis',
    pseudocode: `// Example 1: Dynamic Array Doubling (Amortized O(1))
function push(arr, x):
    if arr.size == arr.capacity:
        new_cap = max(1, arr.capacity * 2)
        new_buf = allocate(new_cap)
        copy arr[0..size-1] to new_buf   // Costs O(size), happens only at powers of 2
        arr.buf = new_buf
        arr.capacity = new_cap
    arr.buf[arr.size] = x
    arr.size += 1

// Example 2: Harmonic Series Loop -> Looks O(N^2), actually O(N log N)!
for i = 1 to N:
    for j = i to N step i:               // Executes floor(N / i) times
        process(i, j)
// Total work = N * (1 + 1/2 + 1/3 + ... + 1/N) = N * H_N = Θ(N log N)`,
    example: {
      title: 'Analyzing the Harmonic Series Sieve Loop',
      problemStatement: 'Determine the exact asymptotic time complexity of iterating over all multiples j of i for every 1 <= i <= N.',
      input: 'N = 8',
      output: 'Total inner iterations = 20 (scales as N * ln(N))',
      steps: [
        'i = 1: j visits 1, 2, 3, 4, 5, 6, 7, 8 (8 steps)',
        'i = 2: j visits 2, 4, 6, 8 (4 steps)',
        'i = 3: j visits 3, 6 (2 steps)',
        'i = 4: j visits 4, 8 (2 steps)',
        'i = 5, 6, 7, 8: j visits i once each (1 + 1 + 1 + 1 = 4 steps)',
        'Sum = 8 + 4 + 2 + 2 + 4 = 20. In general: sum_{i=1}^N floor(N/i) ≈ N * (ln N + γ) = Θ(N log N).'
      ],
      explanation: 'Even though there are two nested loops up to N, the step size grows proportionally to i. Recognizing harmonic sums is crucial in number theory and divisor DP problems.'
    },
    code: {
      title: 'Benchmarking Harmonic Loop & Fast I/O Template',
      description: 'In CP, fast I/O prevents hidden constant-factor TLEs on 10^6-line inputs.',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// Counts number of divisors for every number 1..N in O(N log N)
vector<int> countDivisors(int n) {
    vector<int> divCount(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        for (int j = i; j <= n; j += i) {
            divCount[j]++;
        }
    }
    return divCount;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n = 100000;
    auto d = countDivisors(n);
    cout << "Divisors of " << n << ": " << d[n] << "\\n";
    return 0;
}`,
      python: `import sys

def count_divisors(n: int) -> list[int]:
    """Counts divisors for all 1..n in O(N log N) via harmonic series."""
    div_count = [0] * (n + 1)
    for i in range(1, n + 1):
        for j in range(i, n + 1, i):
            div_count[j] += 1
    return div_count

def main() -> None:
    # Fast input in Python for CP
    data = sys.stdin.read().split()
    n = int(data[0]) if data else 100000
    d = count_divisors(n)
    sys.stdout.write(f"Divisors of {n}: {d[n]}\\n")

if __name__ == "__main__":
    main()`
    },
    references: [
      { topicId: 'math-number-theory', label: 'Math & Number Theory', reason: 'Harmonic series and prime sieve complexities build directly on asymptotic analysis.' },
      { topicId: 'sorting-searching', label: 'Sorting & Searching', reason: 'Master Theorem directly proves Merge Sort and Binary Search bounds.' }
    ],
    problems: [
      {
        id: 'cf-1a',
        title: 'Theatre Square',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1/A',
        rating: '1000',
        subtopic: 'O(1) Math & Integer Overflow',
        hint: 'Avoid O(N) loops when constraints are 10^9; use ceiling division with 64-bit integers.'
      },
      {
        id: 'atc-abc172-d',
        title: 'Sum of Divisors',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc172/tasks/abc172_d',
        rating: 'ABC-D',
        subtopic: 'Harmonic Series O(N log N) vs O(N)',
        hint: 'Swap the order of summation to compute sum_{k=1}^N k * f(k) in O(N) time.'
      },
      {
        id: 'cc-flow007',
        title: 'Reverse The Number',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/FLOW007',
        rating: 'Beginner',
        subtopic: 'O(log10 N) Digit Loop',
        hint: 'Each division by 10 reduces N by a factor of 10, giving O(log N) complexity.'
      }
    ]
  },
  {
    id: 'bit-manipulation',
    section: 'ds-algo',
    category: 'Foundations & Complexity',
    title: 'Bit Manipulation & Bitmasks',
    tagline: 'Binary representation, 2\'s complement, bitwise tricks, submask enumeration, and bitset speedups.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'Every integer in a computer is stored as a fixed-width sequence of bits (32-bit or 64-bit in two\'s complement). Bitwise operators (&, |, ^, ~, <<, >>) operate on all bits simultaneously in a single CPU clock cycle.',
      'Bitmasks let you encode any subset of up to 20–64 elements inside a single integer. Set union becomes a | b, intersection becomes a & b, symmetric difference becomes a ^ b, and membership testing becomes (mask >> i) & 1.',
      'In competitive programming, bitwise properties (especially XOR\'s self-inverse property x ^ x = 0 and bit independence) unlock O(N) solutions to problems that look quadratic, while C++ std::bitset gives a 64x constant-factor speedup turning O(N^2) into O(N^2 / 64).'
    ],
    whenToUse: [
      'Representing subsets of size N <= 22 in Bitmask DP or brute-force subset iteration.',
      'Problems involving XOR, AND, or OR queries (bits are independent across bit positions!).',
      'Fast parity checks, power-of-two checks, lowest set bit extraction (Fenwick Trees use x & -x).',
      'Speeding up boolean DP / reachability by 64x using C++ std::bitset.'
    ],
    commonPitfalls: [
      'Operator precedence bug: == and != bind TIGHTER than &, |, ^! Always write ((x & 1) == 0), NEVER (x & 1 == 0).',
      '32-bit shift overflow in C++: (1 << 31) is Undefined Behavior for signed int; ALWAYS use (1LL << k) or (1ULL << k) for shifts >= 31.',
      'Right-shifting negative signed integers is implementation-defined in older C++ standards; use unsigned types for logical shifts.',
      'In Python, integers have arbitrary precision, so ~x is -(x+1) without a fixed bit width — apply an explicit mask like (~x) & ((1 << 32) - 1) when emulating 32-bit ops.'
    ],
    subConcepts: [
      {
        title: 'Two\'s Complement & Core Bit Tricks',
        summary: 'How negative numbers work and the essential O(1) bit formulas.',
        details: [
          'Two\'s complement: -x = (~x) + 1. This is why x & (-x) isolates the Lowest Set Bit (LSB).',
          'Clear lowest set bit (Brian Kernighan): x & (x - 1). Repeating until x == 0 counts set bits in O(popcount).',
          'Power of two test (for x > 0): (x & (x - 1)) == 0.',
          'Check k-th bit: (x >> k) & 1. Set: x | (1LL << k). Clear: x & ~(1LL << k). Toggle: x ^ (1LL << k).',
          'Built-in GCC intrinsics: __builtin_popcountll(x), __builtin_clzll(x) (leading zeros), __builtin_ctzll(x) (trailing zeros). Note: clz/ctz are UB for x == 0!'
        ]
      },
      {
        title: 'XOR Algebraic Properties',
        summary: 'XOR forms an Abelian group over integers where every element is its own inverse.',
        details: [
          'a ^ a = 0, a ^ 0 = a, commutative and associative.',
          'Prefix XOR: XOR of subarray [L, R] = pref[R+1] ^ pref[L].',
          'XOR of 0..n follows a period-4 pattern: n%4==0 -> n, 1 -> 1, 2 -> n+1, 3 -> 0.',
          'Linear Basis (XOR Basis): any set of numbers can be reduced to at most 60 basis vectors (Gaussian elimination over GF(2)) to find max subset XOR in O(60).'
        ]
      },
      {
        title: 'Submask Enumeration in O(3^N)',
        summary: 'Iterating over all submasks of all masks of length N takes 3^N total iterations, not 4^N.',
        details: [
          'For a fixed mask m, iterate submasks via: for (int s = m; s > 0; s = (s - 1) & m).',
          'Why O(3^N)? For each of the N bit positions, there are 3 valid states: (0 in m, 0 in s), (1 in m, 0 in s), or (1 in m, 1 in s). By the binomial theorem, sum_{k=0}^N C(N, k) * 2^k = 3^N.',
          'Critical for partition Bitmask DP up to N = 15 (3^15 ≈ 1.4 * 10^7).'
        ]
      },
      {
        title: 'Bit Independence & C++ std::bitset',
        summary: 'Decomposing bitwise problems bit-by-bit and word-level parallelism.',
        details: [
          'For sums of pairwise XOR/AND/OR: process each bit b in 0..30 independently. If c1 numbers have bit b set and c0 have bit b unset, bit b contributes c1 * c0 * (1 << b) to total pairwise XOR sum.',
          'std::bitset<MAXN> packs 64 booleans per 64-bit word, enabling O(N / 64) bitwise shifts and ORs — classic for Subset Sum DP with sum up to 10^6.'
        ]
      }
    ],
    complexities: [
      { operation: 'Single bitwise op (&, |, ^, <<, >>)', average: 'O(1)', worst: 'O(1)', space: 'O(1)' },
      { operation: 'Count set bits (Kernighan / popcount)', average: 'O(popcount) / O(1)', worst: 'O(log X)', space: 'O(1)' },
      { operation: 'Iterate all subsets of N elements', average: 'O(2^N)', worst: 'O(2^N)', space: 'O(1)' },
      { operation: 'Iterate all submasks of all masks', average: 'O(3^N)', worst: 'O(3^N)', space: 'O(1)' },
      { operation: 'XOR Linear Basis insert / max query', average: 'O(log MAXV)', worst: 'O(60)', space: 'O(60)' }
    ],
    pseudocodeTitle: 'Submask Enumeration & Pairwise XOR Sum via Bit Independence',
    pseudocode: `// 1. Enumerate all non-empty submasks of mask
sub = mask
while sub > 0:
    process(sub)
    sub = (sub - 1) & mask

// 2. Sum of (A[i] XOR A[j]) for all 0 <= i < j < N in O(N * 30)
total = 0
for b = 0 to 29:
    ones = count of elements in A where ((x >> b) & 1) == 1
    zeros = N - ones
    total += ones * zeros * (1 << b)
return total`,
    example: {
      title: 'Submask Enumeration for mask = 13 (binary 1101)',
      problemStatement: 'Generate all non-empty submasks of binary 1101 without visiting invalid masks.',
      input: 'mask = 13 (1101_2)',
      output: '1101 (13), 1100 (12), 1001 (9), 1000 (8), 0101 (5), 0100 (4), 0001 (1)',
      steps: [
        'Start s = 1101 (13).',
        's - 1 = 1100; 1100 & 1101 = 1100 (12).',
        's - 1 = 1011; 1011 & 1101 = 1001 (9) — skips 1011 and 1010 automatically!',
        's - 1 = 1000; 1000 & 1101 = 1000 (8).',
        's - 1 = 0111; 0111 & 1101 = 0101 (5).',
        's - 1 = 0100; 0100 & 1101 = 0100 (4).',
        's - 1 = 0011; 0011 & 1101 = 0001 (1).',
        's - 1 = 0000; loop terminates.'
      ],
      explanation: 'Subtracting 1 flips the lowest set bit to 0 and all lower bits to 1. AND-ing with mask drops any 1-bits that were not present in mask, landing directly on the next smaller valid submask in descending order.'
    },
    code: {
      title: 'Pairwise XOR Sum & XOR Linear Basis (Max Subset XOR)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

// O(N * 30) Pairwise XOR sum
long long pairwiseXorSum(const vector<int>& a) {
    long long ans = 0;
    int n = a.size();
    for (int b = 0; b < 30; ++b) {
        long long ones = 0;
        for (int x : a) if ((x >> b) & 1) ones++;
        long long zeros = n - ones;
        ans += ones * zeros * (1LL << b);
    }
    return ans;
}

// XOR Linear Basis: find maximum XOR of any subset in O(N * 60)
struct XorBasis {
    long long basis[60] = {};
    void insert(long long x) {
        for (int b = 59; b >= 0; --b) {
            if (!((x >> b) & 1)) continue;
            if (!basis[b]) { basis[b] = x; return; }
            x ^= basis[b];
        }
    }
    long long maxXor() const {
        long long res = 0;
        for (int b = 59; b >= 0; --b)
            res = max(res, res ^ basis[b]);
        return res;
    }
};`,
      python: `def pairwise_xor_sum(arr: list[int]) -> int:
    """Computes sum of (arr[i] ^ arr[j]) for all i < j in O(N * 30)."""
    n = len(arr)
    ans = 0
    for b in range(30):
        ones = sum(1 for x in arr if (x >> b) & 1)
        zeros = n - ones
        ans += ones * zeros * (1 << b)
    return ans

class XorBasis:
    """Gaussian elimination over GF(2) for maximum subset XOR."""
    def __init__(self, bits: int = 60):
        self.bits = bits
        self.basis = [0] * bits

    def insert(self, x: int) -> None:
        for b in range(self.bits - 1, -1, -1):
            if not ((x >> b) & 1):
                continue
            if self.basis[b] == 0:
                self.basis[b] = x
                return
            x ^= self.basis[b]

    def max_xor(self) -> int:
        res = 0
        for b in range(self.bits - 1, -1, -1):
            if (res ^ self.basis[b]) > res:
                res ^= self.basis[b]
        return res`
    },
    references: [
      { topicId: 'fenwick-tree', label: 'Fenwick Tree (BIT)', reason: 'Uses x & -x (lowest set bit) for O(log N) prefix queries.' },
      { topicId: 'pattern-dp-bitmask-digit', label: 'Bitmask & Digit DP Pattern', reason: 'Applies bitmasks and O(3^N) submask enumeration to DP states.' }
    ],
    problems: [
      {
        id: 'cf-1097b',
        title: 'Petr and a Combination Lock',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/1097/B',
        rating: '1200',
        subtopic: 'Bitmask Subset Enumeration',
        hint: 'N <= 15: iterate mask from 0 to (1 << N) - 1, where bit i decides clockwise (+) or counter-clockwise (-).'
      },
      {
        id: 'atc-abc147-d',
        title: 'Xor Sum 4',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc147/tasks/abc147_d',
        rating: 'ABC-D',
        subtopic: 'Bit Independence',
        hint: 'Compute each bit\'s contribution independently modulo 10^9 + 7 using ones * zeros * 2^b.'
      },
      {
        id: 'cc-xorsub',
        title: 'XOR with Subset',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/XORSUB',
        rating: '1600',
        subtopic: 'XOR Linear Basis',
        hint: 'Build an XOR basis of the array, then greedily maximize K ^ basis[b] from MSB to LSB.'
      }
    ]
  },
  {
    id: 'math-number-theory',
    section: 'ds-algo',
    category: 'Foundations & Complexity',
    title: 'Mathematics & Number Theory',
    tagline: 'GCD, Extended Euclid, Modular Arithmetic, Binary Exponentiation, Sieve, Combinatorics, CRT & PIE.',
    difficulty: 'Intermediate',
    interviewFrequency: 'High',
    overview: [
      'Number theory underpins cryptography, hashing, randomized algorithms, and a huge fraction of Codeforces Div.2 B–D and AtCoder ABC C–F problems.',
      'Modular arithmetic allows exact arithmetic on astronomical counts (like 10^100000 ways) by working modulo a prime M = 10^9 + 7 or 998244353. Addition, subtraction, and multiplication preserve congruence, while division requires multiplying by the Modular Multiplicative Inverse.',
      'Prime sieves (Eratosthenes & Linear Sieve) precompute primality and Smallest Prime Factor (SPF) up to 10^7, allowing O(log X) prime factorization per query.'
    ],
    whenToUse: [
      'Any problem asking for "answer modulo 10^9 + 7" or "998244353".',
      'Counting subsets, arrangements, paths, or distributions (Combinatorics nCr, Stars & Bars, Catalan numbers).',
      'Divisibility, coprimality, periodic cycles, or linear Diophantine equations ax + by = c.'
    ],
    commonPitfalls: [
      'Negative modulo in C++: (-3) % 5 == -3 in C++! Always normalize subtraction via ((a - b) % MOD + MOD) % MOD.',
      'Multiplying two 64-bit numbers mod 10^18 overflows long long: use __int128 in C++ or binary multiplication.',
      'Using Fermat\'s Little Theorem a^(M-2) mod M when M is NOT prime: if M is composite (and gcd(a, M) = 1), you MUST use Extended Euclidean Algorithm or Euler\'s Totient.',
      'Recomputing nCr factorials inside loops instead of precomputing fact[] and invFact[] in O(N).'
    ],
    subConcepts: [
      {
        title: 'Euclidean & Extended Euclidean Algorithm',
        summary: 'Computes gcd(a, b) in O(log min(a, b)) and finds integer solutions to ax + by = gcd(a, b).',
        details: [
          'gcd(a, b) = gcd(b, a % b), base case gcd(a, 0) = a. lcm(a, b) = (a / gcd(a, b)) * b (divide first to avoid overflow!).',
          'Bézout\'s Identity: ax + by = c has integer solutions iff gcd(a, b) | c.',
          'Extended Euclid returns (g, x, y) such that ax + by = g. When g = 1, x mod b is the modular inverse of a mod b.'
        ]
      },
      {
        title: 'Binary Exponentiation & Modular Inverse',
        summary: 'Compute a^b mod M in O(log b) via repeated squaring.',
        details: [
          'Write b in binary: a^13 = a^8 * a^4 * a^1. Square base and halve exponent each iteration.',
          'Fermat\'s Little Theorem: For prime M and gcd(a, M) = 1, a^(M-1) ≡ 1 (mod M), so a^(-1) ≡ a^(M-2) (mod M).',
          'Matrix Exponentiation generalizes binary exponentiation to solve linear recurrences (like N-th Fibonacci for N = 10^18) in O(K^3 log N).'
        ]
      },
      {
        title: 'Sieve of Eratosthenes & SPF Factorization',
        summary: 'Find all primes up to N in O(N log log N) and factorize any x <= N in O(log x).',
        details: [
          'Mark multiples of each prime p starting from p * p (smaller multiples already marked by smaller primes).',
          'Store spf[i] = smallest prime factor of i. To factorize x, repeatedly divide x by spf[x] until x == 1 -> at most log2(x) steps!',
          'Segmented Sieve finds primes in range [L, R] where R <= 10^12 and R - L <= 10^6.'
        ]
      },
      {
        title: 'Combinatorics, Stars & Bars, and Inclusion-Exclusion (PIE)',
        summary: 'Counting with factorials, modular inverses, and overlapping sets.',
        details: [
          'Precompute fact[i] = i! mod M in O(N), compute invFact[N] = fact[N]^(M-2) mod M once, then invFact[i-1] = invFact[i] * i mod M in O(N) total (only ONE power call!).',
          'Stars & Bars: Number of non-negative integer solutions to x1 + x2 + ... + xk = N is C(N + k - 1, k - 1).',
          'Inclusion-Exclusion: |A1 U A2 U ... U Ak| = sum |Ai| - sum |Ai ∩ Aj| + sum |Ai ∩ Aj ∩ Al| - ...'
        ]
      }
    ],
    complexities: [
      { operation: 'GCD / Extended Euclid', average: 'O(log min(a,b))', worst: 'O(log min(a,b))', space: 'O(1)' },
      { operation: 'Binary Exponentiation', average: 'O(log b)', worst: 'O(log b)', space: 'O(1)' },
      { operation: 'Sieve of Eratosthenes', average: 'O(N log log N)', worst: 'O(N log log N)', space: 'O(N)' },
      { operation: 'Trial Division Factorization', average: 'O(sqrt(N))', worst: 'O(sqrt(N))', space: 'O(1)' },
      { operation: 'SPF Factorization (after Sieve)', average: 'O(log N)', worst: 'O(log N)', space: 'O(N)' },
      { operation: 'nCr Query (after O(N) precomp)', average: 'O(1)', worst: 'O(1)', space: 'O(N)' }
    ],
    pseudocodeTitle: 'Binary Exponentiation & O(N) Combinatorics Precomputation',
    pseudocode: `function modPow(base, exp, MOD):
    res = 1
    base = base % MOD
    while exp > 0:
        if exp is odd:
            res = (res * base) % MOD
        base = (base * base) % MOD
        exp = exp >> 1
    return res

function precomputeNCR(N, MOD):
    fact[0] = 1
    for i = 1 to N: fact[i] = fact[i-1] * i % MOD
    invFact[N] = modPow(fact[N], MOD - 2, MOD)
    for i = N down to 1: invFact[i-1] = invFact[i] * i % MOD`,
    example: {
      title: 'Computing 3^13 mod 1000000007 via Binary Exponentiation',
      problemStatement: 'Evaluate 3^13 mod 10^9 + 7 using O(log 13) multiplications.',
      input: 'base = 3, exp = 13 (binary 1101), MOD = 1000000007',
      output: '1594323',
      steps: [
        'Init res = 1, base = 3, exp = 13 (odd). res = 1 * 3 = 3; base = 9; exp = 6.',
        'exp = 6 (even). res stays 3; base = 81; exp = 3.',
        'exp = 3 (odd). res = 3 * 81 = 243; base = 6561; exp = 1.',
        'exp = 1 (odd). res = 243 * 6561 = 1594323; base = 6561^2 mod M; exp = 0.',
        'Loop ends. Return 1594323.'
      ],
      explanation: 'Instead of 13 multiplications, only 4 loop iterations are executed. For exp = 10^18, this takes at most 60 iterations!'
    },
    code: {
      title: 'Complete Number Theory Toolkit (ModPow, Sieve/SPF, nCr)',
      cpp: `#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1e9 + 7;

long long modPow(long long base, long long exp, long long mod = MOD) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (__int128)res * base % mod;
        base = (__int128)base * base % mod;
        exp >>= 1;
    }
    return res;
}

// Precompute nCr up to N in O(N)
struct Comb {
    vector<long long> fact, invFact;
    Comb(int n) : fact(n + 1), invFact(n + 1) {
        fact[0] = 1;
        for (int i = 1; i <= n; ++i) fact[i] = fact[i - 1] * i % MOD;
        invFact[n] = modPow(fact[n], MOD - 2);
        for (int i = n; i >= 1; --i) invFact[i - 1] = invFact[i] * i % MOD;
    }
    long long nCr(int n, int r) const {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
    }
};

// Smallest Prime Factor Sieve up to N
vector<int> buildSPF(int n) {
    vector<int> spf(n + 1);
    iota(spf.begin(), spf.end(), 0);
    for (int i = 2; 1LL * i * i <= n; ++i) {
        if (spf[i] == i) {
            for (int j = i * i; j <= n; j += i)
                if (spf[j] == j) spf[j] = i;
        }
    }
    return spf;
}`,
      python: `MOD = 10**9 + 7

def mod_pow(base: int, exp: int, mod: int = MOD) -> int:
    """Built-in pow(base, exp, mod) is implemented in C and uses binary exp."""
    return pow(base, exp, mod)

class Comb:
    """O(N) precomputation, O(1) nCr mod prime queries."""
    def __init__(self, n: int, mod: int = MOD):
        self.mod = mod
        self.fact = [1] * (n + 1)
        for i in range(1, n + 1):
            self.fact[i] = self.fact[i - 1] * i % mod
        self.inv_fact = [1] * (n + 1)
        self.inv_fact[n] = pow(self.fact[n], mod - 2, mod)
        for i in range(n, 0, -1):
            self.inv_fact[i - 1] = self.inv_fact[i] * i % mod

    def nCr(self, n: int, r: int) -> int:
        if r < 0 or r > n:
            return 0
        return self.fact[n] * self.inv_fact[r] % self.mod * self.inv_fact[n - r] % self.mod

def build_spf(n: int) -> list[int]:
    """Smallest Prime Factor sieve up to n in O(n log log n)."""
    spf = list(range(n + 1))
    i = 2
    while i * i <= n:
        if spf[i] == i:
            for j in range(i * i, n + 1, i):
                if spf[j] == j:
                    spf[j] = i
        i += 1
    return spf`
    },
    references: [
      { topicId: 'asymptotic-analysis', label: 'Asymptotic Analysis', reason: 'Harmonic series explains why the Sieve runs in O(N log log N).' },
      { topicId: 'pattern-dp-sos-optimization', label: 'Counting DP & Contribution Pattern', reason: 'Uses nCr and modular inverses for combinatorial DP.' }
    ],
    problems: [
      {
        id: 'cf-230b',
        title: 'T-primes',
        platform: 'Codeforces',
        url: 'https://codeforces.com/problemset/problem/230/B',
        rating: '1300',
        subtopic: 'Sieve of Eratosthenes',
        hint: 'A number has exactly 3 positive divisors iff it is the square of a prime.'
      },
      {
        id: 'atc-abc156-d',
        title: 'Bouquet',
        platform: 'AtCoder',
        url: 'https://atcoder.jp/contests/abc156/tasks/abc156_d',
        rating: 'ABC-D',
        subtopic: 'Binary Exponentiation & Modular Inverse',
        hint: 'Total non-empty subsets = 2^n - 1; subtract C(n, a) and C(n, b) where n <= 10^9 and a, b <= 2*10^5.'
      },
      {
        id: 'cc-fctrl2',
        title: 'Modular GCD',
        platform: 'CodeChef',
        url: 'https://www.codechef.com/problems/GCDMOD',
        rating: '1700',
        subtopic: 'GCD + Binary Exponentiation',
        hint: 'Use gcd(A^N + B^N, |A - B|): compute (A^N + B^N) mod |A - B| first!'
      }
    ]
  }
];
