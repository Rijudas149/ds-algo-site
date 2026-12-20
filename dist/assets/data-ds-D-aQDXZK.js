var e=[{id:`asymptotic-analysis`,section:`ds-algo`,category:`Foundations & Complexity`,title:`Asymptotic Analysis & Complexity`,tagline:`Big-O, Omega, Theta, Amortized Analysis, Master Theorem, and mapping CP constraints to algorithms.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`Asymptotic analysis measures how an algorithm's running time and memory usage scale as input size N grows toward infinity, abstracting away hardware clock speeds, compiler flags, and constant factors.`,`In both technical interviews and competitive programming, complexity analysis is your compass: before writing a single line of code, reading N <= 2 * 10^5 immediately tells you O(N^2) will Time Limit Exceed (TLE), whereas O(N log N) or O(N) will pass comfortably within 1–2 seconds (roughly 10^8 simple CPU operations per second in C++).`,`Beyond worst-case Big-O, true mastery requires understanding Tight Bounds (Theta), Lower Bounds (Omega), Amortized Complexity (why std::vector::push_back is O(1) amortized despite O(N) reallocations), and solving recurrence relations via the Master Theorem and Recursion Trees.`],whenToUse:[`Always before coding: map N from constraints to target complexity (N <= 20 -> O(2^N), N <= 500 -> O(N^3), N <= 5000 -> O(N^2), N <= 2*10^5 -> O(N log N), N <= 10^7 -> O(N), N <= 10^18 -> O(log N) or O(1)).`,`When analyzing recursive Divide & Conquer algorithms using the Master Theorem.`,`When justifying why data structures with occasional expensive operations (dynamic arrays, splay trees, monotonic stacks, DSU) are fast in total across M operations.`],commonPitfalls:[`Confusing Big-O (upper bound) with worst-case input: an algorithm can have an O(N^2) upper bound on best-case too; specify BOTH the case (worst/average/best) and the bound.`,`Forgetting hidden factors: std::string concatenation in a loop can be O(N^2) in Python/Java if immutable strings are copied; sorting N strings of length L is O(N L log N), not O(N log N).`,`Ignoring space complexity of recursion: a recursive DFS of depth N uses O(N) call-stack space even with no auxiliary arrays.`,`Ignoring constant factors in CP: O(N log^2 N) with heavy STL maps can TLE at N = 2*10^5 while a cache-friendly O(N sqrt(N)) bitset or array solution passes.`],subConcepts:[{title:`Big-O (O), Big-Omega (Ω), and Big-Theta (Θ)`,summary:`Formal asymptotic bounds describing upper, lower, and tight growth rates.`,details:[`f(n) = O(g(n)) if there exist constants c > 0 and n0 >= 0 such that 0 <= f(n) <= c * g(n) for all n >= n0 (asymptotic upper bound).`,`f(n) = Ω(g(n)) if 0 <= c * g(n) <= f(n) for all n >= n0 (asymptotic lower bound).`,`f(n) = Θ(g(n)) iff f(n) = O(g(n)) AND f(n) = Ω(g(n)) (asymptotically tight bound).`,`Little-o (o) and Little-omega (ω) denote strictly looser upper/lower bounds where lim f(n)/g(n) = 0 or ∞.`],keyTakeaway:`In interviews, when people say "Big-O" they usually mean tight worst-case Θ, but knowing the exact distinction shows deep CS rigor.`},{title:`Amortized Analysis (Aggregate, Accounting, Potential)`,summary:`Proving average cost per operation over ANY worst-case sequence of operations (no probability involved).`,details:[`Aggregate Method: Sum total cost of N operations and divide by N. Example: doubling a dynamic array of size 1->2->4->...->N costs 1+2+4+...+N < 2N copies, so N pushes cost < 3N total -> O(1) amortized.`,`Accounting (Banker's) Method: Overcharge cheap operations and store "credits" on elements to pay for expensive operations later (e.g., charge 3 credits per push_back: 1 for insert, 2 saved for future copy).`,`Potential Method: Define a potential function Φ(D) >= 0 on data structure state. Amortized cost c_i_hat = c_i + Φ(D_i) - Φ(D_{i-1}). Used to prove Fibonacci Heap and Splay Tree bounds.`],keyTakeaway:`Amortized O(1) is a worst-case guarantee over a sequence — NOT expected/average-case over random inputs.`},{title:`Master Theorem & Recurrence Relations`,summary:`Solving T(n) = a * T(n / b) + f(n) for Divide & Conquer algorithms.`,details:[`Let c_crit = log_b(a). Compare f(n) against n^(c_crit):`,`Case 1 (Leaves dominate): f(n) = O(n^(c_crit - ε)) for ε > 0 => T(n) = Θ(n^(c_crit)). Example: T(n) = 4T(n/2) + n => Θ(n^2).`,`Case 2 (Balanced across levels): f(n) = Θ(n^(c_crit) * log^k n) => T(n) = Θ(n^(c_crit) * log^(k+1) n). Example: Merge Sort T(n) = 2T(n/2) + n => Θ(n log n).`,`Case 3 (Root dominates): f(n) = Ω(n^(c_crit + ε)) and a*f(n/b) <= k*f(n) for k < 1 => T(n) = Θ(f(n)).`,`Note: Recurrences like T(n) = T(n-1) + n solve via summation (n(n+1)/2 = Θ(n^2)), not Master Theorem.`]},{title:`CP Constraints to Complexity Cheat Sheet`,summary:`Translating judge limits (1–2s, ~10^8 ops/sec in C++) directly into algorithm families.`,details:[`N <= 10: O(N!) — Permutations, brute-force backtracking.`,`N <= 20–22: O(2^N * N) — Bitmask DP, subset enumeration.`,`N <= 40: O(2^(N/2)) — Meet in the Middle.`,`N <= 100–500: O(N^3) — Floyd-Warshall, Matrix Exponentiation, Interval DP.`,`N <= 2,000–5,000: O(N^2) — 2D DP, all-pairs checks.`,`N <= 10^5–5*10^5: O(N log N) or O(N sqrt(N)) — Sorting, Segment Trees, Binary Search, Mo's Algorithm.`,`N <= 10^7: O(N) — Linear scan, Two Pointers, Linear Sieve.`,`N <= 10^18: O(log N) or O(1) — Binary Search, Binary Exponentiation, Math formulas.`]}],complexities:[{operation:`Constant (Array index, Hash avg)`,average:`O(1)`,worst:`O(1)`,space:`O(1)`,notes:`Independent of N`},{operation:`Logarithmic (Binary Search)`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`,notes:`Halves search space each step`},{operation:`Linear (Two Pointers, BFS/DFS)`,average:`O(N)`,worst:`O(N)`,space:`O(N)`,notes:`Touches each element O(1) times`},{operation:`Linearithmic (Merge/Heap Sort)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`,notes:`Comparison sort lower bound Ω(N log N)`},{operation:`Quadratic (Nested Loops, Bubble)`,average:`O(N^2)`,worst:`O(N^2)`,space:`O(1)`,notes:`Feasible up to N ≈ 5000`},{operation:`Exponential (Subsets / Bitmask)`,average:`O(2^N)`,worst:`O(2^N)`,space:`O(2^N)`,notes:`Feasible up to N ≈ 20-22`}],pseudocodeTitle:`Amortized Dynamic Array Push & Harmonic Series Loop Analysis`,pseudocode:`// Example 1: Dynamic Array Doubling (Amortized O(1))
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
// Total work = N * (1 + 1/2 + 1/3 + ... + 1/N) = N * H_N = Θ(N log N)`,example:{title:`Analyzing the Harmonic Series Sieve Loop`,problemStatement:`Determine the exact asymptotic time complexity of iterating over all multiples j of i for every 1 <= i <= N.`,input:`N = 8`,output:`Total inner iterations = 20 (scales as N * ln(N))`,steps:[`i = 1: j visits 1, 2, 3, 4, 5, 6, 7, 8 (8 steps)`,`i = 2: j visits 2, 4, 6, 8 (4 steps)`,`i = 3: j visits 3, 6 (2 steps)`,`i = 4: j visits 4, 8 (2 steps)`,`i = 5, 6, 7, 8: j visits i once each (1 + 1 + 1 + 1 = 4 steps)`,`Sum = 8 + 4 + 2 + 2 + 4 = 20. In general: sum_{i=1}^N floor(N/i) ≈ N * (ln N + γ) = Θ(N log N).`],explanation:`Even though there are two nested loops up to N, the step size grows proportionally to i. Recognizing harmonic sums is crucial in number theory and divisor DP problems.`},code:{title:`Benchmarking Harmonic Loop & Fast I/O Template`,description:`In CP, fast I/O prevents hidden constant-factor TLEs on 10^6-line inputs.`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import sys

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
    main()`},references:[{topicId:`math-number-theory`,label:`Math & Number Theory`,reason:`Harmonic series and prime sieve complexities build directly on asymptotic analysis.`},{topicId:`sorting-searching`,label:`Sorting & Searching`,reason:`Master Theorem directly proves Merge Sort and Binary Search bounds.`}],problems:[{id:`cf-1a`,title:`Theatre Square`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1/A`,rating:`1000`,subtopic:`O(1) Math & Integer Overflow`,hint:`Avoid O(N) loops when constraints are 10^9; use ceiling division with 64-bit integers.`},{id:`atc-abc172-d`,title:`Sum of Divisors`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc172/tasks/abc172_d`,rating:`ABC-D`,subtopic:`Harmonic Series O(N log N) vs O(N)`,hint:`Swap the order of summation to compute sum_{k=1}^N k * f(k) in O(N) time.`},{id:`cc-flow007`,title:`Reverse The Number`,platform:`CodeChef`,url:`https://www.codechef.com/problems/FLOW007`,rating:`Beginner`,subtopic:`O(log10 N) Digit Loop`,hint:`Each division by 10 reduces N by a factor of 10, giving O(log N) complexity.`}]},{id:`bit-manipulation`,section:`ds-algo`,category:`Foundations & Complexity`,title:`Bit Manipulation & Bitmasks`,tagline:`Binary representation, 2's complement, bitwise tricks, submask enumeration, and bitset speedups.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`Every integer in a computer is stored as a fixed-width sequence of bits (32-bit or 64-bit in two's complement). Bitwise operators (&, |, ^, ~, <<, >>) operate on all bits simultaneously in a single CPU clock cycle.`,`Bitmasks let you encode any subset of up to 20–64 elements inside a single integer. Set union becomes a | b, intersection becomes a & b, symmetric difference becomes a ^ b, and membership testing becomes (mask >> i) & 1.`,`In competitive programming, bitwise properties (especially XOR's self-inverse property x ^ x = 0 and bit independence) unlock O(N) solutions to problems that look quadratic, while C++ std::bitset gives a 64x constant-factor speedup turning O(N^2) into O(N^2 / 64).`],whenToUse:[`Representing subsets of size N <= 22 in Bitmask DP or brute-force subset iteration.`,`Problems involving XOR, AND, or OR queries (bits are independent across bit positions!).`,`Fast parity checks, power-of-two checks, lowest set bit extraction (Fenwick Trees use x & -x).`,`Speeding up boolean DP / reachability by 64x using C++ std::bitset.`],commonPitfalls:[`Operator precedence bug: == and != bind TIGHTER than &, |, ^! Always write ((x & 1) == 0), NEVER (x & 1 == 0).`,`32-bit shift overflow in C++: (1 << 31) is Undefined Behavior for signed int; ALWAYS use (1LL << k) or (1ULL << k) for shifts >= 31.`,`Right-shifting negative signed integers is implementation-defined in older C++ standards; use unsigned types for logical shifts.`,`In Python, integers have arbitrary precision, so ~x is -(x+1) without a fixed bit width — apply an explicit mask like (~x) & ((1 << 32) - 1) when emulating 32-bit ops.`],subConcepts:[{title:`Two's Complement & Core Bit Tricks`,summary:`How negative numbers work and the essential O(1) bit formulas.`,details:[`Two's complement: -x = (~x) + 1. This is why x & (-x) isolates the Lowest Set Bit (LSB).`,`Clear lowest set bit (Brian Kernighan): x & (x - 1). Repeating until x == 0 counts set bits in O(popcount).`,`Power of two test (for x > 0): (x & (x - 1)) == 0.`,`Check k-th bit: (x >> k) & 1. Set: x | (1LL << k). Clear: x & ~(1LL << k). Toggle: x ^ (1LL << k).`,`Built-in GCC intrinsics: __builtin_popcountll(x), __builtin_clzll(x) (leading zeros), __builtin_ctzll(x) (trailing zeros). Note: clz/ctz are UB for x == 0!`]},{title:`XOR Algebraic Properties`,summary:`XOR forms an Abelian group over integers where every element is its own inverse.`,details:[`a ^ a = 0, a ^ 0 = a, commutative and associative.`,`Prefix XOR: XOR of subarray [L, R] = pref[R+1] ^ pref[L].`,`XOR of 0..n follows a period-4 pattern: n%4==0 -> n, 1 -> 1, 2 -> n+1, 3 -> 0.`,`Linear Basis (XOR Basis): any set of numbers can be reduced to at most 60 basis vectors (Gaussian elimination over GF(2)) to find max subset XOR in O(60).`]},{title:`Submask Enumeration in O(3^N)`,summary:`Iterating over all submasks of all masks of length N takes 3^N total iterations, not 4^N.`,details:[`For a fixed mask m, iterate submasks via: for (int s = m; s > 0; s = (s - 1) & m).`,`Why O(3^N)? For each of the N bit positions, there are 3 valid states: (0 in m, 0 in s), (1 in m, 0 in s), or (1 in m, 1 in s). By the binomial theorem, sum_{k=0}^N C(N, k) * 2^k = 3^N.`,`Critical for partition Bitmask DP up to N = 15 (3^15 ≈ 1.4 * 10^7).`]},{title:`Bit Independence & C++ std::bitset`,summary:`Decomposing bitwise problems bit-by-bit and word-level parallelism.`,details:[`For sums of pairwise XOR/AND/OR: process each bit b in 0..30 independently. If c1 numbers have bit b set and c0 have bit b unset, bit b contributes c1 * c0 * (1 << b) to total pairwise XOR sum.`,`std::bitset<MAXN> packs 64 booleans per 64-bit word, enabling O(N / 64) bitwise shifts and ORs — classic for Subset Sum DP with sum up to 10^6.`]}],complexities:[{operation:`Single bitwise op (&, |, ^, <<, >>)`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Count set bits (Kernighan / popcount)`,average:`O(popcount) / O(1)`,worst:`O(log X)`,space:`O(1)`},{operation:`Iterate all subsets of N elements`,average:`O(2^N)`,worst:`O(2^N)`,space:`O(1)`},{operation:`Iterate all submasks of all masks`,average:`O(3^N)`,worst:`O(3^N)`,space:`O(1)`},{operation:`XOR Linear Basis insert / max query`,average:`O(log MAXV)`,worst:`O(60)`,space:`O(60)`}],pseudocodeTitle:`Submask Enumeration & Pairwise XOR Sum via Bit Independence`,pseudocode:`// 1. Enumerate all non-empty submasks of mask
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
return total`,example:{title:`Submask Enumeration for mask = 13 (binary 1101)`,problemStatement:`Generate all non-empty submasks of binary 1101 without visiting invalid masks.`,input:`mask = 13 (1101_2)`,output:`1101 (13), 1100 (12), 1001 (9), 1000 (8), 0101 (5), 0100 (4), 0001 (1)`,steps:[`Start s = 1101 (13).`,`s - 1 = 1100; 1100 & 1101 = 1100 (12).`,`s - 1 = 1011; 1011 & 1101 = 1001 (9) — skips 1011 and 1010 automatically!`,`s - 1 = 1000; 1000 & 1101 = 1000 (8).`,`s - 1 = 0111; 0111 & 1101 = 0101 (5).`,`s - 1 = 0100; 0100 & 1101 = 0100 (4).`,`s - 1 = 0011; 0011 & 1101 = 0001 (1).`,`s - 1 = 0000; loop terminates.`],explanation:`Subtracting 1 flips the lowest set bit to 0 and all lower bits to 1. AND-ing with mask drops any 1-bits that were not present in mask, landing directly on the next smaller valid submask in descending order.`},code:{title:`Pairwise XOR Sum & XOR Linear Basis (Max Subset XOR)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`def pairwise_xor_sum(arr: list[int]) -> int:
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
        return res`},references:[{topicId:`fenwick-tree`,label:`Fenwick Tree (BIT)`,reason:`Uses x & -x (lowest set bit) for O(log N) prefix queries.`},{topicId:`pattern-dp-bitmask-digit`,label:`Bitmask & Digit DP Pattern`,reason:`Applies bitmasks and O(3^N) submask enumeration to DP states.`}],problems:[{id:`cf-1097b`,title:`Petr and a Combination Lock`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1097/B`,rating:`1200`,subtopic:`Bitmask Subset Enumeration`,hint:`N <= 15: iterate mask from 0 to (1 << N) - 1, where bit i decides clockwise (+) or counter-clockwise (-).`},{id:`atc-abc147-d`,title:`Xor Sum 4`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc147/tasks/abc147_d`,rating:`ABC-D`,subtopic:`Bit Independence`,hint:`Compute each bit's contribution independently modulo 10^9 + 7 using ones * zeros * 2^b.`},{id:`cc-xorsub`,title:`XOR with Subset`,platform:`CodeChef`,url:`https://www.codechef.com/problems/XORSUB`,rating:`1600`,subtopic:`XOR Linear Basis`,hint:`Build an XOR basis of the array, then greedily maximize K ^ basis[b] from MSB to LSB.`}]},{id:`math-number-theory`,section:`ds-algo`,category:`Foundations & Complexity`,title:`Mathematics & Number Theory`,tagline:`GCD, Extended Euclid, Modular Arithmetic, Binary Exponentiation, Sieve, Combinatorics, CRT & PIE.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`Number theory underpins cryptography, hashing, randomized algorithms, and a huge fraction of Codeforces Div.2 B–D and AtCoder ABC C–F problems.`,`Modular arithmetic allows exact arithmetic on astronomical counts (like 10^100000 ways) by working modulo a prime M = 10^9 + 7 or 998244353. Addition, subtraction, and multiplication preserve congruence, while division requires multiplying by the Modular Multiplicative Inverse.`,`Prime sieves (Eratosthenes & Linear Sieve) precompute primality and Smallest Prime Factor (SPF) up to 10^7, allowing O(log X) prime factorization per query.`],whenToUse:[`Any problem asking for "answer modulo 10^9 + 7" or "998244353".`,`Counting subsets, arrangements, paths, or distributions (Combinatorics nCr, Stars & Bars, Catalan numbers).`,`Divisibility, coprimality, periodic cycles, or linear Diophantine equations ax + by = c.`],commonPitfalls:[`Negative modulo in C++: (-3) % 5 == -3 in C++! Always normalize subtraction via ((a - b) % MOD + MOD) % MOD.`,`Multiplying two 64-bit numbers mod 10^18 overflows long long: use __int128 in C++ or binary multiplication.`,`Using Fermat's Little Theorem a^(M-2) mod M when M is NOT prime: if M is composite (and gcd(a, M) = 1), you MUST use Extended Euclidean Algorithm or Euler's Totient.`,`Recomputing nCr factorials inside loops instead of precomputing fact[] and invFact[] in O(N).`],subConcepts:[{title:`Euclidean & Extended Euclidean Algorithm`,summary:`Computes gcd(a, b) in O(log min(a, b)) and finds integer solutions to ax + by = gcd(a, b).`,details:[`gcd(a, b) = gcd(b, a % b), base case gcd(a, 0) = a. lcm(a, b) = (a / gcd(a, b)) * b (divide first to avoid overflow!).`,`Bézout's Identity: ax + by = c has integer solutions iff gcd(a, b) | c.`,`Extended Euclid returns (g, x, y) such that ax + by = g. When g = 1, x mod b is the modular inverse of a mod b.`]},{title:`Binary Exponentiation & Modular Inverse`,summary:`Compute a^b mod M in O(log b) via repeated squaring.`,details:[`Write b in binary: a^13 = a^8 * a^4 * a^1. Square base and halve exponent each iteration.`,`Fermat's Little Theorem: For prime M and gcd(a, M) = 1, a^(M-1) ≡ 1 (mod M), so a^(-1) ≡ a^(M-2) (mod M).`,`Matrix Exponentiation generalizes binary exponentiation to solve linear recurrences (like N-th Fibonacci for N = 10^18) in O(K^3 log N).`]},{title:`Sieve of Eratosthenes & SPF Factorization`,summary:`Find all primes up to N in O(N log log N) and factorize any x <= N in O(log x).`,details:[`Mark multiples of each prime p starting from p * p (smaller multiples already marked by smaller primes).`,`Store spf[i] = smallest prime factor of i. To factorize x, repeatedly divide x by spf[x] until x == 1 -> at most log2(x) steps!`,`Segmented Sieve finds primes in range [L, R] where R <= 10^12 and R - L <= 10^6.`]},{title:`Combinatorics, Stars & Bars, and Inclusion-Exclusion (PIE)`,summary:`Counting with factorials, modular inverses, and overlapping sets.`,details:[`Precompute fact[i] = i! mod M in O(N), compute invFact[N] = fact[N]^(M-2) mod M once, then invFact[i-1] = invFact[i] * i mod M in O(N) total (only ONE power call!).`,`Stars & Bars: Number of non-negative integer solutions to x1 + x2 + ... + xk = N is C(N + k - 1, k - 1).`,`Inclusion-Exclusion: |A1 U A2 U ... U Ak| = sum |Ai| - sum |Ai ∩ Aj| + sum |Ai ∩ Aj ∩ Al| - ...`]}],complexities:[{operation:`GCD / Extended Euclid`,average:`O(log min(a,b))`,worst:`O(log min(a,b))`,space:`O(1)`},{operation:`Binary Exponentiation`,average:`O(log b)`,worst:`O(log b)`,space:`O(1)`},{operation:`Sieve of Eratosthenes`,average:`O(N log log N)`,worst:`O(N log log N)`,space:`O(N)`},{operation:`Trial Division Factorization`,average:`O(sqrt(N))`,worst:`O(sqrt(N))`,space:`O(1)`},{operation:`SPF Factorization (after Sieve)`,average:`O(log N)`,worst:`O(log N)`,space:`O(N)`},{operation:`nCr Query (after O(N) precomp)`,average:`O(1)`,worst:`O(1)`,space:`O(N)`}],pseudocodeTitle:`Binary Exponentiation & O(N) Combinatorics Precomputation`,pseudocode:`function modPow(base, exp, MOD):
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
    for i = N down to 1: invFact[i-1] = invFact[i] * i % MOD`,example:{title:`Computing 3^13 mod 1000000007 via Binary Exponentiation`,problemStatement:`Evaluate 3^13 mod 10^9 + 7 using O(log 13) multiplications.`,input:`base = 3, exp = 13 (binary 1101), MOD = 1000000007`,output:`1594323`,steps:[`Init res = 1, base = 3, exp = 13 (odd). res = 1 * 3 = 3; base = 9; exp = 6.`,`exp = 6 (even). res stays 3; base = 81; exp = 3.`,`exp = 3 (odd). res = 3 * 81 = 243; base = 6561; exp = 1.`,`exp = 1 (odd). res = 243 * 6561 = 1594323; base = 6561^2 mod M; exp = 0.`,`Loop ends. Return 1594323.`],explanation:`Instead of 13 multiplications, only 4 loop iterations are executed. For exp = 10^18, this takes at most 60 iterations!`},code:{title:`Complete Number Theory Toolkit (ModPow, Sieve/SPF, nCr)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`MOD = 10**9 + 7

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
    return spf`},references:[{topicId:`asymptotic-analysis`,label:`Asymptotic Analysis`,reason:`Harmonic series explains why the Sieve runs in O(N log log N).`},{topicId:`pattern-dp-sos-optimization`,label:`Counting DP & Contribution Pattern`,reason:`Uses nCr and modular inverses for combinatorial DP.`}],problems:[{id:`cf-230b`,title:`T-primes`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/230/B`,rating:`1300`,subtopic:`Sieve of Eratosthenes`,hint:`A number has exactly 3 positive divisors iff it is the square of a prime.`},{id:`atc-abc156-d`,title:`Bouquet`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc156/tasks/abc156_d`,rating:`ABC-D`,subtopic:`Binary Exponentiation & Modular Inverse`,hint:`Total non-empty subsets = 2^n - 1; subtract C(n, a) and C(n, b) where n <= 10^9 and a, b <= 2*10^5.`},{id:`cc-fctrl2`,title:`Modular GCD`,platform:`CodeChef`,url:`https://www.codechef.com/problems/GCDMOD`,rating:`1700`,subtopic:`GCD + Binary Exponentiation`,hint:`Use gcd(A^N + B^N, |A - B|): compute (A^N + B^N) mod |A - B| first!`}]}],t=[{id:`arrays-strings`,section:`ds-algo`,category:`Linear Data Structures`,title:`Arrays, Dynamic Arrays & Strings`,tagline:`Contiguous memory layout, CPU cache locality, amortized resizing, string immutability & character encoding.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`An array is the most fundamental data structure in computer science: a contiguous block of memory storing homogeneous elements, allowing O(1) random access via simple address arithmetic: address(A[i]) = base_address + i * sizeof(T).`,`Because array elements sit side-by-side in RAM, sequential traversal enjoys massive CPU cache-line prefetching (spatial locality), making arrays dramatically faster in practice than pointer-chasing structures like linked lists even when both are O(N).`,`Dynamic arrays (C++ std::vector, Python list) wrap a fixed array and double capacity when full, achieving O(1) amortized append while preserving O(1) random access. Strings are specialized arrays of characters — mutable in C++ (std::string), immutable in Python (str) and Java.`],whenToUse:[`Default choice for storing sequences when you need fast O(1) indexing and cache-friendly iteration.`,`Whenever order matters and insertions/deletions happen primarily at the end.`,`As the backing storage for heaps, hash tables, adjacency lists (CSR/vectors), and segment trees.`],commonPitfalls:[`Inserting or deleting at index 0 or middle of an array shifts O(N) elements — doing this inside a loop creates an accidental O(N^2) algorithm.`,`Python string concatenation in a loop (s += ch) can be O(N^2); always collect parts in a list and call "".join(parts) for O(N).`,`Out-of-bounds indexing in C++ causes Undefined Behavior (silent corruption or SIGSEGV); reserve capacity with v.reserve(n) when size is known.`,`2D array traversal order matters for cache: row-major order (a[i][j] with j inner) is significantly faster than column-major order.`],subConcepts:[{title:`Static vs Dynamic Arrays & Resizing Mechanics`,summary:`How std::vector and Python list grow in amortized O(1).`,details:[`Static array: fixed compile-time or allocation-time size; zero overhead.`,`Dynamic array maintains (pointer, size, capacity). When size == capacity, it allocates 2x capacity (or 1.5x in MSVC), moves existing elements, and frees the old buffer.`,`Calling v.reserve(N) up front eliminates all reallocations and pointer invalidations.`]},{title:`Subarray vs Subsequence vs Subset`,summary:`Three terms that MUST never be confused in interviews or CP.`,details:[`Subarray / Substring: Contiguous slice A[l..r]. Total non-empty subarrays = N(N+1)/2.`,`Subsequence: Obtained by deleting 0 or more elements while preserving relative order. Total = 2^N.`,`Subset: Any selection of elements regardless of order. Total = 2^N.`],keyTakeaway:`Subarray problems lean toward Sliding Window / Prefix Sums / Kadane; Subsequence problems lean toward DP / Greedy.`},{title:`Strings, ASCII, UTF-8 & Frequency Arrays`,summary:`Mapping characters to indices for O(1) alphabet lookups.`,details:[`Lowercase English letters 'a'..'z' have ASCII 97..122; map to 0..25 via ch - 'a' (or ord(ch) - ord('a') in Python).`,`A fixed int freq[26] array is O(1) space and vastly faster than a hash map for anagram/character-count problems.`,`String slicing s[l:r] creates an O(r - l) copy in Python and C++ std::string::substr; use C++ std::string_view or index pairs (l, r) for O(1) views.`]}],complexities:[{operation:`Access A[i]`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Append at end (push_back)`,average:`O(1) amort.`,worst:`O(N) resize`,space:`O(1)`},{operation:`Insert / Delete at index i`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Linear Search (unsorted)`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Binary Search (sorted)`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`}],pseudocodeTitle:`In-Place Array Rotation by K (Reversal Algorithm in O(N) time, O(1) space)`,pseudocode:`function rotateRight(A, n, k):
    k = k % n
    reverse(A, 0, n - 1)       // Reverse entire array
    reverse(A, 0, k - 1)       // Reverse first k elements
    reverse(A, k, n - 1)       // Reverse remaining n - k elements`,example:{title:`Rotate Array Right by K = 2 using 3 Reversals`,problemStatement:`Rotate [1, 2, 3, 4, 5] to the right by k = 2 positions in O(N) time and O(1) extra space.`,input:`A = [1, 2, 3, 4, 5], k = 2`,output:`[4, 5, 1, 2, 3]`,steps:[`k = 2 % 5 = 2.`,`Reverse all [0..4]: [5, 4, 3, 2, 1].`,`Reverse first k [0..1]: [4, 5, 3, 2, 1].`,`Reverse remaining [2..4]: [4, 5, 1, 2, 3].`],explanation:`Splitting A into [X, Y] where |Y| = k: reversing all yields [rev(Y), rev(X)]. Reversing each part individually restores [Y, X] without allocating a temporary array.`},code:{title:`In-Place Rotation & Anagram Check (Frequency Array)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`def rotate_right(a: list[int], k: int) -> None:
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
    return True`},references:[{topicId:`pattern-two-pointers`,label:`Two Pointers Pattern`,reason:`Primary technique for O(N) in-place array & string problems.`},{topicId:`pattern-sliding-window`,label:`Sliding Window Pattern`,reason:`Optimal technique for contiguous subarray/substring constraints.`},{topicId:`pattern-prefix-diff`,label:`Prefix Sums & Difference Arrays`,reason:`Transforms range sum queries and range updates on arrays to O(1).`}],problems:[{id:`cf-71a`,title:`Way Too Long Words`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/71/A`,rating:`800`,subtopic:`String Indexing & Length`,hint:`Check length > 10 and format first char + (len - 2) + last char.`},{id:`atc-abc258-c`,title:`Rotation`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc258/tasks/abc258_c`,rating:`ABC-C`,subtopic:`Virtual Array Rotation O(1)`,hint:`Never actually rotate the string! Maintain a single offset pointer modulo N.`},{id:`cc-lapin`,title:`Lapindromes`,platform:`CodeChef`,url:`https://www.codechef.com/problems/LAPIN`,rating:`1100`,subtopic:`Frequency Arrays on Strings`,hint:`Compare 26-letter frequency arrays of the left and right halves.`}]},{id:`linked-lists`,section:`ds-algo`,category:`Linear Data Structures`,title:`Linked Lists`,tagline:`Singly, Doubly, Circular linked lists, sentinel dummy nodes, pointer reversal, and LRU Cache mechanics.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`A Linked List stores elements in dynamically allocated nodes connected via pointers rather than contiguous memory. Each node holds data and a next pointer (plus prev in a doubly linked list).`,`Its superpower is O(1) insertion and deletion anywhere in the list ONCE you hold a pointer/iterator to that node — no shifting of elements is needed. Its weakness is O(N) random access and poor CPU cache locality.`,`In system design and interviews, Doubly Linked Lists paired with Hash Maps power O(1) LRU/LFU Caches, undo/redo histories, and intrusive kernel lists. In CP, array-indexed linked lists (next[i], prev[i] arrays) give O(1) node deletion without heap allocation overhead.`],whenToUse:[`When you need O(1) splice/delete/move-to-front given a node reference (e.g., LRU Cache).`,`When implementing stacks, queues, or adjacency lists dynamically.`,`In CP problems where elements are deleted from a sequence and you repeatedly query nearest surviving left/right neighbors (simulate via L[i], R[i] index arrays).`],commonPitfalls:[`Losing reference to the rest of the list during pointer rewiring — ALWAYS save nxt = curr->next before modifying curr->next.`,`Forgetting edge cases: empty list (head == nullptr), single-node list, deleting head or tail.`,`Not using a Sentinel (Dummy) Node: a dummy head eliminates 90% of null-head special cases.`,`Memory leaks in C++ when deleting nodes without freeing or using smart pointers / arena pools.`],subConcepts:[{title:`Singly vs Doubly vs Circular Linked Lists`,summary:`Tradeoffs between pointer overhead and bidirectional navigation.`,details:[`Singly Linked List: 1 pointer per node (next). Can only traverse forward; deleting a node requires knowing its predecessor.`,`Doubly Linked List: 2 pointers (prev, next). Allows O(1) deletion given ONLY the node pointer itself (node->prev->next = node->next).`,`Circular Linked List: Tail points back to head. Useful for round-robin schedulers and Josephus problem.`]},{title:`Dummy (Sentinel) Nodes & Fast/Slow Pointers`,summary:`The two golden idioms that make linked list code bug-free.`,details:[`Dummy Head: Create Node dummy(0, head); operate starting from &dummy; return dummy.next. Eliminates if (head == null) branches.`,`Fast & Slow Pointers (Tortoise & Hare): slow moves 1 step, fast moves 2 steps. Finds middle node in 1 pass and detects cycles in O(N) time, O(1) space (Floyd's Cycle Finding).`]},{title:`Array-Simulated Doubly Linked List (CP Trick)`,summary:`Zero-allocation O(1) neighbor deletion using integer arrays L[] and R[].`,details:[`Store L[i] = i - 1 and R[i] = i + 1 for elements 1..N.`,`Deleting element i is just 2 lines: R[L[i]] = R[i]; L[R[i]] = L[i];`,`Cache-friendly, zero pointers, impossible to leak memory!`]}],complexities:[{operation:`Access k-th element`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Insert / Delete at head`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Insert / Delete given node ptr (DLL)`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Search by value`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Reverse entire list`,average:`O(N)`,worst:`O(N)`,space:`O(1)`}],pseudocodeTitle:`Iterative Reversal & Floyd's Cycle Detection`,pseudocode:`function reverseList(head):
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
    return NULL`,example:{title:`Reversing 1 -> 2 -> 3 -> NULL in O(1) Space`,problemStatement:`Reverse the pointer directions of a singly linked list iteratively.`,input:`1 -> 2 -> 3 -> NULL`,output:`3 -> 2 -> 1 -> NULL`,steps:[`Init: prev = NULL, curr = 1.`,`Step 1: nxt = 2; 1.next = NULL; prev = 1; curr = 2.`,`Step 2: nxt = 3; 2.next = 1; prev = 2; curr = 3.`,`Step 3: nxt = NULL; 3.next = 2; prev = 3; curr = NULL.`,`Loop ends. Return prev (node 3): 3 -> 2 -> 1 -> NULL.`],explanation:`At every iteration, prev is the head of the already-reversed prefix and curr is the head of the remaining unreversed suffix.`},code:{title:`Singly Linked List Reversal & Array-Based O(1) Deletion List`,cpp:`#include <bits/stdc++.h>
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
};`,python:`class ListNode:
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
        self.L[self.R[i]] = self.L[i]`},references:[{topicId:`hashing-hash-tables`,label:`Hashing & Hash Tables`,reason:`Combine DLL + Hash Map to build an O(1) LRU Cache.`},{topicId:`pattern-two-pointers`,label:`Two Pointers Pattern`,reason:`Fast & Slow pointer cycle detection and midpoint finding.`}],problems:[{id:`atc-abc237-d`,title:`LR insertion`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc237/tasks/abc237_d`,rating:`ABC-D`,subtopic:`Doubly Linked List / Deque`,hint:`Insert i to the left or right of i-1 using array-based L[]/R[] pointers or by building in reverse with a deque.`},{id:`atc-abc344-e`,title:`Insert or Erase`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc344/tasks/abc344_e`,rating:`ABC-E`,subtopic:`Hash Map + Doubly Linked List`,hint:`Map each value to its prev and next values for O(1) insert-after and erase.`},{id:`cf-1154e`,title:`Two Teams`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1154/E`,rating:`1800`,subtopic:`Array-Simulated DLL + Greedy`,hint:`Process students from highest skill to lowest; erase k left and k right surviving neighbors in O(1) each via L[] and R[].`}]},{id:`stacks-queues`,section:`ds-algo`,category:`Linear Data Structures`,title:`Stacks, Queues & Deques`,tagline:`LIFO/FIFO semantics, circular buffers, Min-Stack, Queue via 2 Stacks, and monotonic foundations.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`A Stack enforces Last-In, First-Out (LIFO) order — ideal for matching nested structures (parentheses, HTML tags), expression evaluation, iterative DFS, and tracking the "most recent unresolved element".`,`A Queue enforces First-In, First-Out (FIFO) order — the backbone of Breadth-First Search (BFS), level-order traversals, and task scheduling.`,`A Deque (Double-Ended Queue) supports O(1) push and pop from BOTH front and back. It powers 0-1 BFS (push 0-weight edges to front, 1-weight to back) and Monotonic Deques for O(N) sliding window min/max.`],whenToUse:[`Stack: Bracket matching, RPN/infix expression parsing, undo operations, Next Greater Element (Monotonic Stack).`,`Queue: Shortest path in unweighted graphs (BFS), streaming buffers, round-robin simulation.`,`Deque: Sliding window maximum/minimum, 0-1 BFS, palindrome checking.`],commonPitfalls:[`Calling top()/front()/pop() on an empty stack or queue causes Undefined Behavior in C++ — ALWAYS check !st.empty().`,`Using Python list.pop(0) as a queue is O(N) per pop! Always use collections.deque.popleft() for O(1).`,`In C++, std::stack and std::queue default to std::deque internally; for ultra-fast CP stacks, std::vector with push_back/pop_back has better cache locality.`],subConcepts:[{title:`Min-Stack / Max-Stack in O(1)`,summary:`Support push, pop, top, and getMin() all in O(1) worst-case time.`,details:[`Store pairs (value, current_min_so_far) on the stack.`,`When pushing x, push (x, min(x, stack.top().second)).`,`Popping automatically restores the previous minimum without any extra search!`]},{title:`Queue Using Two Stacks (Amortized O(1)) — Generalized Min-Queue!`,summary:`Turns ANY associative operation (min, max, GCD, AND, OR) into an O(1) sliding window queue.`,details:[`Maintain two stacks: inStack (for push) and outStack (for pop).`,`When outStack is empty and a pop is requested, transfer all elements from inStack to outStack (reversing their order). Each element is moved at most once -> amortized O(1).`,`CP Superpower: If each stack stores prefix aggregates (e.g. GCD), the aggregate of the whole queue is combine(inStack.agg(), outStack.agg()) in O(1) — works for GCD where inverse doesn't exist!`],keyTakeaway:`Two-Stack Queue supports O(1) sliding window GCD/OR/AND/min/max where standard removal is impossible!`},{title:`Circular Array Queue`,summary:`Fixed-capacity O(1) queue using modular wrap-around.`,details:[`Maintain head, tail, size, and capacity CAP.`,`Enqueue: buf[tail] = x; tail = (tail + 1) % CAP; size++.`,`Dequeue: head = (head + 1) % CAP; size--.`]}],complexities:[{operation:`Stack push / pop / top`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Queue enqueue / dequeue`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Deque push/pop front & back`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Two-Stack Aggregated Queue`,average:`O(1) amort.`,worst:`O(N) single`,space:`O(N)`}],pseudocodeTitle:`Balanced Brackets & Two-Stack GCD Queue`,pseudocode:`// Balanced Brackets Check
function isValidBrackets(s):
    st = empty stack
    for ch in s:
        if ch in "([{": st.push(ch)
        else:
            if st.empty() or not matches(st.top(), ch): return false
            st.pop()
    return st.empty()`,example:{title:`Evaluating Balanced Parentheses on "({[]})"`,problemStatement:`Verify whether the bracket string "({[]})" is validly nested.`,input:`s = "({[]})"`,output:`true`,steps:[`Read '(': push -> stack = ['(']`,`Read '{': push -> stack = ['(', '{']`,`Read '[': push -> stack = ['(', '{', '[']`,`Read ']': matches top '[', pop -> stack = ['(', '{']`,`Read '}': matches top '{', pop -> stack = ['(']`,`Read ')': matches top '(', pop -> stack = []`,`End of string & stack empty -> return true.`],explanation:`The most recently opened bracket must be the very first one closed, which is the exact definition of LIFO.`},code:{title:`Min-Stack & Two-Stack Aggregate Queue (Works for Min, Max, GCD)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`import math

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
        return math.gcd(self.s1[-1][1], self.s2[-1][1])`},references:[{topicId:`pattern-monotonic-stack-queue`,label:`Monotonic Stack & Queue Pattern`,reason:`Extends stacks and deques to solve Next Greater Element and Sliding Window Max in O(N).`},{topicId:`graph-representations-traversals`,label:`Graph Traversals (BFS & DFS)`,reason:`Queues power BFS; deques power 0-1 BFS; stacks power iterative DFS.`}],problems:[{id:`cf-5c`,title:`Longest Regular Bracket Sequence`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/5/C`,rating:`1900`,subtopic:`Stack Bracket Matching`,hint:`Store indices on the stack, initialized with -1 as the base sentinel.`},{id:`cf-343b`,title:`Alternating Current`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/343/B`,rating:`1600`,subtopic:`Stack Cancellation`,hint:`Adjacent equal characters cancel out; simulate with a stack and check if empty at the end.`},{id:`cc-compiler`,title:`Compilers and parsers`,platform:`CodeChef`,url:`https://www.codechef.com/problems/COMPILER`,rating:`1400`,subtopic:`Longest Valid Prefix with Stack/Balance`,hint:`Track balance of < and >; whenever balance hits 0, update longest valid prefix; stop if balance < 0.`}]}],n=[{id:`hashing-hash-tables`,section:`ds-algo`,category:`Hashing & Trees`,title:`Hashing & Hash Tables`,tagline:`Hash functions, collision resolution, load factor, anti-hash hacking in CP, and SplitMix64 custom hashes.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`A Hash Table maps arbitrary keys to array indices (buckets) via a deterministic hash function h(key) mod M, delivering O(1) expected time for insert, lookup, and delete.`,`Because the key universe is vastly larger than table size M, collisions (h(k1) == h(k2) for k1 != k2) are inevitable by the Pigeonhole Principle. How collisions are handled (Separate Chaining vs Open Addressing) determines cache performance and worst-case behavior.`,`CRITICAL CP KNOWLEDGE: In Codeforces, C++ std::unordered_map uses an identity hash for integers modulo a fixed prime — opponents routinely hack it with multiples of that prime, degrading O(N) to O(N^2) TLE! Always inject a time-seeded SplitMix64 custom hash (or use std::map / gp_hash_table) in CP.`],whenToUse:[`O(1) frequency counting, deduplication, Two-Sum lookups, caching/memoization.`,`Mapping non-contiguous or large values (like 10^18 or strings) to dense IDs.`,`Use std::map / sorted array + binary search instead when you need ordered range queries or guaranteed O(log N) worst-case.`],commonPitfalls:[`Using raw std::unordered_map<int, int> on Codeforces without a custom SplitMix64 hash -> hacked to O(N^2) TLE!`,`Using Python dict with integer keys on Codeforces can ALSO be hacked (CPython uses identity hash for ints)! XOR keys with a random 64-bit salt (k ^ RANDOM) to defeat hacks.`,`Using mutable objects (lists/sets) as dictionary keys in Python raises TypeError; convert to tuples or frozensets.`],subConcepts:[{title:`Collision Resolution: Separate Chaining vs Open Addressing`,summary:`Two fundamentally different ways to store colliding keys.`,details:[`Separate Chaining: Each bucket holds a linked list (or small dynamic array) of (key, value) pairs. Works even when load factor α = N/M > 1, but incurs pointer-chasing cache misses.`,`Open Addressing (Linear Probing, Quadratic Probing, Robin Hood Hashing): All entries live directly in the flat array; on collision, probe next slots. Requires α < 0.7 and tombstones for deletion, but is blazingly fast due to CPU cache locality (used by Python dict & Google Abseil flat_hash_map).`]},{title:`Load Factor & Rehashing`,summary:`Maintaining O(1) expected performance as elements grow.`,details:[`Load factor α = (number of stored entries) / (bucket count).`,`When α exceeds a threshold (e.g., 0.75 or 1.0), allocate a ~2x larger bucket table and re-insert all existing keys -> O(N) once, O(1) amortized.`]},{title:`Anti-Hash Tests & SplitMix64 Custom Hash`,summary:`Making hash tables mathematically unhackable in competitive programming.`,details:[`Mix keys with a runtime random salt (steady_clock::now().time_since_epoch().count()) through SplitMix64 bit-mixing.`,`For Python dicts, generate RANDOM = random.getrandbits(64) once at startup and store keys as key ^ RANDOM.`],keyTakeaway:`Never trust default integer hashing in competitive programming; always salt or use SplitMix64.`}],complexities:[{operation:`Search / Insert / Delete (Avg)`,average:`O(1)`,worst:`O(N) collision`,space:`O(N)`},{operation:`Rehashing (Resizing)`,average:`O(1) amort.`,worst:`O(N) single`,space:`O(N)`}],pseudocodeTitle:`Subarray Sum Equals K using Prefix Sum + Hash Map in O(N)`,pseudocode:`function countSubarraysWithSumK(A, K):
    freq = empty HashMap
    freq[0] = 1
    pref = 0, ans = 0
    for x in A:
        pref += x
        if (pref - K) in freq:
            ans += freq[pref - K]
        freq[pref] += 1
    return ans`,example:{title:`Counting Subarrays with Sum = 5 in [2, 3, -2, 2, 5]`,problemStatement:`Count all contiguous subarrays whose sum equals K = 5.`,input:`A = [2, 3, -2, 2, 5], K = 5`,output:`4`,steps:[`Init freq = {0: 1}, pref = 0, ans = 0.`,`x = 2: pref = 2. Need 2-5 = -3 (0). freq = {0:1, 2:1}.`,`x = 3: pref = 5. Need 5-5 = 0 (1 -> ans=1: [2,3]). freq[5]=1.`,`x = -2: pref = 3. Need 3-5 = -2 (0). freq[3]=1.`,`x = 2: pref = 5. Need 5-5 = 0 (1 -> ans=2: [2,3,-2,2]). freq[5]=2.`,`x = 5: pref = 10. Need 10-5 = 5 (2 matches at indices 1 and 3 -> subarrays [-2,2,5] and [5] -> ans = 4!).`],explanation:`At every index r, we ask how many earlier prefixes l had pref[l] == pref[r] - K. Hash map answers this in O(1), reducing O(N^2) to O(N).`},code:{title:`Unhackable SplitMix64 Hash Map (C++) & Salted Dict (Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import random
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
    return ans`},references:[{topicId:`string-algorithms`,label:`String Algorithms (Rolling Hash)`,reason:`Extends hashing to substrings for O(1) substring equality checks.`},{topicId:`pattern-prefix-diff`,label:`Prefix Sums & Difference Arrays`,reason:`Prefix Sum + Hash Map solves subarray sum/XOR counting in O(N).`}],problems:[{id:`cf-4c`,title:`Registration system`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/4/C`,rating:`1300`,subtopic:`String Hash Map`,hint:`Track the count of each username seen so far and append the count on duplicates.`},{id:`atc-abc233-d`,title:`Count Interval`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc233/tasks/abc233_d`,rating:`ABC-D`,subtopic:`Prefix Sum + Hash Map`,hint:`Direct application of counting pairs (l, r) with pref[r] - pref[l] == K.`},{id:`cc-subarrayxor`,title:`Count Subarrays with Given XOR (Practice)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/XORCMPNT`,rating:`1500`,subtopic:`Hashing & XOR`,hint:`Use hash maps / sets to track distinct components or prefix XOR frequencies.`}]},{id:`trees-binary-trees`,section:`ds-algo`,category:`Hashing & Trees`,title:`Trees & Binary Trees`,tagline:`Tree properties, DFS/BFS traversals, Morris O(1) space, Tree Diameter, Euler Tour, and LCA via Binary Lifting.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`A Tree is a connected, acyclic undirected graph with N vertices and exactly N - 1 edges. Between any two vertices u and v, there is a UNIQUE simple path.`,`Binary Trees restrict each node to at most two children (left, right) and are the foundation of heaps, BSTs, expression trees, and segment trees. General rooted trees (N-ary trees) dominate competitive programming.`,`Three CP superpowers turn hard tree problems into routine ones: (1) Tree Diameter via two BFS/DFS runs, (2) Euler Tour Flattening (tin[u], tout[u]) which converts EVERY subtree into a contiguous array range [tin[u], tout[u]], and (3) Binary Lifting for O(log N) Lowest Common Ancestor (LCA) and k-th ancestor queries.`],whenToUse:[`Hierarchical data, recursive divide-and-conquer on subtrees, path queries between pairs of nodes.`,`When you need subtree updates/queries -> flatten with Euler Tour + Fenwick/Segment Tree.`,`When you need distance(u, v) = depth[u] + depth[v] - 2 * depth[LCA(u, v)] -> use Binary Lifting.`],commonPitfalls:["Forgetting to pass parent `p` in undirected tree DFS (causing infinite recursion back to parent).",`Stack overflow on skewed trees of depth 2*10^5 in Python: ALWAYS call sys.setrecursionlimit(300000) or use iterative DFS!`,`Off-by-one in Euler Tour: decide clearly whether tout[u] is inclusive (timer) or exclusive (timer) and be consistent.`],subConcepts:[{title:`Tree Traversals (Preorder, Inorder, Postorder, Level-Order, Morris)`,summary:`Systematic ways to visit all nodes of a binary or general tree.`,details:[`Preorder (Root-L-R): serialization, cloning, Euler Tour entry.`,`Inorder (L-Root-R): produces sorted sequence on a BST.`,`Postorder (L-R-Root): bottom-up subtree aggregation (size, height, Tree DP).`,`Morris Traversal: achieves O(N) time and O(1) extra space (no stack/recursion!) by temporarily threading rightmost node of left subtree back to current node.`]},{title:`Tree Diameter (2-BFS / Tree DP)`,summary:`Longest simple path between any two nodes in a tree in O(N).`,details:[`2-BFS Method (non-negative weights): Pick any node A, find farthest node B from A, then find farthest node C from B. Path B-C is guaranteed to be a diameter!`,`DP Method (works even with negative edge weights): At each node u, combine the two deepest downward paths from its children.`]},{title:`Euler Tour Flattening (tin / tout)`,summary:`Maps every subtree of u to a contiguous interval [tin[u], tout[u]].`,details:[`Maintain global timer. On entering u: tin[u] = ++timer. Recurse on children. On exiting u: tout[u] = timer.`,`Property 1: v is in u's subtree iff tin[u] <= tin[v] && tout[v] <= tout[u] (O(1) ancestor check!).`,`Property 2: Subtree sum/update of u becomes a range sum/update on [tin[u], tout[u]]!`],keyTakeaway:`Euler Tour is the bridge between Tree problems and Range Query data structures (BIT/SegTree).`},{title:`Lowest Common Ancestor (LCA) via Binary Lifting`,summary:`O(N log N) build, O(log N) LCA & k-th ancestor queries.`,details:[`up[u][j] stores the 2^j-th ancestor of u. Recurrence: up[u][0] = parent[u]; up[u][j] = up[up[u][j-1]][j-1].`,`To find LCA(u, v): lift the deeper node up by (depth[u] - depth[v]) using binary bits of diff. If u == v return u. Otherwise lift both from j = LOG-1 down to 0 whenever up[u][j] != up[v][j]; answer is up[u][0].`]}],complexities:[{operation:`DFS / BFS Traversal`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Tree Diameter`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Euler Tour Flattening`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Binary Lifting Build`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N log N)`},{operation:`LCA / k-th Ancestor Query`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`}],pseudocodeTitle:`Binary Lifting Build & LCA Query`,pseudocode:`function dfs(u, p):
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
    return up[u][0]`,example:{title:`Finding LCA(6, 7) in a Rooted Tree`,problemStatement:`Tree edges: 1-2, 1-3, 2-4, 2-5, 4-6, 5-7 (root = 1). Find LCA(6, 7) and distance(6, 7).`,input:`u = 6 (depth 3), v = 7 (depth 3)`,output:`LCA = 2, distance = 3 + 3 - 2*1 = 4`,steps:[`depth[6] == depth[7] == 3, so diff = 0 (no initial lifting).`,`j = 1 (jump 2): up[6][1] = 2, up[7][1] = 2 -> equal, do NOT jump.`,`j = 0 (jump 1): up[6][0] = 4, up[7][0] = 5 -> different! Jump u = 4, v = 5.`,`Return up[4][0] = 2. Distance = 3 + 3 - 2 * depth[2] = 6 - 2 = 4.`],explanation:`Jumping whenever ancestors differ stops u and v at the exact children of their LCA.`},code:{title:`Euler Tour + Binary Lifting LCA Template (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`import sys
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
        return self.up[u][0]`},references:[{topicId:`pattern-tree-dfs-rerooting`,label:`Tree DFS & Rerooting DP Pattern`,reason:`Extends tree traversals to compute answers for every root in O(N).`},{topicId:`fenwick-tree`,label:`Fenwick Tree (BIT)`,reason:`Combine with Euler Tour tin/tout for O(log N) subtree sum queries.`}],problems:[{id:`cf-580c`,title:`Kefa and Park`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/580/C`,rating:`1500`,subtopic:`Rooted Tree DFS`,hint:`Pass consecutive cat count down DFS; prune branch if count exceeds m.`},{id:`atc-abc202-e`,title:`Count Descendants`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc202/tasks/abc202_e`,rating:`ABC-E`,subtopic:`Euler Tour + Binary Search`,hint:`Group tin[v] values by depth[v]; count how many at target depth fall inside [tin[u], tout[u]].`},{id:`cc-lca`,title:`Lowest Common Ancestor (TALCA)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/TALCA`,rating:`1900`,subtopic:`LCA under Arbitrary Root`,hint:`LCA of (u, v) when tree is rooted at r is the deepest among LCA(u,v), LCA(u,r), LCA(v,r) in a fixed-root tree!`}]},{id:`bst-balanced-trees`,section:`ds-algo`,category:`Hashing & Trees`,title:`BST & Self-Balancing Trees`,tagline:`BST invariants, AVL rotations, Red-Black Trees, Treaps, and GNU PBDS Order Statistic Tree.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`A Binary Search Tree (BST) maintains the invariant: for every node u, all keys in u.left are strictly smaller than u.key, and all keys in u.right are strictly larger. This yields O(h) search, insert, delete, predecessor, and successor.`,`However, inserting sorted data into a naive BST creates a degenerate linked list of height h = N (O(N) per op). Self-Balancing BSTs (AVL Trees, Red-Black Trees, Treaps, Splay Trees) enforce h = O(log N) via rotations or randomized priorities.`,`In C++, std::set and std::map are Red-Black Trees; GNU PBDS (__gnu_pbds::tree) adds order-statistic operations: find_by_order(k) (k-th smallest) and order_of_key(x) (count of elements < x) in O(log N)!`],whenToUse:[`Dynamic ordered sets where you need lower_bound, upper_bound, predecessor/successor, and ordered iteration.`,`When you need k-th smallest element dynamically -> PBDS ordered_set or Treap or Fenwick/SegTree with coordinate compression.`,`Implicit Treap when you need O(log N) array split, merge, and subarray reversal.`],commonPitfalls:[`Calling std::distance(s.begin(), it) on std::set is O(N), NOT O(log N)! Use PBDS ordered_set for O(log N) rank queries.`,`Using std::multiset::erase(val) erases ALL occurrences of val; to erase a single copy, write ms.erase(ms.find(val))!`,`Validating a BST by checking only left.val < root.val < right.val is WRONG — you must pass (minBound, maxBound) down recursively.`],subConcepts:[{title:`BST Operations & Deletion Cases`,summary:`Handling 0, 1, and 2 children cleanly during BST deletion.`,details:[`0 children (leaf): remove directly.`,`1 child: replace node with its single child.`,`2 children: find inorder successor (leftmost node in right subtree), copy its key, and recursively delete that successor.`]},{title:`AVL Trees vs Red-Black Trees`,summary:`Strict height balance vs relaxed color balance.`,details:[`AVL Tree: |height(L) - height(R)| <= 1 at every node. Strictly shorter height (~1.44 log2 N) -> slightly faster lookups, more rotations (LL, RR, LR, RL) on insert/delete.`,`Red-Black Tree: Longest root-to-leaf path <= 2 * shortest path (max height 2 log2 N). At most 2 rotations on insert and 3 on delete -> faster writes, used by C++ std::map/set and Java TreeMap.`]},{title:`Treap (Tree + Heap) & PBDS Order Statistic Tree`,summary:`Randomized balanced BST with trivial split/merge, plus GCC built-in PBDS.`,details:[`Treap assigns each node a random priority. BST property on keys + Max-Heap property on priorities guarantees expected height O(log N) with just two operations: split(t, key) and merge(l, r).`,`GNU PBDS tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> gives order_of_key(x) and *find_by_order(k) in 3 lines of C++.`]}],complexities:[{operation:`Search / Insert / Delete (Balanced)`,average:`O(log N)`,worst:`O(log N)`,space:`O(N)`},{operation:`lower_bound / Predecessor / Successor`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`},{operation:`k-th smallest / order_of_key (PBDS/Treap)`,average:`O(log N)`,worst:`O(log N)`,space:`O(N)`},{operation:`Inorder Traversal (Sorted output)`,average:`O(N)`,worst:`O(N)`,space:`O(H)`}],pseudocodeTitle:`BST Validation & Treap Split/Merge`,pseudocode:`function isValidBST(node, low, high):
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
        return (L, t)`,example:{title:`Multiset Single-Erase & Predecessor Lookup`,problemStatement:`Maintain dynamic multiset {3, 5, 5, 8}, query largest element <= 6, then delete ONE copy of 5.`,input:`Set = {3, 5, 5, 8}`,output:`Predecessor = 5; after single erase -> {3, 5, 8}`,steps:[`upper_bound(6) points to 8 (first element > 6).`,`Decrement iterator -> points to 5 (largest element <= 6).`,`Delete single copy: it = ms.find(5); if (it != ms.end()) ms.erase(it).`,`Remaining multiset: {3, 5, 8}.`],explanation:`Using upper_bound and stepping back one iterator is the cleanest idiom for finding floor(x) in C++ std::set/multiset.`},code:{title:`GNU PBDS Ordered Set (C++) & BST Validation + Treap (Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import random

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
        return r`},references:[{topicId:`trees-binary-trees`,label:`Trees & Binary Trees`,reason:`BSTs specialize binary trees with an ordering invariant.`},{topicId:`fenwick-tree`,label:`Fenwick Tree (BIT)`,reason:`Alternative O(log N) order-statistic structure when keys can be offline-compressed.`}],problems:[{id:`cf-1915f`,title:`Greetings`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1915/F`,rating:`1500`,subtopic:`PBDS Ordered Set / Inversion Count`,hint:`Sort segments by start point a_i; count how many previous segments have b_j > b_i using ordered_set.`},{id:`atc-abc217-d`,title:`Cutting Woods`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc217/tasks/abc217_d`,rating:`ABC-D`,subtopic:`Balanced BST Predecessor & Successor`,hint:`Store cut coordinates in std::set initialized with {0, L}; query upper_bound(x) and prev(it).`},{id:`cc-orderst`,title:`Order statistic set (Practice)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/TREEROOT`,rating:`1400`,subtopic:`Tree & BST Properties`,hint:`Sum of all node IDs minus sum of all child sums uniquely identifies the root!`}]},{id:`heaps-priority-queues`,section:`ds-algo`,category:`Hashing & Trees`,title:`Heaps & Priority Queues`,tagline:`Binary Heap array layout, O(N) Floyd Heapify, Min/Max heaps, Lazy Deletion, and Indexed PQ.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`A Binary Heap is a complete binary tree stored compactly in a flat array (no pointers!): for 0-indexed node i, left child = 2i + 1, right child = 2i + 2, parent = (i - 1) / 2. In a Max-Heap, every parent >= its children (Min-Heap: parent <= children).`,`Heaps implement the Priority Queue ADT: O(1) peek at the extreme element, O(log N) insert (sift-up) and extract-extreme (sift-down), and surprisingly O(N) bottom-up build (Floyd's Heapify) rather than O(N log N)!`,`In CP and interviews, heaps drive Dijkstra's shortest path, Prim's MST, Huffman coding, K-way merge, streaming median (Two Heaps), and Regret Greedy algorithms.`],whenToUse:[`Whenever you repeatedly need the current minimum or maximum element while new elements arrive dynamically.`,`Top-K problems in O(N log K) instead of O(N log N) full sorting.`,`Graph algorithms (Dijkstra, Prim) and greedy scheduling.`],commonPitfalls:[`C++ std::priority_queue<int> is a MAX-heap by default (use priority_queue<int, vector<int>, greater<int>> for MIN-heap), whereas Python heapq is a MIN-heap by default (negate values for MAX-heap)!`,`Standard heaps do NOT support O(log N) arbitrary deletion — use Lazy Deletion (push stale items to a second "deleted" heap or mark visited) or std::multiset.`,`In Python heapq with tuples (priority, obj), if two priorities tie, Python tries to compare obj — include a tie-breaker index (priority, idx, obj) if obj is not comparable.`],subConcepts:[{title:`Why Bottom-Up Heapify is O(N), Not O(N log N)`,summary:`Most nodes are near the bottom and sift down only 0–2 levels.`,details:[`Half the nodes are leaves (height 0, 0 work), N/4 are at height 1 (<= 1 swap), N/8 at height 2 (<= 2 swaps)...`,`Total work <= sum_{h=0}^{log N} (N / 2^{h+1}) * h <= N * sum (h / 2^{h+1}) = O(N).`]},{title:`Lazy Deletion Pattern`,summary:`Simulating arbitrary erase in O(log N) amortized using two heaps.`,details:[`Maintain two heaps: active and removed (both same orientation).`,`To delete x: removed.push(x).`,`Before reading top(): while (!removed.empty() && active.top() == removed.top()) { active.pop(); removed.pop(); }.`]}],complexities:[{operation:`Peek min / max`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Push (sift-up) / Pop (sift-down)`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`},{operation:`Build Heap (Floyd Heapify)`,average:`O(N)`,worst:`O(N)`,space:`O(1) in-place`},{operation:`Heap Sort`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(1) in-place`}],pseudocodeTitle:`Binary Min-Heap Sift-Up & Sift-Down`,pseudocode:`function push(H, x):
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
    return res`,example:{title:`Minimum Cost to Connect Ropes (Huffman Greedy)`,problemStatement:`Given rope lengths [4, 3, 2, 6], merging two ropes of lengths a, b costs a + b. Find minimum total cost to connect all into one.`,input:`[4, 3, 2, 6]`,output:`29`,steps:[`Min-heap: [2, 3, 4, 6].`,`Pop 2 and 3 -> cost += 5 (total 5), push 5. Heap: [4, 5, 6].`,`Pop 4 and 5 -> cost += 9 (total 14), push 9. Heap: [6, 9].`,`Pop 6 and 9 -> cost += 15 (total 29), push 15. Heap: [15].`,`Only 1 rope left -> return 29.`],explanation:`Always merging the two shortest ropes minimizes how many times longer lengths are re-added.`},code:{title:`Min-Heap with Lazy Deletion (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`import heapq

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
        return heapq.heappop(self.pq)`},references:[{topicId:`shortest-paths`,label:`Shortest Path Algorithms`,reason:`Min-heap drives O((V+E) log V) Dijkstra.`},{topicId:`pattern-top-k-two-heaps`,label:`Top-K & Two Heaps Pattern`,reason:`Uses dual heaps for streaming median and K-way merge.`},{topicId:`pattern-greedy-exchange`,label:`Regret Greedy Pattern`,reason:`Uses priority queue to undo suboptimal greedy choices.`}],problems:[{id:`cf-1526c2`,title:`Potions (Hard Version)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1526/C2`,rating:`1600`,subtopic:`Min-Heap Regret Greedy`,hint:`Drink every potion; whenever health < 0, pop the most negative potion consumed so far from a min-heap.`},{id:`atc-abc141-d`,title:`Powerful Discount Tickets`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc141/tasks/abc141_d`,rating:`ABC-D`,subtopic:`Max-Heap Greedy`,hint:`Always apply the next halving ticket to the currently most expensive item.`},{id:`cc-ipctrain`,title:`IPC Trainers`,platform:`CodeChef`,url:`https://www.codechef.com/problems/IPCTRAIN`,rating:`1600`,subtopic:`Day-by-Day Max-Heap Scheduling`,hint:`Push trainers arriving on day d into a max-heap by sadness; greedily schedule the saddest available trainer each day.`}]},{id:`tries`,section:`ds-algo`,category:`Hashing & Trees`,title:`Tries (Prefix Trees & Bitwise Tries)`,tagline:`String prefix trees, autocomplete, Bitwise Trie for Maximum XOR pair/subarray, and Aho-Corasick overview.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`A Trie (Prefix Tree) is a rooted tree where each edge represents a character (or bit 0/1) and each path from the root spells a prefix. Inserting or querying a word of length L takes strictly O(L) time, completely independent of the number of stored words N.`,`Unlike hash maps, Tries have zero hash collisions and natively support prefix queries (count words starting with P, longest common prefix, lexicographical traversal).`,`In Competitive Programming, the **Bitwise Binary Trie** (storing 30-bit or 60-bit integers from MSB to LSB) is the #1 weapon for Maximum/Minimum XOR Pair, Maximum XOR Subarray, and counting pairs with (a[i] ^ a[j]) < K in O(N log MAXV)!`],whenToUse:[`Dictionary autocomplete, spell-checking, word search boards (Word Search II), longest prefix matching (IP routing).`,`ANY CP problem asking for Maximum/Minimum XOR of two elements or a subarray -> Bitwise Trie!`,`Multi-pattern string matching simultaneously -> Aho-Corasick automaton (Trie + KMP failure links).`],commonPitfalls:["Memory Explosion: allocating `Node* child[26]` per node for 10^6 characters consumes ~200 MB in 64-bit C++. Use flat integer array `int nxt[MAXNODES][26]` (4 bytes per edge instead of 8-byte pointers) or hash maps for large alphabets.","Forgetting to decrement subtree counts `cnt[node]` when deleting from a Bitwise Trie.",`Inserting bits from LSB to MSB instead of MSB to LSB in a Bitwise Trie — greedy XOR maximization MUST decide the highest bit first!`],subConcepts:[{title:`Standard String Trie (Array-Pooled)`,summary:"Fast, cache-friendly static pool implementation without dynamic `new`.",details:["Maintain `nxt[node][26]`, `passCnt[node]` (how many words pass through), and `endCnt[node]` (how many words end here).",`To delete a word, walk its path decrementing passCnt and endCnt.`]},{title:`Bitwise Trie for Max XOR`,summary:`Greedily pick the opposite bit from MSB (bit 29) down to LSB (bit 0).`,details:["To maximize `x ^ y` over all `y` in the trie: at bit `b`, let `bit = (x >> b) & 1`. Desired bit is `1 - bit`.","If child `1 - bit` exists with `cnt > 0`, take it and add `(1 << b)` to answer; else take `bit`.","Max XOR Subarray: Compute prefix XORs `pref[i]` and query max `pref[i] ^ pref[j]` as you insert `pref[i]` into the Bitwise Trie!"]},{title:`Aho-Corasick Automaton (Overview)`,summary:`Multi-pattern KMP on a Trie in O(sum |P_i| + |Text|).`,details:[`Build a Trie of all pattern strings, then run BFS to compute failure links (longest proper suffix of current node that is also a prefix in the Trie).`,`Matches all K patterns simultaneously in a single linear scan of the text.`]}],complexities:[{operation:`Insert / Search / Delete (String len L)`,average:`O(L)`,worst:`O(L)`,space:`O(Σ * total_chars)`},{operation:`Bitwise Trie Insert / Max XOR Query`,average:`O(log MAXV)`,worst:`O(30) / O(60)`,space:`O(N log MAXV)`}],pseudocodeTitle:`Bitwise Trie Max XOR Query`,pseudocode:`function queryMaxXor(root, x):
    curr = root, ans = 0
    for b = 29 down to 0:
        bit = (x >> b) & 1
        want = 1 - bit
        if curr.child[want] != NULL and curr.child[want].cnt > 0:
            ans |= (1 << b)
            curr = curr.child[want]
        else:
            curr = curr.child[bit]
    return ans`,example:{title:`Maximum XOR Pair in [3, 10, 5, 25] (5-bit binary)`,problemStatement:`Find the maximum XOR of any two numbers in [3, 10, 5, 25].`,input:`3 (00011), 10 (01010), 5 (00101), 25 (11001)`,output:`28 (5 ^ 25 = 00101 ^ 11001 = 11100 = 28)`,steps:[`Insert 3 (00011), 10 (01010), 5 (00101) into Bitwise Trie.`,`Query 25 (11001):`,`Bit 4 (1): want 0 -> exists (3,10,5). ans = 10000.`,`Bit 3 (1): want 0 -> exists (3,5). ans = 11000.`,`Bit 2 (0): want 1 -> exists (5 = 00101). ans = 11100.`,`Bits 1,0: forced along 5 -> 0, 0. Final ans = 11100_2 = 28.`],explanation:`At each bit from MSB to LSB, choosing the opposite bit immediately locks in a 1 in that position of the XOR result.`},code:{title:`Array-Pooled Bitwise Trie (Insert, Erase, Max XOR)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`class BitTrie:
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
        return ans`},references:[{topicId:`bit-manipulation`,label:`Bit Manipulation & Bitmasks`,reason:`Bitwise Trie directly leverages binary MSB-to-LSB bit extraction.`},{topicId:`string-algorithms`,label:`String Algorithms`,reason:`Aho-Corasick generalizes KMP onto a Trie.`}],problems:[{id:`cf-706d`,title:`Vasiliy's Multiset`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/706/D`,rating:`1800`,subtopic:`Bitwise Trie with Insert/Delete/Max-XOR`,hint:`Direct implementation of BitTrie with update(x, +1), update(x, -1), and maxXor(x); don't forget to pre-insert 0!`},{id:`atc-abc287-e`,title:`Karuta`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc287/tasks/abc287_e`,rating:`ABC-E`,subtopic:`String Trie Longest Common Prefix`,hint:`Insert all strings into a Trie tracking passCnt; for each string, deepest node with passCnt >= 2 is its max LCP!`},{id:`cc-subxor`,title:`Subarray XOR Less Than K (Practice)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/XRQRS`,rating:`2100`,subtopic:`Persistent Bitwise Trie`,hint:`Persistent Bitwise Trie answers range [L, R] max XOR, count <= x, and k-th smallest queries.`}]}],r=[{id:`dsu`,section:`ds-algo`,category:`Range Query & Advanced DS`,title:`Disjoint Set Union (DSU / Union-Find)`,tagline:`Path Compression, Union by Size/Rank, O(α(N)) nearly-constant time, Weighted/Bipartite DSU, and Rollback DSU.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:["Disjoint Set Union (DSU) maintains a partition of elements {0..N-1} into disjoint sets under two operations: `find(x)` (return the representative/root of x's set) and `unite(x, y)` (merge the sets containing x and y).","Combining **Path Compression** (flattening tree paths during `find`) with **Union by Size/Rank** (always attaching the smaller tree under the larger tree's root) yields an amortized time complexity of O(α(N)) per operation — where α is the Inverse Ackermann Function, which is <= 4 for every N up to the number of atoms in the observable universe!",`Beyond Kruskal's MST and connected components, DSU solves dynamic connectivity (offline via reverse-time edge addition), bipartite/parity constraints (Weighted DSU), and interval painting (jump-pointer DSU).`],whenToUse:[`Undirected dynamic connectivity (adding edges, checking if u and v are in the same component, tracking component sizes).`,`Kruskal's Minimum Spanning Tree algorithm.`,`Offline deletion problems: reverse time so deletions become insertions!`,`Equivalence relations (e.g., a == b, a != b, or friend/enemy 2-coloring via Weighted DSU).`],commonPitfalls:["Merging raw x and y instead of their roots `rx = find(x), ry = find(y)` — catastrophic bug!","Forgetting `if (rx == ry) return false;` before adding `sz[rx] += sz[ry]` (doubles component size on self-merge!).",`Using Path Compression with Rollback DSU: Rollback DSU MUST use Union by Size ONLY (no path compression), giving O(log N) per op with O(1) undo.`],subConcepts:[{title:`Path Compression & Union by Size`,summary:`The two heuristics that shrink tree height to effectively O(1).`,details:["Path Compression: `return parent[x] == x ? x : parent[x] = find(parent[x]);` points every visited node directly to the root.",`Union by Size: swap(rx, ry) if sz[rx] < sz[ry], then set parent[ry] = rx and sz[rx] += sz[ry].`]},{title:`Weighted / Parity DSU (Bipartite & Difference Constraints)`,summary:`Maintain relative offset/parity between each node and its DSU parent.`,details:["Store `diff[x]` = value(x) - value(parent[x]) (or XOR parity for 2-coloring).","During path compression: `int r = find(p); diff[x] += diff[p]; parent[x] = r;`.","Allows checking consistency of equations like `val[u] - val[v] = w` online in O(α(N))!"]},{title:`DSU with Rollback (Undo)`,summary:"Supports `unite` and `rollback()` in O(log N) for Divide & Conquer on Time.",details:[`Disable path compression; keep union by size so tree height <= log2(N).`,"Push `(ry, sz[rx])` onto a history stack on each merge; rollback pops and restores `parent[ry] = ry; sz[rx] = old_sz;`."]}],complexities:[{operation:`Build (N elements)`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Find / Unite (Path Comp + Size)`,average:`O(α(N)) ≈ O(1)`,worst:`O(α(N)) amort.`,space:`O(1)`},{operation:`Find / Unite / Rollback (No Path Comp)`,average:`O(log N)`,worst:`O(log N)`,space:`O(ops)`}],pseudocodeTitle:`DSU with Path Compression & Union by Size`,pseudocode:`function find(x):
    if parent[x] == x: return x
    parent[x] = find(parent[x])
    return parent[x]

function unite(x, y):
    rx = find(x), ry = find(y)
    if rx == ry: return false
    if size[rx] < size[ry]: swap(rx, ry)
    parent[ry] = rx
    size[rx] += size[ry]
    components -= 1
    return true`,example:{title:`Tracking Connected Components under Edge Additions`,problemStatement:`Start with 5 nodes {1,2,3,4,5}. Unite (1,2), (3,4), (2,4), then check if 1 and 3 are connected.`,input:`N = 5, edges = [(1,2), (3,4), (2,4)]`,output:`Connected = true, component size = 4, total components = 2`,steps:[`Init: parent = [1,2,3,4,5], size = [1,1,1,1,1], comps = 5.`,`unite(1, 2): parent[2] = 1, size[1] = 2, comps = 4.`,`unite(3, 4): parent[4] = 3, size[3] = 2, comps = 3.`,`unite(2, 4): find(2)=1, find(4)=3. parent[3] = 1, size[1] = 4, comps = 2.`,`find(1) == 1 == find(3) -> connected! (And find(3) compresses parent[3] -> 1).`],explanation:`Every merge reduces total component count by 1 iff the endpoints belonged to different sets.`},code:{title:`Clean Production/CP DSU Template (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> parent, sz;
    int components;

    DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    }

    bool unite(int x, int y) {
        x = find(x); y = find(y);
        if (x == y) return false;
        if (sz[x] < sz[y]) swap(x, y);
        parent[y] = x;
        sz[x] += sz[y];
        components--;
        return true;
    }

    bool same(int x, int y) { return find(x) == find(y); }
    int size(int x) { return sz[find(x)]; }
};`,python:`class DSU:
    """Disjoint Set Union with iterative path compression & union by size."""
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.sz = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            nxt = self.parent[x]
            self.parent[x] = root
            x = nxt
        return root

    def unite(self, x: int, y: int) -> bool:
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False
        if self.sz[rx] < self.sz[ry]:
            rx, ry = ry, rx
        self.parent[ry] = rx
        self.sz[rx] += self.sz[ry]
        self.components -= 1
        return True

    def same(self, x: int, y: int) -> bool:
        return self.find(x) == self.find(y)`},references:[{topicId:`mst`,label:`Minimum Spanning Trees`,reason:`Kruskal's MST uses DSU to detect cycles in O(α(V)).`},{topicId:`pattern-dsu-offline`,label:`Offline DSU & Reverse Time Pattern`,reason:`Turns edge deletions into DSU insertions by processing queries backwards.`}],problems:[{id:`cf-25d`,title:`Roads not only in Berland`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/25/D`,rating:`1900`,subtopic:`DSU Cycle Detection & Reconnecting`,hint:`Edges where unite(u, v) returns false are redundant; use them to connect distinct component roots.`},{id:`atc-abc177-d`,title:`Friends`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc177/tasks/abc177_d`,rating:`ABC-D`,subtopic:`Max Component Size in DSU`,hint:`Minimum number of groups equals the size of the largest connected component!`},{id:`cc-dishown`,title:`Dish Owner`,platform:`CodeChef`,url:`https://www.codechef.com/problems/DISHOWN`,rating:`1600`,subtopic:`DSU with Custom Representative`,hint:`Always attach the losing chef's root under the winning chef's root (do not swap by size!).`}]},{id:`fenwick-tree`,section:`ds-algo`,category:`Range Query & Advanced DS`,title:`Fenwick Tree (Binary Indexed Tree)`,tagline:`LSB trick (i & -i), O(log N) point update / prefix sum, range update via diff array, 2D BIT, and BIT Binary Lifting.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`A Fenwick Tree (Binary Indexed Tree / BIT) computes prefix sums and point updates on an array of size N in O(log N) time using ONLY N integers of memory and ~10 lines of code — 3–5x faster in constant factor than a Segment Tree.`,"It exploits the binary representation of 1-based indices: `bit[i]` stores the sum of the range `(i - (i & -i), i]`, whose length equals the Lowest Set Bit of `i`.","To query `prefixSum(i)`, repeatedly strip the lowest set bit (`i -= i & -i`). To update index `i`, repeatedly add the lowest set bit (`i += i & -i`) up to N. Range sum `[L, R]` is simply `query(R) - query(L - 1)`."],whenToUse:[`Point Update + Range Sum/XOR queries (whenever the operation has an inverse like + or ^).`,`Counting inversions, 2D prefix sums with updates, dynamic frequency tables.`,`Finding k-th smallest element (order statistic) in O(log N) via Binary Lifting on a frequency BIT!`],commonPitfalls:["Indexing from 0! Fenwick Tree MUST be 1-indexed because `0 & -0 == 0` causes an infinite loop!",`Trying to use Fenwick Tree for Range Minimum/Maximum Query on arbitrary [L, R] — min/max has NO inverse, so use a Segment Tree instead (BIT only works for prefix min/max).`,"Forgetting `long long` for prefix sums when N = 2*10^5 and A[i] = 10^9."],subConcepts:[{title:`Range Update + Point Query & Range Update + Range Query`,summary:`Combining Difference Arrays with 1 or 2 Fenwick Trees.`,details:["Range Add [L, R] += v, Point Query(i): Store difference array in BIT. `add(L, +v); add(R+1, -v);` Point value = `prefixSum(i)`.",`Range Add [L, R] += v, Range Sum [L, R]: Maintain two BITs (B1 for d[i], B2 for i * d[i]). Prefix sum up to x = x * sum(B1, x) - sum(B2, x).`]},{title:`Binary Lifting on BIT (O(log N) k-th Smallest)`,summary:"Finds smallest index `idx` with `prefixSum(idx) >= k` in ONE O(log N) pass (faster than O(log^2 N) binary search).",details:["Walk powers of 2 from highest bit down to 0: if `pos + (1 << p) <= n` and `bit[pos + (1 << p)] < k`, subtract `bit[...]` from `k` and advance `pos += (1 << p)`.","Answer is `pos + 1`."],keyTakeaway:`Binary lifting on BIT beats PBDS ordered_set by 5x in runtime when values are bounded or coordinate-compressed.`}],complexities:[{operation:`Build (O(N) linear build)`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Point Update / Prefix Query`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`},{operation:`k-th Element (Binary Lifting)`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`},{operation:`2D BIT Update / Query`,average:`O(log N * log M)`,worst:`O(log N * log M)`,space:`O(N * M)`}],pseudocodeTitle:`1-Indexed Fenwick Tree Update, Query & Binary Lifting`,pseudocode:`function add(i, delta):
    while i <= N:
        bit[i] += delta
        i += i & (-i)

function prefixSum(i):
    s = 0
    while i > 0:
        s += bit[i]
        i -= i & (-i)
    return s

function kthElement(k):  // smallest idx with prefixSum(idx) >= k
    pos = 0
    for p = floor(log2(N)) down to 0:
        nxt = pos + (1 << p)
        if nxt <= N and bit[nxt] < k:
            k -= bit[nxt]
            pos = nxt
    return pos + 1`,example:{title:`Tracing prefixSum(7) on a 1-Indexed BIT`,problemStatement:`Show which buckets bit[i] are summed when calling prefixSum(7).`,input:`i = 7 (binary 111)`,output:`bit[7] + bit[6] + bit[4] covers [1..7]`,steps:[`i = 7 (111_2): LSB = 1 -> bit[7] covers [7..7]. Next i = 7 - 1 = 6.`,`i = 6 (110_2): LSB = 2 -> bit[6] covers [5..6]. Next i = 6 - 2 = 4.`,`i = 4 (100_2): LSB = 4 -> bit[4] covers [1..4]. Next i = 4 - 4 = 0.`,`Sum = bit[7] + bit[6] + bit[4] = sum of [1..7] in 3 additions!`],explanation:`Stripping the lowest set bit partitions [1..i] into at most popcount(i) <= log2(N) disjoint power-of-2 ranges.`},code:{title:`Fenwick Tree with Range Query & Binary Lifting (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct Fenwick {
    int n;
    vector<long long> bit;
    Fenwick(int n) : n(n), bit(n + 1, 0) {}

    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }

    long long sum(int i) const {
        long long s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }

    long long rangeSum(int l, int r) const {
        return sum(r) - sum(l - 1);
    }

    // Smallest index i in [1..n] such that sum(i) >= k (requires non-negative values)
    int kth(long long k) const {
        int pos = 0;
        for (int p = 1 << __lg(n); p > 0; p >>= 1) {
            if (pos + p <= n && bit[pos + p] < k) {
                k -= bit[pos + p];
                pos += p;
            }
        }
        return pos + 1;
    }
};`,python:`class Fenwick:
    """1-indexed Binary Indexed Tree with O(log N) kth-element binary lifting."""
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def prefix_sum(self, i: int) -> int:
        s = 0
        while i > 0:
            s += self.bit[i]
            i -= i & -i
        return s

    def range_sum(self, l: int, r: int) -> int:
        return self.prefix_sum(r) - self.prefix_sum(l - 1)

    def kth(self, k: int) -> int:
        pos = 0
        step = 1 << (self.n.bit_length() - 1)
        while step > 0:
            nxt = pos + step
            if nxt <= self.n and self.bit[nxt] < k:
                k -= self.bit[nxt]
                pos = nxt
            step >>= 1
        return pos + 1`},references:[{topicId:`bit-manipulation`,label:`Bit Manipulation`,reason:"Fenwick Tree relies completely on the LSB trick `i & -i`."},{topicId:`segment-tree`,label:`Segment Trees`,reason:`Use Segment Tree when you need non-invertible range ops like RMQ or range assign.`}],problems:[{id:`cf-1354d`,title:`Multiset`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1354/D`,rating:`1900`,subtopic:`BIT Binary Lifting (Strict Memory Limit)`,hint:`Memory limit is 28MB (too tight for PBDS); use a 10^6 Fenwick Tree with kth() binary lifting!`},{id:`atc-abc190-f`,title:`Shift and Inversions`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc190/tasks/abc190_f`,rating:`ABC-F`,subtopic:`Inversion Count with BIT`,hint:`Compute initial inversions with a Fenwick Tree; each cyclic shift adjusts inversions by (N - 1 - 2 * a[i]) in O(1)!`},{id:`cc-spread`,title:`Gravel`,platform:`CodeChef`,url:`https://www.codechef.com/problems/SPREAD`,rating:`1700`,subtopic:`Range Update + Point Query BIT`,hint:`Classic difference-array Fenwick Tree: add(u, k), add(v+1, -k), point query is prefixSum(p).`}]},{id:`segment-tree`,section:`ds-algo`,category:`Range Query & Advanced DS`,title:`Segment Trees & Lazy Propagation`,tagline:`Recursive & Iterative Segment Trees, Range Queries, Lazy Propagation, Walking on SegTree, and Persistent SegTree.`,difficulty:`Advanced`,interviewFrequency:`Medium`,overview:[`A Segment Tree is the Swiss Army knife of competitive programming: a binary tree over an array [0..N-1] where each node stores an associative aggregate (sum, min, max, GCD, max subarray sum, matrix product) of its interval [l, r].`,`Because any query range [ql, qr] decomposes into at most O(log N) disjoint tree nodes (at most 2 per level), both point updates and arbitrary range queries execute in O(log N) time — even for non-invertible operations like min/max/GCD.`,`**Lazy Propagation** extends Segment Trees to support RANGE updates (e.g., add +v to all elements in [ql, qr], or assign =v) in O(log N) by deferring updates to child nodes until a future traversal actually visits them.`],whenToUse:[`Dynamic Range Minimum/Maximum/GCD/Max-Subarray-Sum queries with point or range updates.`,`Finding first index >= L with A[i] >= X in O(log N) via Segment Tree Walk (binary search inside the tree).`,`Historical/versioned range queries (e.g., k-th smallest in subarray [L, R]) -> Persistent Segment Tree.`],commonPitfalls:["Allocating only `2 * N` nodes for a recursive Segment Tree — recursive indexing `2*v` and `2*v+1` requires `4 * N` nodes! (Iterative bottom-up SegTree uses exactly `2 * N`).","Forgetting to call `push(v, l, r)` BEFORE recursing into children during both `update` AND `query` in Lazy Propagation!",`Using wrong identity element for out-of-range return (0 for sum, +INF for min, -INF for max, 0 for GCD).`],subConcepts:[{title:`Lazy Propagation Mechanics`,summary:"Store pending updates in `lazy[v]` and push down only on demand.",details:["When a node's interval [l, r] is completely inside update range [ql, qr]: update `tree[v]` immediately and accumulate the update into `lazy[v]`, then return without touching children.","Whenever we descend into children of `v`, call `push(v, l, r)`: apply `lazy[v]` to `tree[2v]`, `lazy[2v]`, `tree[2v+1]`, `lazy[2v+1]`, and reset `lazy[v] = 0`.","For combined range-multiply + range-add, maintain affine tag `(mul, add)` where applying `(m2, a2)` to `(m1, a1)` gives `(m1*m2, a1*m2 + a2)`."]},{title:`Walking on Segment Tree (O(log N) Search)`,summary:`Avoids O(log^2 N) binary search + query by descending directly.`,details:[`Example: Find leftmost index with A[i] >= X using a Max Segment Tree.`,"At node v, if `tree[v] < X` return -1. If leaf return l. If `tree[2v] >= X` go left, else go right!"]},{title:`Persistent Segment Tree & Merge Sort Tree`,summary:`Advanced variants for offline/online 2D & k-th smallest range queries.`,details:[`Persistent SegTree: Each point update creates only O(log N) new nodes along the root-to-leaf path, sharing all unchanged subtrees with the previous version. Answers k-th smallest in A[L..R] in O(log N)!`,`Merge Sort Tree: Each node stores a sorted vector of its interval; answers "count elements <= K in [L, R]" in O(log^2 N) via binary search.`]}],complexities:[{operation:`Build`,average:`O(N)`,worst:`O(N)`,space:`O(4N) rec / O(2N) iter`},{operation:`Point Update / Range Query`,average:`O(log N)`,worst:`O(log N)`,space:`O(log N) stack`},{operation:`Range Update (Lazy Prop)`,average:`O(log N)`,worst:`O(log N)`,space:`O(4N)`},{operation:`Persistent Point Update`,average:`O(log N)`,worst:`O(log N)`,space:`O(log N) per update`}],pseudocodeTitle:`Lazy Propagation Segment Tree (Range Add & Range Sum)`,pseudocode:`function push(v, l, r):
    if lazy[v] != 0:
        mid = (l + r) / 2
        tree[2*v]   += lazy[v] * (mid - l + 1)
        lazy[2*v]   += lazy[v]
        tree[2*v+1] += lazy[v] * (r - mid)
        lazy[2*v+1] += lazy[v]
        lazy[v] = 0

function rangeAdd(v, l, r, ql, qr, val):
    if qr < l or r < ql: return
    if ql <= l and r <= qr:
        tree[v] += val * (r - l + 1)
        lazy[v] += val
        return
    push(v, l, r)
    mid = (l + r) / 2
    rangeAdd(2*v, l, mid, ql, qr, val)
    rangeAdd(2*v+1, mid+1, r, ql, qr, val)
    tree[v] = tree[2*v] + tree[2*v+1]`,example:{title:`Range Add +5 on [1, 3] then Query Sum [2, 4]`,problemStatement:`Array A = [1, 2, 3, 4, 5] (0-indexed). Add 5 to indices [1..3], then query sum of [2..4].`,input:`A = [1, 2, 3, 4, 5]; update([1,3], +5); query([2,4])`,output:`22 (elements become [1, 7, 8, 9, 5], sum[2..4] = 8+9+5 = 22)`,steps:[`Root [0..4] splits to [0..2] and [3..4].`,`Update [1..3] hits [1..2] (full cover: tree += 5*2, lazy += 5) and [3..3] (full cover: tree += 5, lazy += 5). Pull up updates parent sums.`,`Query [2..4] enters [1..2] -> calls push() which propagates +5 to [1..1] and [2..2], then returns [2..2] = 8.`,`Query [2..4] also takes full [3..4] = 9 + 5 = 14. Total = 8 + 14 = 22.`],explanation:`Lazy tags stay paused at [1..2] until a query partially overlaps [1..2], keeping every operation O(log N).`},code:{title:`Lazy Segment Tree (Range Add + Range Sum) in C++ & Python`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct LazySegTree {
    int n;
    vector<long long> tree, lazy;

    LazySegTree(const vector<long long>& a) : n(a.size()), tree(4 * n), lazy(4 * n) {
        build(1, 0, n - 1, a);
    }

    void build(int v, int l, int r, const vector<long long>& a) {
        if (l == r) { tree[v] = a[l]; return; }
        int m = (l + r) / 2;
        build(2 * v, l, m, a);
        build(2 * v + 1, m + 1, r, a);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }

    void apply(int v, int l, int r, long long val) {
        tree[v] += val * (r - l + 1);
        lazy[v] += val;
    }

    void push(int v, int l, int r) {
        if (lazy[v] != 0) {
            int m = (l + r) / 2;
            apply(2 * v, l, m, lazy[v]);
            apply(2 * v + 1, m + 1, r, lazy[v]);
            lazy[v] = 0;
        }
    }

    void update(int v, int l, int r, int ql, int qr, long long val) {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { apply(v, l, r, val); return; }
        push(v, l, r);
        int m = (l + r) / 2;
        update(2 * v, l, m, ql, qr, val);
        update(2 * v + 1, m + 1, r, ql, qr, val);
        tree[v] = tree[2 * v] + tree[2 * v + 1];
    }

    long long query(int v, int l, int r, int ql, int qr) {
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[v];
        push(v, l, r);
        int m = (l + r) / 2;
        return query(2 * v, l, m, ql, qr) + query(2 * v + 1, m + 1, r, ql, qr);
    }
};`,python:`class LazySegTree:
    """Range Add + Range Sum Segment Tree with Lazy Propagation (0-indexed)."""
    def __init__(self, arr: list[int]):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, arr)

    def _build(self, v: int, l: int, r: int, arr: list[int]) -> None:
        if l == r:
            self.tree[v] = arr[l]
            return
        m = (l + r) // 2
        self._build(2 * v, l, m, arr)
        self._build(2 * v + 1, m + 1, r, arr)
        self.tree[v] = self.tree[2 * v] + self.tree[2 * v + 1]

    def _apply(self, v: int, l: int, r: int, val: int) -> None:
        self.tree[v] += val * (r - l + 1)
        self.lazy[v] += val

    def _push(self, v: int, l: int, r: int) -> None:
        if self.lazy[v] != 0:
            m = (l + r) // 2
            self._apply(2 * v, l, m, self.lazy[v])
            self._apply(2 * v + 1, m + 1, r, self.lazy[v])
            self.lazy[v] = 0

    def update(self, ql: int, qr: int, val: int, v: int = 1, l: int = 0, r: int = -1) -> None:
        if r == -1: r = self.n - 1
        if qr < l or r < ql: return
        if ql <= l and r <= qr:
            self._apply(v, l, r, val)
            return
        self._push(v, l, r)
        m = (l + r) // 2
        self.update(ql, qr, val, 2 * v, l, m)
        self.update(ql, qr, val, 2 * v + 1, m + 1, r)
        self.tree[v] = self.tree[2 * v] + self.tree[2 * v + 1]

    def query(self, ql: int, qr: int, v: int = 1, l: int = 0, r: int = -1) -> int:
        if r == -1: r = self.n - 1
        if qr < l or r < ql: return 0
        if ql <= l and r <= qr: return self.tree[v]
        self._push(v, l, r)
        m = (l + r) // 2
        return self.query(ql, qr, 2 * v, l, m) + self.query(ql, qr, 2 * v + 1, m + 1, r)`},references:[{topicId:`fenwick-tree`,label:`Fenwick Tree (BIT)`,reason:`Simpler & faster alternative when only point-update + prefix-sum is needed.`},{topicId:`sparse-table`,label:`Sparse Table & RMQ`,reason:`Faster O(1) query alternative for static (no-update) RMQ.`},{topicId:`trees-binary-trees`,label:`Trees & Binary Trees`,reason:`Combine Segment Tree with Euler Tour or Heavy-Light Decomposition for tree path/subtree queries.`}],problems:[{id:`cf-339d`,title:`Xenia and Bit Operations`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/339/D`,rating:`1700`,subtopic:`Point-Update Segment Tree`,hint:`Alternate OR and XOR by level height as you pull up from leaves to root.`},{id:`cf-52c`,title:`Circular RMQ`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/52/C`,rating:`2200`,subtopic:`Lazy Propagation (Range Add + Range Min)`,hint:`If l > r (wraps around), split into two ranges [l, n-1] and [0, r] on a Lazy Min SegTree.`},{id:`atc-acl-j`,title:`Segment Tree (AtCoder Library Practice J)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/practice2/tasks/practice2_j`,rating:`ACL-J`,subtopic:`Segment Tree Binary Search Walk`,hint:`Use max-segtree walk to find smallest index >= X with A[i] >= V in O(log N).`}]},{id:`sparse-table`,section:`ds-algo`,category:`Range Query & Advanced DS`,title:`Sparse Table & RMQ`,tagline:`O(N log N) precomputation for O(1) Range Minimum/Maximum/GCD queries on static arrays.`,difficulty:`Intermediate`,interviewFrequency:`CP-Focused`,overview:["A Sparse Table answers Range Queries on an immutable (static) array in O(1) time for **idempotent** operations — operations where overlapping intervals do not affect the result: `op(x, x) == x` (min, max, GCD, bitwise AND, bitwise OR).","We precompute `st[k][i]` = aggregate of subarray `[i, i + 2^k - 1]` for all `0 <= k <= floor(log2 N)`. Each level is built from the previous level in O(N): `st[k][i] = op(st[k-1][i], st[k-1][i + 2^(k-1)])`.","To query `[L, R]` of length `len = R - L + 1`, let `k = floor(log2(len))`. Cover `[L, R]` with TWO overlapping power-of-2 blocks: `[L, L + 2^k - 1]` and `[R - 2^k + 1, R]`, returning `op(st[k][L], st[k][R - 2^k + 1])` in O(1)!"],whenToUse:[`Static arrays (zero updates) with up to 10^6+ Range Min/Max/GCD/AND/OR queries.`,`O(1) LCA queries via Euler Tour + RMQ Sparse Table!`,"Binary searching the farthest index `r` where `gcd(L..r) == g` or `max(L..r) <= X` in O(log N) per query."],commonPitfalls:[`Using O(1) overlapping Sparse Table query for SUM or XOR — sum/XOR are NOT idempotent, so overlapping elements get double-counted! (Sum needs O(log N) disjoint decomposition or just Prefix Sums).`,"Memory layout cache miss: store `st[k][i]` (k as outer index, i as inner index) rather than `st[i][k]` for dramatically faster build due to sequential memory access!"],subConcepts:[{title:`Idempotence Requirement`,summary:`Why min/max/GCD/AND/OR work in O(1) while sum/product do not.`,details:[`Two blocks of length 2^k covering [L, R] may overlap in the middle.`,`Because min(A, B) = min(A_left, A_overlap, B_right) = min(min(A_left, A_overlap), min(A_overlap, B_right)), overlap is harmless.`]},{title:`Precomputing floor(log2(len))`,summary:"Avoid floating-point `log2()` precision issues and overhead.",details:["In C++: use `__lg(len)` or `31 - __builtin_clz(len)` (O(1) single CPU instruction).","In Python: `len.bit_length() - 1`."]}],complexities:[{operation:`Build`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N log N)`},{operation:`Idempotent Query (min/max/GCD/AND/OR)`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Non-idempotent Query (sum)`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`}],pseudocodeTitle:`Sparse Table Build & O(1) RMQ`,pseudocode:`// Build
for i = 0 to N - 1: st[0][i] = A[i]
for k = 1 to floor(log2(N)):
    for i = 0 to N - (1 << k):
        st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))])

// Query [L, R] in O(1)
function query(L, R):
    k = floor(log2(R - L + 1))
    return min(st[k][L], st[k][R - (1 << k) + 1])`,example:{title:`O(1) Range Minimum Query on [7, 2, 3, 0, 5, 10, 3, 12]`,problemStatement:`Query minimum in [1, 6] using a Sparse Table.`,input:`A = [7, 2, 3, 0, 5, 10, 3, 12], L = 1, R = 6`,output:`0`,steps:[`Length = 6 - 1 + 1 = 6. k = floor(log2(6)) = 2 (2^2 = 4).`,`Left block [1..4]: st[2][1] = min(2, 3, 0, 5) = 0.`,`Right block [3..6]: st[2][3] = min(0, 5, 10, 3) = 0.`,`Return min(st[2][1], st[2][3]) = min(0, 0) = 0.`],explanation:`Notice indices 3 and 4 are covered by both blocks, which is completely safe because min is idempotent.`},code:{title:`Sparse Table for O(1) RMQ (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct SparseTable {
    int n, K;
    vector<vector<int>> st;

    SparseTable(const vector<int>& a) : n(a.size()), K(__lg(n) + 1), st(K, vector<int>(n)) {
        st[0] = a;
        for (int k = 1; k < K; ++k)
            for (int i = 0; i + (1 << k) <= n; ++i)
                st[k][i] = min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    }

    int query(int l, int r) const { // 0-indexed inclusive [l, r]
        int k = __lg(r - l + 1);
        return min(st[k][l], st[k][r - (1 << k) + 1]);
    }
};`,python:`class SparseTable:
    """O(N log N) build, O(1) Range Minimum Query on static array."""
    def __init__(self, arr: list[int]):
        n = len(arr)
        K = n.bit_length()
        self.st = [arr[:]]
        for k in range(1, K):
            prev = self.st[k - 1]
            half = 1 << (k - 1)
            row = [min(prev[i], prev[i + half]) for i in range(n - (1 << k) + 1)]
            self.st.append(row)

    def query(self, l: int, r: int) -> int:
        k = (r - l + 1).bit_length() - 1
        return min(self.st[k][l], self.st[k][r - (1 << k) + 1])`},references:[{topicId:`segment-tree`,label:`Segment Trees`,reason:`Use Segment Tree instead if the array receives updates.`},{topicId:`trees-binary-trees`,label:`Trees & Binary Trees`,reason:`Binary Lifting on trees uses the exact same 2^k doubling table idea.`}],problems:[{id:`cf-475d`,title:`CGCDSSQ`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/475/D`,rating:`2000`,subtopic:`GCD Sparse Table + Binary Search`,hint:`For fixed L, gcd(L..r) changes at most log2(A[L]) times as r increases; binary search each jump with a GCD Sparse Table!`},{id:`cf-1548b`,title:`Integers Have Friends`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1548/B`,rating:`1800`,subtopic:`Difference Array + GCD Sparse Table`,hint:`Longest subarray where all elements are equal mod m (m >= 2) <=> longest subarray of |a[i+1]-a[i]| with GCD >= 2!`},{id:`cc-frq`,title:`Chef and Array (FRMQ)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/FRMQ`,rating:`1800`,subtopic:`Classic O(1) RMQ with 10^8 Queries`,hint:`M = 10^8 queries means O(log N) SegTree TLEs — O(1) Sparse Table is mandatory!`}]}],i=[{id:`graph-representations-traversals`,section:`ds-algo`,category:`Graphs & Network Flow`,title:`Graph Representations, BFS & DFS`,tagline:`Adjacency List vs Matrix, Connected Components, Bipartite Coloring, Cycle Detection, Multi-source BFS & 0-1 BFS.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`A Graph G = (V, E) models pairwise relationships between vertices V connected by directed or undirected, weighted or unweighted edges E. Almost every grid, state machine, dependency DAG, or social network is a graph.`,`**Breadth-First Search (BFS)** explores vertices layer-by-layer using a Queue, guaranteeing the **shortest path** (minimum edges) in unweighted graphs in O(V + E). Variants include **Multi-Source BFS** (enqueue all sources at dist=0) and **0-1 BFS** (using a Deque for graphs with edge weights in {0, 1} in O(V + E)!).`,`**Depth-First Search (DFS)** plunges as deep as possible via recursion or a stack, producing DFS spanning trees with Tree, Back, Forward, and Cross edges — the exact structural foundation of cycle detection, topological sorting, bridges, and strongly connected components.`],whenToUse:["Adjacency List (`vector<vector<int>>`): Default for sparse graphs (E << V^2), uses O(V + E) memory.","Adjacency Matrix (`int g[V][V]`): Only for dense graphs with V <= 500 or Floyd-Warshall / Matrix Exponentiation.",`BFS: Unweighted shortest path, minimum steps/moves, level-by-level expansion, bipartite check.`,`DFS: Connectivity, cycle detection (directed 3-color vs undirected parent check), tree traversals, backtracking.`],commonPitfalls:[`Marking nodes visited when POPPING from BFS queue instead of when PUSHING — pushes duplicates into queue and blows up time/memory!`,`Using 2-state visited[] for Directed Graph cycle detection — WRONG! A diamond DAG (1->2, 1->3, 2->4, 3->4) revisits 4 without a cycle. Directed cycle detection MUST use 3 colors (0=unvisited, 1=in current recursion stack, 2=finished).`,"Forgetting disconnected graphs: always loop `for (int i = 1; i <= n; ++i) if (!vis[i]) dfs(i);`."],subConcepts:[{title:`Directed vs Undirected Cycle Detection`,summary:`Parent tracking for undirected graphs; 3-color recursion stack for directed graphs.`,details:["Undirected: A cycle exists iff DFS sees a visited neighbor `v != parent`.","Directed: Maintain `state[u] in {0, 1, 2}`. A cycle exists iff DFS sees an edge `u -> v` with `state[v] == 1` (a Back Edge to an active ancestor)."]},{title:`Bipartite Graph Check (2-Coloring)`,summary:`A graph is bipartite iff it contains NO odd-length cycles.`,details:["Run BFS/DFS coloring start node 0 and every neighbor `1 - color[u]`.",`If any edge connects two nodes of the SAME color, the graph is NOT bipartite.`]},{title:`0-1 BFS (O(V + E) Shortest Path for {0, 1} Weights)`,summary:`Beats O((V+E) log V) Dijkstra when weights are only 0 and 1.`,details:["Use a Deque. When relaxing edge (u, v, w): if `dist[u] + w < dist[v]`, update `dist[v]`.","If `w == 0`, push `v` to the FRONT of the deque; if `w == 1`, push `v` to the BACK. Deque stays sorted by distance!"]}],complexities:[{operation:`BFS / DFS (Adjacency List)`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`},{operation:`BFS / DFS (Adjacency Matrix)`,average:`O(V^2)`,worst:`O(V^2)`,space:`O(V^2)`},{operation:`0-1 BFS (Deque)`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`}],pseudocodeTitle:`0-1 BFS & Directed 3-Color Cycle Detection`,pseudocode:`// 0-1 BFS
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
    return false`,example:{title:`Bipartite Check on 4-Cycle vs 3-Cycle`,problemStatement:`Test if a 4-cycle (1-2-3-4-1) and a triangle (1-2-3-1) are bipartite.`,input:`Cycle 1-2-3-4-1 vs Triangle 1-2-3-1`,output:`4-cycle: Bipartite (true); Triangle: Not Bipartite (false)`,steps:[`4-cycle: color[1]=0 -> color[2]=1, color[4]=1 -> from 2, color[3]=0 -> from 4, neighbor 3 already has color 0 != 1 -> Valid!`,`Triangle: color[1]=0 -> color[2]=1, color[3]=1 -> edge (2, 3) has color[2] == color[3] == 1 -> Conflict! Return false.`],explanation:`Any odd cycle forces two adjacent nodes to share a color.`},code:{title:`Bipartite BFS + 0-1 BFS Template (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`from collections import deque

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
    return dist`},references:[{topicId:`stacks-queues`,label:`Stacks, Queues & Deques`,reason:`Queues power BFS; Deques power 0-1 BFS.`},{topicId:`pattern-bfs-shortest-state`,label:`BFS State-Space & Multi-Source Pattern`,reason:`Applies BFS/0-1 BFS to grids and implicit state graphs.`}],problems:[{id:`cf-687a`,title:`NP-Hard Problem`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/687/A`,rating:`1500`,subtopic:`Bipartite 2-Coloring`,hint:`Vertex cover partition into two independent sets is literally checking if the graph is bipartite.`},{id:`atc-abc176-d`,title:`Wizard in Maze`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc176/tasks/abc176_d`,rating:`ABC-D`,subtopic:`0-1 BFS on Grid`,hint:`Walking to 4 neighbors has cost 0; warping to a 5x5 neighborhood has cost 1 -> run 0-1 BFS!`},{id:`cc-reverse`,title:`Chef and Reversing`,platform:`CodeChef`,url:`https://www.codechef.com/problems/REVERSE`,rating:`1500`,subtopic:`0-1 BFS Directed Graph`,hint:`Add original directed edge (u -> v) with weight 0 and reversed edge (v -> u) with weight 1.`}]},{id:`topological-scc`,section:`ds-algo`,category:`Graphs & Network Flow`,title:`Topological Sort, Bridges, Articulation & SCC`,tagline:`Kahn's Algorithm, Kosaraju & Tarjan SCC, Condensation DAG, Tarjan Bridges/Articulation Points, and 2-SAT.`,difficulty:`Advanced`,interviewFrequency:`High`,overview:[`**Topological Sort** orders vertices of a Directed Acyclic Graph (DAG) so every edge u -> v has u before v. Kahn's BFS algorithm (tracking in-degrees) simultaneously detects cycles (if output size < V) and finds the lexicographically smallest order (using a min-heap instead of queue).`,`**Strongly Connected Components (SCC)** partition any directed graph into maximal subsets where every node can reach every other node. Contracting each SCC into a single super-node produces a **Condensation DAG**, turning cyclic directed graph problems into DAG DP!`,`**Bridges & Articulation Points** (Tarjan's low-link algorithm) find critical edges/vertices whose removal disconnects an undirected graph in a single O(V + E) DFS pass.`],whenToUse:[`Task scheduling, course prerequisites, build dependency order, DAG DP -> Topological Sort.`,`Any directed graph reachability/DP problem with cycles -> Tarjan/Kosaraju SCC + Condensation DAG.`,"Boolean satisfiability with 2 literals per clause `(x OR y)` -> Implication graph + SCC (**2-SAT** in O(V + E)!).",`Network reliability / finding biconnected components -> Tarjan's Bridges & Articulation Points.`],commonPitfalls:["In Tarjan's Bridges with parallel (multi) edges: skipping `if (v == parent)` skips ALL edges to parent — track `parent_edge_id` instead of `parent_vertex` when multi-edges exist!","In Tarjan's SCC: only update `low[u] = min(low[u], tin[v])` for visited node `v` IF `v` is currently ON the recursion stack (`inStack[v] == true`), NEVER for cross-edges to already-finished SCCs!",`Forgetting that Kosaraju's second DFS runs on the TRANSPOSED (reversed) graph in reverse postorder.`],subConcepts:[{title:`Kahn's Algorithm (BFS Topological Sort)`,summary:`Peel off 0-indegree nodes iteratively; detects cycles automatically.`,details:["Compute `indeg[v]` for all vertices. Push all vertices with `indeg == 0` into a queue (or min-heap for lexicographical order).","Pop u, append to topo, decrement `indeg[v]` for each neighbor v; if `indeg[v] == 0`, push v.","If `topo.size() < V`, the graph has a cycle!"]},{title:`Tarjan's SCC & 2-SAT`,summary:`Single-DFS SCC computation and linear-time boolean 2-SAT solver.`,details:["Tarjan maintains `tin[u]` (discovery time) and `low[u]` (earliest reachable `tin` on stack). When `low[u] == tin[u]`, u is the root of an SCC — pop stack until u.","2-SAT: Clause `(a OR b)` becomes two implications `(!a -> b)` and `(!b -> a)`. Unsatisfiable iff `comp[x] == comp[!x]`. Otherwise assign `x = (comp[x] < comp[!x])` (Tarjan outputs SCCs in reverse topological order!)."]},{title:`Tarjan's Bridges & Articulation Points`,summary:`Low-link values identify cut edges and cut vertices in O(V + E).`,details:["Edge (u, v) is a **Bridge** iff `low[v] > tin[u]` (no back-edge from v's subtree reaches u or above).","Non-root vertex u is an **Articulation Point** iff it has a child v with `low[v] >= tin[u]`. Root is an articulation point iff it has >= 2 DFS children."]}],complexities:[{operation:`Kahn's / DFS Topological Sort`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`},{operation:`Tarjan / Kosaraju SCC`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`},{operation:`Tarjan Bridges / Articulation Points`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`},{operation:`2-SAT Solver`,average:`O(Vars + Clauses)`,worst:`O(Vars + Clauses)`,space:`O(Vars + Clauses)`}],pseudocodeTitle:`Tarjan's Strongly Connected Components (Single DFS)`,pseudocode:`function tarjan(u):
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
        until w == u`,example:{title:`Kahn's Topological Sort on Course Dependencies`,problemStatement:`Courses 0->1, 0->2, 1->3, 2->3. Find a valid topological ordering.`,input:`V = 4, Edges = [(0,1), (0,2), (1,3), (2,3)]`,output:`[0, 1, 2, 3]`,steps:[`indeg = [0, 1, 1, 2]. Queue = [0].`,`Pop 0 -> topo = [0]. Decrement indeg[1]=0, indeg[2]=0 -> Queue = [1, 2].`,`Pop 1 -> topo = [0, 1]. Decrement indeg[3]=1.`,`Pop 2 -> topo = [0, 1, 2]. Decrement indeg[3]=0 -> Queue = [3].`,`Pop 3 -> topo = [0, 1, 2, 3]. Size == 4 -> Valid DAG!`],explanation:`Every prerequisite is emitted strictly before any course that depends on it.`},code:{title:`Kahn's Topological Sort & Tarjan's SCC (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`from collections import deque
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
    return scc_cnt, comp`},references:[{topicId:`graph-representations-traversals`,label:`Graph Traversals (BFS & DFS)`,reason:`DFS discovery/finish times directly enable Tarjan's SCC & Bridges.`},{topicId:`dynamic-programming`,label:`Dynamic Programming`,reason:`DAG DP runs directly over Topological Sort or SCC Condensation DAG.`}],problems:[{id:`cf-510c`,title:`Fox And Names`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/510/C`,rating:`1600`,subtopic:`Topological Sort (Alien Dictionary)`,hint:`Compare adjacent words to add directed character edges; watch out for prefix-after-longer-word contradiction!`},{id:`cf-427c`,title:`Checkposts`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/427/C`,rating:`1700`,subtopic:`Strongly Connected Components`,hint:`Find SCCs; in each SCC pick the minimum-cost vertex and multiply the counts of min-cost vertices across all SCCs.`},{id:`atc-acl-g`,title:`SCC (AtCoder Library Practice G)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/practice2/tasks/practice2_g`,rating:`ACL-G`,subtopic:`Tarjan / Kosaraju SCC Topological Order`,hint:`Tarjan outputs SCCs in reverse topological order — simply reverse the list of components!`}]},{id:`shortest-paths`,section:`ds-algo`,category:`Graphs & Network Flow`,title:`Shortest Path Algorithms`,tagline:`Dijkstra (O((V+E) log V)), Bellman-Ford (Negative Weights & Cycles), Floyd-Warshall (APSP), and Johnson's Algorithm.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`Choosing the right shortest-path algorithm depends strictly on two properties: (1) Single-Source vs All-Pairs, and (2) Edge Weight Domain (unweighted -> BFS; {0,1} -> 0-1 BFS; non-negative -> Dijkstra; negative edges -> Bellman-Ford / SPFA; small V <= 500 All-Pairs -> Floyd-Warshall).`,"**Dijkstra's Algorithm** greedily settles the closest unsettled vertex using a Min-Heap. Because all edge weights are >= 0, once a vertex `u` is popped at its minimum distance, no future path can ever improve `dist[u]`.",`**Bellman-Ford** relaxes all E edges V - 1 times in O(VE), handling negative weights and detecting negative cycles on a V-th relaxation pass. **Floyd-Warshall** computes All-Pairs Shortest Paths in 4 lines of O(V^3) DP.`],whenToUse:[`Non-negative weighted single-source shortest path -> Dijkstra with Min-Heap.`,`Negative edge weights or negative cycle detection -> Bellman-Ford.`,`All-pairs shortest paths or transitive closure with V <= 500 -> Floyd-Warshall.`,`Shortest path on a DAG (even with negative weights!) -> O(V + E) DP in Topological Order!`],commonPitfalls:[`Running Dijkstra on graphs with negative edges — can produce WRONG answers or exponential runtime!`,"Forgetting the stale-entry check `if (d > dist[u]) continue;` after popping from Dijkstra's priority queue -> degrades to O(E^2) TLE on dense/crafted graphs!","Putting the `k` loop INSIDE the `i, j` loops in Floyd-Warshall — `k` (intermediate vertex) MUST be the OUTERMOST loop!","Using `INT_MAX` (2*10^9) instead of `1e18` (`long long`) when path sums exceed 32-bit integers."],subConcepts:[{title:`Dijkstra with Lazy Priority Queue`,summary:`Push new (dist, v) pairs without decrease-key; skip outdated entries on pop.`,details:["Check `if (d > dist[u]) continue;` immediately upon popping `(d, u)`.","To reconstruct the actual shortest path, maintain `parent[v] = u` whenever `dist[v]` improves."]},{title:`Bellman-Ford & Negative Cycle Detection`,summary:`Relaxes all edges V - 1 times; any V-th relaxation proves a reachable negative cycle.`,details:[`Shortest simple path has at most V - 1 edges. After V - 1 rounds, all shortest paths are converged unless a negative cycle exists.`,`To check if a negative cycle lies specifically on a path from S to T, run BFS/DFS from nodes relaxed on the V-th pass to see if T is reachable.`]},{title:`Floyd-Warshall (DP over Intermediate Vertices)`,summary:`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for k = 1..V.`,details:["Invariant: After iteration k, `dist[i][j]` is the shortest path from i to j using ONLY intermediate vertices in {1..k}.","Also detects negative cycles: if `dist[i][i] < 0` for any i, vertex i is on a negative cycle."]}],complexities:[{operation:`Dijkstra (Binary Heap)`,average:`O((V + E) log V)`,worst:`O((V + E) log V)`,space:`O(V + E)`},{operation:`Bellman-Ford`,average:`O(V * E)`,worst:`O(V * E)`,space:`O(V + E)`},{operation:`Floyd-Warshall (APSP)`,average:`O(V^3)`,worst:`O(V^3)`,space:`O(V^2)`},{operation:`DAG Shortest Path (Topo DP)`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V + E)`}],pseudocodeTitle:`Dijkstra's Algorithm & Floyd-Warshall`,pseudocode:`// Dijkstra (non-negative weights)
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
            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`,example:{title:`Dijkstra from Node 1 on Weighted Graph`,problemStatement:`Edges: 1-2(4), 1-3(1), 3-2(2), 2-4(1), 3-4(5). Find shortest distances from node 1.`,input:`src = 1, 4 nodes`,output:`dist = [_, 0, 3, 1, 4]`,steps:[`Start: dist[1]=0, pq=[(0,1)].`,`Pop (0,1): relax 2->4, 3->1. pq=[(1,3), (4,2)].`,`Pop (1,3): relax 2->min(4, 1+2)=3, 4->1+5=6. pq=[(3,2), (4,2), (6,4)].`,`Pop (3,2): relax 4->min(6, 3+1)=4. pq=[(4,2), (4,4), (6,4)].`,`Pop (4,2): d=4 > dist[2]=3 -> SKIP stale entry!`,`Pop (4,4): no better edges. Pop (6,4): stale -> SKIP. Done!`],explanation:`Notice how (4,2) was pushed earlier and skipped cleanly once (3,2) settled node 2.`},code:{title:`Dijkstra with Path Reconstruction (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import heapq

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
    return dist, parent`},references:[{topicId:`heaps-priority-queues`,label:`Heaps & Priority Queues`,reason:`Min-Heap extracts the closest unsettled node in O(log V).`},{topicId:`pattern-shortest-path-layered`,label:`Layered Graphs / State-Space Dijkstra Pattern`,reason:`Extends Dijkstra to states like (node, coupons_left) or (node, parity).`}],problems:[{id:`cf-20c`,title:`Dijkstra?`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/20/C`,rating:`1900`,subtopic:`Dijkstra + Path Reconstruction`,hint:`Classic Dijkstra from 1 to N using 64-bit distances and parent[] pointer backtracking.`},{id:`cf-295b`,title:`Greg and Graph`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/295/B`,rating:`1700`,subtopic:`Reverse-Order Floyd-Warshall`,hint:"Instead of deleting vertices, add them in REVERSE order — each newly added vertex is the next `k` in Floyd-Warshall!"},{id:`atc-abc061-d`,title:`Score Attack`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc061/tasks/abc061_d`,rating:`ABC-D`,subtopic:`Bellman-Ford Negative Cycle Reachability`,hint:`Negate edge weights and run Bellman-Ford; check specifically if a negative cycle can reach vertex N.`}]},{id:`mst`,section:`ds-algo`,category:`Graphs & Network Flow`,title:`Minimum Spanning Trees (MST)`,tagline:`Cut Property, Cycle Property, Kruskal's Algorithm (DSU), Prim's Algorithm (Heap), and Second-Best MST.`,difficulty:`Intermediate`,interviewFrequency:`High`,overview:[`A Spanning Tree of a connected undirected graph connects all V vertices using exactly V - 1 edges with no cycles. A **Minimum Spanning Tree (MST)** minimizes the sum of edge weights.`,`Two fundamental theorems make greedy MST algorithms 100% optimal: (1) **Cut Property**: the minimum-weight edge crossing ANY cut (S, V\\S) belongs to some MST; (2) **Cycle Property**: the heaviest edge in ANY cycle can safely be excluded.`,`**Kruskal's Algorithm** sorts edges by weight and greedily adds an edge iff its endpoints are in different DSU components — O(E log E), ideal for sparse graphs. **Prim's Algorithm** grows a single tree from a root using a Min-Heap — O((V + E) log V), or O(V^2) without heap for dense graphs (like complete Euclidean graphs with V = 5000).`],whenToUse:[`Connecting all nodes/cities/servers with minimum total cost.`,`Minimizing the MAXIMUM edge weight on a path between u and v (Minimax Path always lies on the MST!).`,"Clustering into K components with maximum inter-cluster distance -> stop Kruskal's when `components == K`!"],commonPitfalls:["Forgetting to check if the graph is actually connected (`edgesUsed == V - 1`) before claiming an MST exists.",`Using Kruskal's on a complete graph of V = 5000 (E = 1.25 * 10^7 edges -> MLE/TLE sorting edges): use O(V^2) Prim's without storing the edge list!`],subConcepts:[{title:`Kruskal's Algorithm vs Prim's Algorithm`,summary:`Edge-centric DSU vs Vertex-centric Priority Queue.`,details:["Kruskal: Sort E edges O(E log E), iterate and `if (dsu.unite(u, v)) cost += w;`. Super clean in CP.","Prim (Dense O(V^2)): Maintain `minEdge[v]` array; in each of V iterations, scan for unvisited vertex with smallest `minEdge[v]` and relax all neighbors in O(V). Zero heap, zero edge storage!"]},{title:`MST Minimax Property & Second-Best MST`,summary:`Powerful corollaries of the Cycle Property.`,details:[`Minimax Path: The path between u and v in the MST minimizes the maximum edge weight among ALL paths between u and v.`,`Second-Best MST: Differs from the MST by swapping exactly ONE non-MST edge (u, v, w) for the heaviest MST edge on the tree path between u and v (found via Binary Lifting in O(log V))!`]}],complexities:[{operation:`Kruskal's Algorithm (DSU)`,average:`O(E log E)`,worst:`O(E log E)`,space:`O(V + E)`},{operation:`Prim's (Binary Heap)`,average:`O((V + E) log V)`,worst:`O((V + E) log V)`,space:`O(V + E)`},{operation:`Prim's (Dense Array, no Heap)`,average:`O(V^2)`,worst:`O(V^2)`,space:`O(V)`}],pseudocodeTitle:`Kruskal's MST Algorithm`,pseudocode:`function kruskal(V, edges):
    sort edges by weight ascending
    dsu = DSU(V)
    mstWeight = 0, used = 0
    for (u, v, w) in edges:
        if dsu.unite(u, v):
            mstWeight += w
            used += 1
            if used == V - 1: break
    return (used == V - 1) ? mstWeight : IMPOSSIBLE`,example:{title:`Kruskal's MST on 4-Vertex Graph`,problemStatement:`Edges: (1,2,1), (2,3,2), (1,3,3), (3,4,4), (2,4,5). Find MST weight.`,input:`V = 4, 5 weighted edges`,output:`MST Weight = 7 using edges (1,2), (2,3), (3,4)`,steps:[`Sorted edges: (1,2,1), (2,3,2), (1,3,3), (3,4,4), (2,4,5).`,`Take (1,2,1): unite(1,2) ok -> weight=1, used=1.`,`Take (2,3,2): unite(2,3) ok -> weight=3, used=2.`,`Skip (1,3,3): find(1)==find(3) -> would form cycle!`,`Take (3,4,4): unite(3,4) ok -> weight=7, used=3 == V-1 -> Stop!`],explanation:`Skipping cycle-forming edges while ascending by weight guarantees the global minimum spanning tree.`},code:{title:`Kruskal's MST in C++ & Python`,cpp:`#include <bits/stdc++.h>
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
}`,python:`def kruskal(n: int, edges: list[tuple[int, int, int]]) -> int:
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
    return total if used == n - 1 else -1`},references:[{topicId:`dsu`,label:`Disjoint Set Union (DSU)`,reason:`DSU powers Kruskal's O(α(V)) cycle check.`},{topicId:`heaps-priority-queues`,label:`Heaps & Priority Queues`,reason:`Min-heap powers Prim's algorithm.`}],problems:[{id:`cf-1245d`,title:`Shichikuji and Power Grid`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1245/D`,rating:`1900`,subtopic:`Super-Source Trick + O(V^2) Prim's MST`,hint:`Add dummy vertex 0 connected to city i with edge weight c_i (power station cost), then find MST of complete graph!`},{id:`cf-609e`,title:`Minimum spanning tree for each edge`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/609/E`,rating:`2100`,subtopic:`MST + Binary Lifting Max Edge on Path`,hint:`For each non-MST edge (u, v, w), replace the heaviest MST edge on the u-v path using LCA Binary Lifting.`},{id:`atc-abc218-e`,title:`Destruction`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc218/tasks/abc218_e`,rating:`ABC-E`,subtopic:`MST with Negative Edge Weights`,hint:`Keep all negative-weight edges even if they form cycles; use Kruskal for positive edges to maximize removed sum.`}]},{id:`network-flow`,section:`ds-algo`,category:`Graphs & Network Flow`,title:`Network Flow & Bipartite Matching`,tagline:`Max-Flow Min-Cut Theorem, Edmonds-Karp, Dinic's Algorithm, Bipartite Matching (Hopcroft-Karp / Kuhn), and Min-Cost Max-Flow.`,difficulty:`Expert`,interviewFrequency:`CP-Focused`,overview:["A Flow Network is a directed graph with edge capacities `cap(u, v) >= 0`, a source `S`, and a sink `T`. **Maximum Flow** finds the maximum units pushed from S to T respecting capacity and flow conservation.",`By the **Max-Flow Min-Cut Theorem**, the maximum flow from S to T equals the minimum total capacity of edges whose removal disconnects S from T! This lets you model seemingly non-flow problems (project selection, grid coloring, image segmentation, edge-disjoint paths, bipartite matching) as Max-Flow / Min-Cut.`,"**Dinic's Algorithm** builds a BFS Level Graph and pushes blocking flows via DFS with a current-arc pointer `ptr[]`, running in O(V^2 E) worst-case — and astonishingly **O(E sqrt(V))** on unit-capacity networks like Bipartite Matching!"],whenToUse:[`Maximum Bipartite Matching (assigning jobs to workers, dominoes on chessboard) -> Dinic's in O(E sqrt(V)) or Kuhn's.`,`Minimum Vertex Cover in a Bipartite Graph (= Max Matching by König's Theorem) & Maximum Independent Set (= V - Max Matching).`,`Minimum Cut / Project Selection with dependencies (assign each item to set S or set T minimizing penalties).`],commonPitfalls:[`Forgetting reverse residual edges (initialized with capacity 0) — without residual back-edges, flow cannot be rerouted and gives WRONG answers!`,"Omitting the current-arc optimization (`for (int& cid = ptr[u]; ...)`): without it, Dinic's degrades to O(V E^2) and TLEs.","Vertex capacities: split vertex `v` into `v_in -> v_out` with an edge of capacity `cap(v)`."],subConcepts:[{title:`Residual Graph & Augmenting Paths`,summary:"Pushing `f` units along `u -> v` subtracts `f` from `cap(u,v)` and adds `f` to `cap(v,u)`.",details:[`Residual back-edges allow future paths to "undo" earlier greedy flow decisions.`,`When no S-to-T path exists in the residual graph, the current flow is globally optimal, and the set of vertices reachable from S forms one side of the Minimum Cut!`]},{title:`Dinic's Algorithm (Level Graph + Blocking Flow)`,summary:`The gold-standard CP Max-Flow algorithm.`,details:["Phase 1 (BFS): Compute shortest hop distance `level[v]` from S in residual graph. Stop if `level[T] == -1`.","Phase 2 (DFS): Push flow only along edges where `level[v] == level[u] + 1` until no more flow can be pushed (blocking flow). Advance `ptr[u]` so dead-end edges are never retried in the same phase."]}],complexities:[{operation:`Edmonds-Karp (BFS Augment)`,average:`O(V * E^2)`,worst:`O(V * E^2)`,space:`O(V + E)`},{operation:`Dinic's (General Capacities)`,average:`O(V^2 * E)`,worst:`O(V^2 * E)`,space:`O(V + E)`},{operation:`Dinic's (Bipartite / Unit Cap)`,average:`O(E * sqrt(V))`,worst:`O(E * sqrt(V))`,space:`O(V + E)`}],pseudocodeTitle:`Dinic's Max-Flow Algorithm`,pseudocode:`function dinic(S, T):
    flow = 0
    while bfsLevelGraph(S, T):        // builds level[] from S; false if T unreachable
        reset ptr[0..V-1] = 0
        while (pushed = dfsBlocking(S, T, INF)) > 0:
            flow += pushed
    return flow`,example:{title:`Maximum Bipartite Matching via Dinic's`,problemStatement:`Left workers {1,2}, Right jobs {3,4}. Edges: 1-3, 1-4, 2-3. Find maximum matching.`,input:`S=0 -> {1,2} (cap 1); {3,4} -> T=5 (cap 1); 1->3, 1->4, 2->3 (cap 1)`,output:`Max Matching = 2 (1->4, 2->3)`,steps:[`Phase 1: Push 1 along 0->1->3->5. Residual back-edge 3->1 now has cap 1.`,`Phase 2: Push 1 along 0->2->3->1->4->5 (uses back-edge 3->1 to reroute worker 1 from job 3 to job 4!).`,`No more S->T paths in residual graph -> Max Flow = 2.`],explanation:`Residual back-edges automatically find alternating augmenting paths without manual backtracking.`},code:{title:`Dinic's Maximum Flow Template (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
};`,python:`from collections import deque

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
        return flow`},references:[{topicId:`graph-representations-traversals`,label:`Graph Traversals (BFS & DFS)`,reason:`Dinic's alternates BFS level graphs and DFS blocking flows.`}],problems:[{id:`atc-acl-d`,title:`Maxflow (AtCoder Library Practice D)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/practice2/tasks/practice2_d`,rating:`ACL-D`,subtopic:`Bipartite Grid Matching via Dinic`,hint:`Color chessboard cells (r+c)%2 into Left and Right; run Dinic to place maximum 1x2 dominoes.`},{id:`cf-546e`,title:`Soldier and Traveling`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/546/E`,rating:`2100`,subtopic:`Flow Modeling & Flow Reconstruction`,hint:`Split each city into in-layer (from S with cap a_i) and out-layer (to T with cap b_i); connect adjacent cities with INF cap.`},{id:`cf-1082g`,title:`Petya and Graph`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1082/G`,rating:`2400`,subtopic:`Max-Weight Closure (Min-Cut)`,hint:`Classic Project Selection Min-Cut: S -> edge node (cap w_e), edge node -> endpoints (INF), vertex node -> T (cap a_v).`}]}],a=[{id:`sorting-searching`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`Sorting & Searching Algorithms`,tagline:`Merge Sort, Quick Sort, Counting/Radix Sort, Timsort, Binary Search invariants, and Ternary Search.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`Sorting arranges elements in a canonical order, turning O(N^2) pairwise problems into O(N log N) linear scans or binary searches. By information theory, ANY comparison-based sort requires at least Ω(N log N) comparisons in the worst case.`,`Non-comparison sorts (**Counting Sort**, **Radix Sort**) break the Ω(N log N) barrier to achieve O(N + K) or O(N * digits) when keys are bounded integers.`,`**Binary Search** locates any boundary in a monotonic predicate in O(log N), while **Ternary Search** finds the unique minimum/maximum of a unimodal (convex/concave) function in O(log N).`],whenToUse:["Use built-in `std::sort` (Introsort: Quick + Heap + Insertion, guaranteed O(N log N)) or Python `sort()` (Timsort, stable O(N log N)).",`Use Merge Sort when you need **Inversion Counting** or stable sorting.`,"Use Binary Search on ANY monotonic predicate `F F F T T T`; use Ternary Search on unimodal functions."],commonPitfalls:["Infinite loop in Binary Search: when updating `lo = mid`, you MUST compute `mid = lo + (hi - lo + 1) / 2` (upper midpoint); when updating `hi = mid`, compute `mid = lo + (hi - lo) / 2` (lower midpoint)!","Integer overflow in `(lo + hi) / 2` when `lo + hi > 2^31 - 1` -> ALWAYS write `lo + (hi - lo) / 2` (or `std::midpoint`).","Invalid C++ custom comparator: `comp(a, a)` MUST return `false` (Strict Weak Ordering) — returning `a <= b` causes Undefined Behavior / SIGSEGV in `std::sort`!"],subConcepts:[{title:`Comparison Sorts: Merge Sort vs Quick Sort vs Heap Sort`,summary:`Stability, worst-case guarantees, and memory tradeoffs.`,details:[`Merge Sort: Guaranteed O(N log N), Stable, O(N) auxiliary space. Counts inversions during merge step!`,`Quick Sort: Average O(N log N), in-place O(log N) stack, Unstable, O(N^2) worst-case without random pivot / Introsort fallback.`,`Timsort (Python/Java): Hybrid Merge + Insertion Sort that exploits existing sorted runs in O(N) best-case, Stable.`]},{title:`Non-Comparison Sorts: Counting & Radix Sort`,summary:`Linear-time sorting for integers/strings.`,details:[`Counting Sort: O(N + K) where keys are in [0..K]. Stable when iterating backwards during placement.`,`Radix Sort: Runs Counting Sort digit-by-digit from Least Significant Digit to Most Significant Digit (base 256 or 65536 -> 4 passes for 32-bit ints in O(N)!).`]},{title:`Binary Search Invariant & Ternary Search`,summary:`Eliminating off-by-one bugs forever with a single clean template.`,details:["Maintain invariant: `lo` is always False (or search space `[lo, hi]` always contains the first True), loop `while (lo < hi)` -> terminates at `lo == hi`!","Ternary Search on reals: run fixed 100 iterations (`m1 = l + (r-l)/3, m2 = r - (r-l)/3`) instead of `while (r - l > eps)` to avoid floating-point infinite loops!"]}],complexities:[{operation:`Merge Sort / Timsort / Introsort`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N) / O(log N)`},{operation:`Counting Sort (range K)`,average:`O(N + K)`,worst:`O(N + K)`,space:`O(N + K)`},{operation:`Binary Search / Ternary Search`,average:`O(log N)`,worst:`O(log N)`,space:`O(1)`}],pseudocodeTitle:`Bug-Free Binary Search (First True) & Merge Sort Inversion Count`,pseudocode:`// First x in [lo, hi] where ok(x) is True (predicate is F...F T...T)
function firstTrue(lo, hi, ok):
    while lo < hi:
        mid = lo + (hi - lo) / 2
        if ok(mid): hi = mid
        else:       lo = mid + 1
    return lo

// Last x in [lo, hi] where ok(x) is True (predicate is T...T F...F)
function lastTrue(lo, hi, ok):
    while lo < hi:
        mid = lo + (hi - lo + 1) / 2
        if ok(mid): lo = mid
        else:       hi = mid - 1
    return lo`,example:{title:`Counting Inversions via Merge Sort on [2, 4, 1, 3, 5]`,problemStatement:`Count pairs (i < j) with A[i] > A[j] in O(N log N).`,input:`[2, 4, 1, 3, 5]`,output:`3 inversions: (2,1), (4,1), (4,3)`,steps:[`Split into [2, 4] (0 inv) and [1, 3, 5] (0 inv).`,`Merge [2, 4] and [1, 3, 5]:`,`Compare 2 vs 1 -> pick 1 from right; all remaining left elements [2, 4] (count = 2) are > 1 -> inv += 2.`,`Compare 2 vs 3 -> pick 2.`,`Compare 4 vs 3 -> pick 3 from right; remaining left [4] (count = 1) > 3 -> inv += 1.`,`Pick 4, pick 5. Total inversions = 3.`],explanation:`Because both halves are sorted, whenever right[j] < left[i], right[j] forms an inversion with EVERY remaining element in the left half.`},code:{title:`Merge Sort Inversion Counter & Lower/Upper Bound Binary Search`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long mergeCount(vector<int>& a, int l, int r) {
    if (r - l <= 1) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeCount(a, l, m) + mergeCount(a, m, r);
    vector<int> tmp;
    tmp.reserve(r - l);
    int i = l, j = m;
    while (i < m && j < r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { tmp.push_back(a[j++]); inv += (m - i); }
    }
    while (i < m) tmp.push_back(a[i++]);
    while (j < r) tmp.push_back(a[j++]);
    copy(tmp.begin(), tmp.end(), a.begin() + l);
    return inv;
}`,python:`def count_inversions(arr: list[int]) -> int:
    """Counts inversions in O(N log N) via Merge Sort."""
    a = arr[:]

    def sort_count(l: int, r: int) -> int:
        if r - l <= 1:
            return 0
        m = (l + r) // 2
        inv = sort_count(l, m) + sort_count(m, r)
        merged = []
        i, j = l, m
        while i < m and j < r:
            if a[i] <= a[j]:
                merged.append(a[i]); i += 1
            else:
                merged.append(a[j]); j += 1
                inv += m - i
        merged.extend(a[i:m])
        merged.extend(a[j:r])
        a[l:r] = merged
        return inv

    return sort_count(0, len(a))`},references:[{topicId:`pattern-binary-search-answer`,label:`Binary Search on Answer Pattern`,reason:`Applies monotonic predicate binary search to optimization problems.`},{topicId:`pattern-merge-intervals`,label:`Merge Intervals & Line Sweep Pattern`,reason:`Sorting endpoints unlocks O(N log N) interval geometry.`}],problems:[{id:`cf-706b`,title:`Interesting drink`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/706/B`,rating:`1100`,subtopic:`Sorting + upper_bound Binary Search`,hint:`Sort shop prices and answer each query with upper_bound(m) - begin().`},{id:`atc-abc212-c`,title:`Min Difference`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc212/tasks/abc212_c`,rating:`ABC-C`,subtopic:`Sorting + Binary Search / Two Pointers`,hint:`Sort B and binary search each element of A in B (check both lower_bound and predecessor).`},{id:`cc-stacks`,title:`Stacks`,platform:`CodeChef`,url:`https://www.codechef.com/problems/STACKS`,rating:`1400`,subtopic:`Binary Search on Maintained Sorted Array`,hint:`Keep top radii of all stacks in a sorted array; place each disk on upper_bound(x) or start a new stack.`}]},{id:`recursion-backtracking`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`Recursion, Divide & Conquer & Backtracking`,tagline:`Call stack frames, recurrence trees, state-space search, undo-on-return, and pruning optimizations.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`**Recursion** solves a problem by reducing it to smaller identical subproblems until hitting a **Base Case**. Each call pushes a stack frame onto the call stack (storing parameters, local variables, and return address).`,`**Divide & Conquer** splits a problem into independent subproblems, solves them recursively, and merges the results (Merge Sort, Quick Sort, Karatsuba, CDQ Divide & Conquer, Closest Pair of Points).`,`**Backtracking** systematically explores a decision tree of candidate solutions: **Choose -> Explore -> Unchoose (Undo)**. Adding smart **Pruning** (bounding remaining cost, symmetry breaking, ordering most-constrained variables first) reduces exponential search trees by orders of magnitude.`],whenToUse:[`Generating all subsets, permutations, combinations, valid parentheses, N-Queens, Sudoku.`,`Small constraints (N <= 10 for N!, N <= 20 for 2^N) where no polynomial DP exists.`,`Divide & Conquer when merging two halves is faster than quadratic pairwise comparison.`],commonPitfalls:[`Missing or unreachable base case -> Stack Overflow (SIGSEGV / RecursionError).`,"Forgetting to UNDO state mutations (e.g., `used[i] = false; path.pop_back();`) after returning from a recursive branch.","Generating duplicate combinations when input has repeated elements — sort first and skip `if (i > start && a[i] == a[i-1]) continue;`."],subConcepts:[{title:`Choose -> Explore -> Unchoose Template`,summary:`Standard backtracking skeleton for subsets, permutations, and constraint satisfaction.`,details:[`Maintain a single mutable state (path / board / bitmasks) passed by reference to avoid O(N) copies at every node.`,`Mutate before recursing, restore identically immediately after recursing.`]},{title:`Pruning & Bitmask State Acceleration`,summary:`Turning TLE backtracking into < 10ms solutions.`,details:["In N-Queens, track occupied columns and both diagonals (`r - c + n`, `r + c`) using three integer bitmasks for O(1) conflict checks.","In Subset Sum / Branch-and-Bound, sort descending and prune whenever `currentSum + remainingSuffixSum < target`."]}],complexities:[{operation:`Subsets of N elements`,average:`O(N * 2^N)`,worst:`O(N * 2^N)`,space:`O(N) stack`},{operation:`Permutations of N elements`,average:`O(N * N!)`,worst:`O(N * N!)`,space:`O(N) stack`},{operation:`N-Queens (with bitmask pruning)`,average:`O(N!)`,worst:`O(N!)`,space:`O(N)`}],pseudocodeTitle:`Backtracking Template (Unique Combinations with Pruning)`,pseudocode:`function backtrack(start, remaining, path):
    if remaining == 0:
        record(copy(path))
        return
    for i = start to N - 1:
        if A[i] > remaining: break              // Pruning (array is sorted)
        if i > start and A[i] == A[i-1]: continue // Skip duplicate branches
        path.push(A[i])                         // Choose
        backtrack(i + 1, remaining - A[i], path)// Explore
        path.pop()                              // Unchoose`,example:{title:`Unique Subsets Summing to 5 from [1, 2, 2, 3]`,problemStatement:`Find all unique combinations in [1, 2, 2, 3] summing to 5.`,input:`A = [1, 2, 2, 3], target = 5`,output:`[1, 2, 2], [2, 3]`,steps:[`Choose 1 (rem=4) -> choose 2 (rem=2) -> choose 2 (rem=0) => RECORD [1, 2, 2].`,`Backtrack to [1, 2], try 3 -> 3 > rem(2) -> PRUNE!`,`Backtrack to [1], next i=2 has A[2]==A[1]==2 -> SKIP duplicate!`,`Try 3 -> [1, 3] (rem=1), no more elements.`,`Start with first 2 (rem=3) -> try second 2 (rem=1) -> backtrack -> try 3 (rem=0) => RECORD [2, 3].`],explanation:"Sorting enables BOTH duplicate skipping (`i > start && a[i] == a[i-1]`) and early break pruning (`a[i] > rem`)."},code:{title:`Fast Bitmask N-Queens Counter (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

int countNQueens(int n) {
    int total = 0, full = (1 << n) - 1;
    function<void(int, int, int)> dfs = [&](int cols, int d1, int d2) {
        if (cols == full) { total++; return; }
        int avail = full & ~(cols | d1 | d2);
        while (avail) {
            int bit = avail & -avail; // lowest available column
            avail -= bit;
            dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
        }
    };
    dfs(0, 0, 0);
    return total;
}`,python:`def count_n_queens(n: int) -> int:
    """Bitmask-accelerated N-Queens solver in O(N!) with O(1) conflict check."""
    full = (1 << n) - 1
    total = 0

    def dfs(cols: int, d1: int, d2: int) -> None:
        nonlocal total
        if cols == full:
            total += 1
            return
        avail = full & ~(cols | d1 | d2)
        while avail:
            bit = avail & -avail
            avail -= bit
            dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1)

    dfs(0, 0, 0)
    return total`},references:[{topicId:`bit-manipulation`,label:`Bit Manipulation`,reason:`Bitmasks accelerate backtracking conflict checks to O(1).`},{topicId:`pattern-meet-in-the-middle`,label:`Meet in the Middle Pattern`,reason:`Splits O(2^N) backtracking into two O(2^(N/2)) halves for N <= 40.`}],problems:[{id:`atc-abc196-d`,title:`Hanjo`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc196/tasks/abc196_d`,rating:`ABC-D`,subtopic:`Grid Tiling Backtracking`,hint:`H*W <= 16: recursively place 1x1, 1x2, or 2x1 mats on the first uncovered cell.`},{id:`cf-96b`,title:`Lucky Numbers (easy)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/96/B`,rating:`1300`,subtopic:`Recursive Enumeration`,hint:`Generate all super-lucky numbers (equal count of 4s and 7s) up to 10^10 via recursion, then pick the smallest >= N.`},{id:`cc-nqueens`,title:`Chef and Bipartite / Backtracking Practice (MARCHA1)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/MARCHA1`,rating:`1200`,subtopic:`Subset Sum Backtracking`,hint:`N <= 20: explore take/skip recursively with pruning when current sum > M.`}]},{id:`greedy`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`Greedy Algorithms`,tagline:`Greedy-Choice Property, Optimal Substructure, Exchange Argument proofs, Interval Scheduling, and Huffman Coding.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`A Greedy algorithm builds a solution step-by-step, always picking the locally optimal choice without ever backtracking. When valid, greedy solutions are blazingly fast (typically O(N log N) sorting or O(N) linear scan).`,`The hardest part of Greedy is NOT coding it — it is **proving it is actually correct**! Many problems look greedy (like Coin Change for arbitrary coins or 0/1 Knapsack) but fail greedily and require Dynamic Programming.`,`Two formal proof techniques verify greedy algorithms in seconds: (1) **Exchange Argument** (show swapping any non-greedy choice in an optimal solution with the greedy choice never makes it worse) and (2) **Greedy Stays Ahead** (show by induction that after step k, greedy is always at least as good as any other solution).`],whenToUse:[`Activity / Interval Scheduling (sort by earliest END time).`,"Minimizing weighted completion time (sort by `weight / time` via Exchange Argument).","Fractional Knapsack (sort by `value / weight`), Huffman Coding, MST (Kruskal/Prim), Dijkstra."],commonPitfalls:[`Sorting intervals by START time or SHORTEST duration for Activity Selection — BOTH have trivial counterexamples! You MUST sort by earliest END time.`,`Assuming greedy works without testing a counterexample: always try to break your greedy rule on 3-element edge cases before coding.`,"Using floating-point division `a.v / a.w > b.v / b.w` in comparators — use cross-multiplication `1LL * a.v * b.w > 1LL * b.v * a.w` for exact precision!"],subConcepts:[{title:`Exchange Argument (Comparator Discovery)`,summary:`Deriving the EXACT sorting comparator algebraically.`,details:[`Suppose placing item A immediately before B gives cost C(A, B), and B before A gives C(B, A).`,"Set C(A, B) < C(B, A) and simplify algebraically! Example: minimizing weighted finish time `w_A * t_A + w_B * (t_A + t_B) < w_B * t_B + w_A * (t_B + t_A)` simplifies to `t_A * w_B < t_B * w_A`!"],keyTakeaway:`Whenever a problem asks for the best ordering of items, write out the 2-element Exchange Argument inequality!`},{title:`Interval Scheduling & Interval Covering`,summary:`Two classic greedy templates with different sort orders.`,details:["Max non-overlapping intervals: sort by END time ascending, greedily pick any interval with `start >= lastEnd`.","Min intervals to cover [0, L]: sort by START time ascending; from all intervals starting `<= currentReach`, pick the one with MAXIMUM end time."]}],complexities:[{operation:`Activity Selection / Interval Greedy`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(1)`},{operation:`Huffman Coding (Min-Heap)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`}],pseudocodeTitle:`Activity Selection (Max Disjoint Intervals)`,pseudocode:`function maxDisjointIntervals(intervals):
    sort intervals by end ascending
    count = 0, lastEnd = -INF
    for (start, end) in intervals:
        if start >= lastEnd:
            count += 1
            lastEnd = end
    return count`,example:{title:`Activity Selection on 4 Intervals`,problemStatement:`Given intervals [1, 4], [2, 3], [3, 5], [0, 6], select maximum non-overlapping intervals.`,input:`[(1,4), (2,3), (3,5), (0,6)]`,output:`2 intervals: (2,3) and (3,5)`,steps:[`Sort by end time: (2,3), (1,4), (3,5), (0,6).`,`Pick (2,3): lastEnd = 3, count = 1.`,`Check (1,4): start 1 < 3 -> skip.`,`Check (3,5): start 3 >= 3 -> pick! lastEnd = 5, count = 2.`,`Check (0,6): start 0 < 5 -> skip. Return 2.`],explanation:`Finishing as early as possible leaves the maximum remaining timeline for future intervals.`},code:{title:`Activity Selection & Exchange-Argument Job Ordering`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Max non-overlapping intervals in O(N log N)
int maxIntervals(vector<pair<int, int>>& ivs) {
    sort(ivs.begin(), ivs.end(), [](auto& a, auto& b) {
        return a.second < b.second;
    });
    int cnt = 0, lastEnd = INT_MIN;
    for (auto [s, e] : ivs) {
        if (s >= lastEnd) { cnt++; lastEnd = e; }
    }
    return cnt;
}

// Minimize sum of w_i * completion_time_i via Exchange Argument
struct Job { long long t, w; };
long long minWeightedCompletion(vector<Job>& jobs) {
    sort(jobs.begin(), jobs.end(), [](const Job& a, const Job& b) {
        return a.t * b.w < b.t * a.w; // Exact cross-multiplication!
    });
    long long curTime = 0, total = 0;
    for (auto& j : jobs) { curTime += j.t; total += j.w * curTime; }
    return total;
}`,python:`from functools import cmp_to_key

def max_intervals(intervals: list[tuple[int, int]]) -> int:
    intervals.sort(key=lambda x: x[1])
    cnt = 0
    last_end = -10**18
    for s, e in intervals:
        if s >= last_end:
            cnt += 1
            last_end = e
    return cnt

def min_weighted_completion(jobs: list[tuple[int, int]]) -> int:
    """jobs: list of (time, weight). Minimizes sum(w_i * C_i)."""
    jobs.sort(key=cmp_to_key(lambda a, b: -1 if a[0] * b[1] < b[0] * a[1] else 1))
    cur_t = 0
    total = 0
    for t, w in jobs:
        cur_t += t
        total += w * cur_t
    return total`},references:[{topicId:`pattern-greedy-exchange`,label:`Regret Greedy & Exchange Argument Pattern`,reason:`Extends basic greedy with priority-queue undo ("Regret Greedy").`},{topicId:`dynamic-programming`,label:`Dynamic Programming`,reason:`Use DP when the Greedy-Choice Property fails.`}],problems:[{id:`cf-1551b1`,title:`Wonderful Coloring - 2`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1551/B2`,rating:`1400`,subtopic:`Greedy Grouping`,hint:`Cap each value's frequency at k, take floor(total / k) * k elements, and cycle colors 1..k.`},{id:`atc-abc131-d`,title:`Megalomania`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc131/tasks/abc131_d`,rating:`ABC-D`,subtopic:`Earliest Deadline First (Exchange Argument)`,hint:`Sort jobs by deadline B_i ascending and verify cumulative time never exceeds B_i.`},{id:`cc-tachstck`,title:`Chopsticks`,platform:`CodeChef`,url:`https://www.codechef.com/problems/TACHSTCK`,rating:`1300`,subtopic:`Adjacent Pairing Greedy`,hint:`Sort lengths; greedily pair a[i] with a[i+1] whenever a[i+1] - a[i] <= D.`}]},{id:`dynamic-programming`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`Dynamic Programming (DP)`,tagline:`Optimal Substructure, Overlapping Subproblems, Memoization vs Tabulation, State Design, Space Optimization, and Advanced DP Families.`,difficulty:`Advanced`,interviewFrequency:`Very High`,overview:["Dynamic Programming solves optimization and counting problems by breaking them into **overlapping subproblems** and caching each subproblem's answer so it is computed exactly once. Total Time = `(Number of States) * (Average Transition Time)`.","Every DP problem reduces to 5 clean steps: (1) Define the **State** `dp[...]` in a precise English sentence, (2) Write the **Base Cases**, (3) Write the **Recurrence Transition** (choices at current state), (4) Determine **Evaluation Order** (topological DAG order — bottom-up tabulation or top-down memoization), and (5) Identify the **Final Answer**.",`Mastery of DP spans 8 core families: Linear/1D DP, Knapsack, Subsequence (LCS/LIS), Grid DP, Interval/Range DP, Tree DP, Bitmask DP, and Digit DP — plus optimizations like Rolling Array Space Reduction, Prefix-Sum Transition Optimization, Monotonic Queue DP, and Convex Hull Trick (CHT).`],whenToUse:[`Keywords: "minimum/maximum cost", "number of ways modulo 10^9+7", "is it possible to reach target", "longest subsequence".`,`When greedy fails because an early choice affects future feasibility/costs.`,"When recursion repeats the same `(index, remaining_state)` subproblems exponentially."],commonPitfalls:["Vague state definition: if you cannot state what `dp[i][j]` means in one crystal-clear sentence, your transitions will have subtle bugs.","Wrong loop direction in 1D Space-Optimized Knapsack: 0/1 Knapsack MUST iterate weight `w` BACKWARDS (`W` down to `wt[i]`), while Unbounded Knapsack iterates `w` FORWARDS (`wt[i]` up to `W`)!","Using `INT_MAX` for unreachable states and adding a weight -> overflows to negative! Use `1e18` (for `long long`) or `1e9` (for `int`)."],subConcepts:[{title:`Top-Down (Memoization) vs Bottom-Up (Tabulation)`,summary:`When to prefer each implementation style.`,details:[`Top-Down: Natural recursion + cache; only visits reachable states; awesome for Digit DP and sparse state spaces.`,`Bottom-Up: Iterative loops; zero recursion overhead, allows rolling-array space optimization O(N*W) -> O(W) and prefix-sum/monotonic-queue transition speedups.`]},{title:`The 8 Core DP Families`,summary:`Complete taxonomy of interview & CP DP.`,details:[`1. Linear / 1D DP (Frog Jump, House Robber, Decode Ways).`,`2. Knapsack DP (0/1, Unbounded, Bounded, Subset Sum).`,`3. Subsequence DP (LCS O(NM), Edit Distance, LIS O(N log N) via patience sorting).`,`4. Grid / Path DP (Unique Paths, Min Path Sum, Cherry Pickup).`,"5. Interval / Range DP (`dp[l][r]` iterating by length `len = 2..N`: MCM, Burst Balloons).","6. Tree DP & Rerooting DP (`dp[u][0/1]` on rooted trees).","7. Bitmask DP (`dp[mask][last]` for N <= 20: TSP, assignment).","8. Digit DP (`dp[pos][tight][started][state]` for counting integers in [L, R] up to 10^18)."]},{title:`DP Optimizations (Space & Time)`,summary:`Shrinking memory and dropping a factor of N from transitions.`,details:["Rolling Array: If `dp[i]` only depends on `dp[i-1]`, keep only 2 rows (or 1 row updated in reverse).","Prefix Sum Optimization: When `dp[i][j] = sum_{k=j-L}^j dp[i-1][k]`, compute prefix sums of `dp[i-1]` to drop transition from O(N) to O(1)!","Convex Hull Trick (CHT) / Li Chao Tree: Optimizes `dp[i] = min_j (m_j * x_i + b_j)` from O(N^2) to O(N) or O(N log N)."]}],complexities:[{operation:`0/1 Knapsack (N items, Cap W)`,average:`O(N * W)`,worst:`O(N * W)`,space:`O(W) optimized`},{operation:`LCS / Edit Distance`,average:`O(N * M)`,worst:`O(N * M)`,space:`O(min(N, M))`},{operation:`LIS (Patience Sorting + BS)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`},{operation:`Interval DP`,average:`O(N^3)`,worst:`O(N^3)`,space:`O(N^2)`},{operation:`Bitmask DP (TSP)`,average:`O(N^2 * 2^N)`,worst:`O(N^2 * 2^N)`,space:`O(N * 2^N)`}],pseudocodeTitle:`0/1 Knapsack (O(W) Space) & O(N log N) LIS`,pseudocode:`// 0/1 Knapsack in O(W) space (BACKWARD weight loop!)
dp[0..W] = 0
for i = 0 to N - 1:
    for w = W down to wt[i]:
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])

// Longest Increasing Subsequence in O(N log N)
tails = []
for x in A:
    pos = lower_bound(tails, x)       // use upper_bound for non-decreasing
    if pos == tails.size: tails.append(x)
    else: tails[pos] = x
return tails.size`,example:{title:`Tracing O(N log N) LIS on [10, 9, 2, 5, 3, 7, 101, 18]`,problemStatement:"Maintain `tails[k]` = smallest possible tail element of an increasing subsequence of length `k + 1`.",input:`[10, 9, 2, 5, 3, 7, 101, 18]`,output:`Length = 4`,steps:[`10 -> tails = [10]`,`9 -> replaces 10 -> [9]`,`2 -> replaces 9 -> [2]`,`5 -> appends -> [2, 5]`,`3 -> replaces 5 -> [2, 3]`,`7 -> appends -> [2, 3, 7]`,`101 -> appends -> [2, 3, 7, 101]`,`18 -> replaces 101 -> [2, 3, 7, 18]. Answer = len(tails) = 4.`],explanation:"Keeping the smallest possible tail for each length greedily maximizes future extension options, and `tails` stays strictly sorted for O(log N) binary search!"},code:{title:`0/1 Knapsack (O(W) Space) & O(N log N) LIS (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// 0/1 Knapsack: O(N * W) time, O(W) space
long long knapsack01(int W, const vector<int>& wt, const vector<long long>& val) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); ++i)
        for (int w = W; w >= wt[i]; --w)
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}

// Strictly Increasing LIS in O(N log N)
int lisLength(const vector<int>& a) {
    vector<int> tails;
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,python:`from bisect import bisect_left

def knapsack_01(W: int, wt: list[int], val: list[int]) -> int:
    dp = [0] * (W + 1)
    for w_i, v_i in zip(wt, val):
        for w in range(W, w_i - 1, -1):
            cand = dp[w - w_i] + v_i
            if cand > dp[w]:
                dp[w] = cand
    return dp[W]

def lis_length(a: list[int]) -> int:
    tails: list[int] = []
    for x in a:
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)`},references:[{topicId:`pattern-dp-knapsack-subsequence`,label:`Knapsack & Subsequence DP Pattern`,reason:`Deep-dive into all Knapsack, LCS, and LIS variations.`},{topicId:`pattern-dp-grid-interval`,label:`Grid & Interval DP Pattern`,reason:`Step-by-step templates for 2D grids and range DP.`},{topicId:`pattern-dp-bitmask-digit`,label:`Bitmask & Digit DP Pattern`,reason:`Templates for N <= 20 bitmask states and 10^18 digit counting.`}],problems:[{id:`atc-dp-a`,title:`Educational DP Contest — A to Z (Start with D: Knapsack 1)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_d`,rating:`EDPC-D`,subtopic:`0/1 Knapsack`,hint:`AtCoder's 26-problem Educational DP Contest is the #1 DP training set in the world!`},{id:`cf-455a`,title:`Boredom`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/455/A`,rating:`1500`,subtopic:`1D House-Robber Style DP`,hint:`Count freq[v] * v for each value v; dp[v] = max(dp[v-1], dp[v-2] + v * freq[v]).`},{id:`cc-altaray`,title:`Alternating subarray prefix`,platform:`CodeChef`,url:`https://www.codechef.com/problems/ALTARAY`,rating:`1300`,subtopic:`Suffix 1D DP`,hint:`Iterate right-to-left: dp[i] = (sign(a[i]) != sign(a[i+1])) ? dp[i+1] + 1 : 1.`}]},{id:`string-algorithms`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`String Algorithms`,tagline:`KMP Prefix Function, Z-Algorithm, Polynomial Rolling Hash (Double Hashing), Manacher's O(N) Palindromes, and Suffix Array + LCP.`,difficulty:`Advanced`,interviewFrequency:`High`,overview:[`Naive pattern matching takes O(N * M), which TLEs immediately on 10^5-character strings. Linear-time string algorithms exploit internal self-similarity (borders and palindromic symmetry) to achieve O(N + M) time.`,"**KMP (Knuth-Morris-Pratt)** computes the Prefix Function `pi[i]` = length of the longest proper prefix of `s[0..i]` that is also a suffix of `s[0..i]`. **Z-Algorithm** computes `z[i]` = LCP of `s` and `s[i..]`. Both solve exact pattern matching, shortest period, and prefix-occurrence counting in O(N).","**Polynomial Rolling Hash** maps any substring `s[l..r]` to an integer in O(1) after O(N) precomputation (use Double Hashing with two large primes to eliminate collisions!), while **Manacher's Algorithm** finds all longest palindromic substrings centered at every position in O(N)."],whenToUse:["Exact pattern matching, finding string periodicity (`n - pi[n-1]`), counting prefix occurrences -> KMP or Z-Algorithm.",`Fast O(1) substring equality comparison, Binary Search + Hash for LCP/longest common substring -> Double Rolling Hash.`,`Longest palindromic substring or counting all palindromic substrings in O(N) -> Manacher's Algorithm.`,"Lexicographical substring ordering, counting distinct substrings (`N(N+1)/2 - sum(LCP)`) -> Suffix Array + Kasai's LCP."],commonPitfalls:[`Single-mod Rolling Hash on Codeforces: fixed single modulo like 10^9+7 with base 31 can be hacked by Thue-Morse anti-hash strings! Always use **Double Hashing** (two mods, e.g. 10^9+7 and 10^9+9) with a randomized base!`,"Using `s[0..i]` instead of proper prefix in KMP — `pi[0]` is ALWAYS 0.",'Forgetting separator `#` (a character not in the alphabet) when concatenating `pattern + "#" + text` for KMP/Z.'],subConcepts:[{title:`KMP Prefix Function & Z-Algorithm`,summary:`O(N) border and prefix-match arrays.`,details:["KMP: `j = pi[i-1]; while (j > 0 && s[i] != s[j]) j = pi[j-1]; if (s[i] == s[j]) j++; pi[i] = j;`. Amortized O(N) because `j` increases at most N times!","Z-Algorithm: Maintain rightmost Z-box `[l, r]`. For `i <= r`, initialize `z[i] = min(r - i + 1, z[i - l])`, then expand naively."]},{title:`Double Polynomial Rolling Hash`,summary:`O(N) precomputation, O(1) substring hash.`,details:[`H[i+1] = (H[i] * B + s[i]) % M; P[i+1] = (P[i] * B) % M.`,"Hash of `s[l..r]` (0-indexed inclusive) = `(H[r+1] - H[l] * P[r - l + 1]) % M` (normalized non-negative).",`Compute two hashes simultaneously with (B1, M1) and (B2, M2) and compare pairs.`]},{title:`Manacher's Algorithm & Suffix Array (Overview)`,summary:`O(N) palindromes and O(N log N) sorted suffixes.`,details:['Manacher: Insert `#` between every character (`"aba"` -> `"#a#b#a#"`) so odd and even palindromes unify into odd-centered palindromes; mirror inside rightmost palindrome `[l, r]`.',`Suffix Array: Sort all N suffixes by doubling prefix lengths 1, 2, 4, ..., N in O(N log N); Kasai's algorithm computes adjacent LCP array in O(N).`]}],complexities:[{operation:`KMP / Z-Algorithm`,average:`O(N + M)`,worst:`O(N + M)`,space:`O(N + M)`},{operation:`Rolling Hash (Build / Substring Query)`,average:`O(N) / O(1)`,worst:`O(N) / O(1)`,space:`O(N)`},{operation:`Manacher's Algorithm`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Suffix Array + Kasai LCP`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`}],pseudocodeTitle:`KMP Prefix Function & Z-Algorithm`,pseudocode:`// KMP Prefix Function in O(N)
pi[0] = 0
for i = 1 to N - 1:
    j = pi[i - 1]
    while j > 0 and s[i] != s[j]:
        j = pi[j - 1]
    if s[i] == s[j]: j += 1
    pi[i] = j

// Z-Algorithm in O(N)
z[0] = 0, l = 0, r = 0
for i = 1 to N - 1:
    if i <= r: z[i] = min(r - i + 1, z[i - l])
    while i + z[i] < N and s[z[i]] == s[i + z[i]]: z[i] += 1
    if i + z[i] - 1 > r: l = i, r = i + z[i] - 1`,example:{title:`Computing KMP Prefix Function on "abacaba"`,problemStatement:'Compute `pi[i]` for every index of `s = "abacaba"`.',input:`s = "abacaba"`,output:`pi = [0, 0, 1, 0, 1, 2, 3]`,steps:[`i=0 ('a'): pi[0]=0.`,`i=1 ('b'): != 'a' -> pi[1]=0.`,`i=2 ('a'): == s[0] -> pi[2]=1 ("a").`,`i=3 ('c'): j=1, s[3]!=s[1] -> j=pi[0]=0, s[3]!=s[0] -> pi[3]=0.`,`i=4 ('a'): == s[0] -> pi[4]=1 ("a").`,`i=5 ('b'): == s[1] -> pi[5]=2 ("ab").`,`i=6 ('a'): == s[2] -> pi[6]=3 ("aba").`],explanation:`The longest proper prefix of "abacaba" that is also a suffix is "aba" (length 3).`},code:{title:`KMP + Z-Algorithm (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

vector<int> prefixFunction(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}

vector<int> zFunction(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; ++i) {
        if (i <= r) z[i] = min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] - 1 > r) l = i, r = i + z[i] - 1;
    }
    return z;
}`,python:`def prefix_function(s: str) -> list[int]:
    n = len(s)
    pi = [0] * n
    for i in range(1, n):
        j = pi[i - 1]
        while j > 0 and s[i] != s[j]:
            j = pi[j - 1]
        if s[i] == s[j]:
            j += 1
        pi[i] = j
    return pi

def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i <= r:
            z[i] = min(r - i + 1, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] - 1 > r:
            l, r = i, i + z[i] - 1
    return z`},references:[{topicId:`hashing-hash-tables`,label:`Hashing & Hash Tables`,reason:`Rolling hash extends integer hashing to substrings.`},{topicId:`tries`,label:`Tries (Prefix Trees)`,reason:`Aho-Corasick combines KMP failure links with a Trie.`}],problems:[{id:`cf-126b`,title:`Password`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/126/B`,rating:`1700`,subtopic:`KMP Prefix Function / Z-Algorithm`,hint:`Check if pi[n-1] (or pi[pi[n-1]-1]) appears anywhere in pi[1..n-2]!`},{id:`cf-432d`,title:`Prefixes and Suffixes`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/432/D`,rating:`2000`,subtopic:`KMP Prefix Occurrence Counting`,hint:`Walk border chain from pi[n-1] to find all prefix==suffix lengths; accumulate counts bottom-up via cnt[pi[i-1]] += cnt[i].`},{id:`atc-abc284-f`,title:`ABCBAC`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc284/tasks/abc284_f`,rating:`ABC-F`,subtopic:`Z-Algorithm / Rolling Hash`,hint:`Run Z-algorithm on S_prefix + rev(S) and rev(S) + S_suffix (or compare reversed halves with Double Rolling Hash).`}]},{id:`computational-geometry`,section:`ds-algo`,category:`Core Algorithmic Paradigms`,title:`Computational Geometry & Game Theory`,tagline:`2D Vectors, Cross/Dot Product, Orientation, Polygon Area (Shoelace), Convex Hull (Andrew's Monotone Chain), and Nim / Sprague-Grundy.`,difficulty:`Advanced`,interviewFrequency:`CP-Focused`,overview:["**Computational Geometry** represents points as 2D integer vectors `(x, y)` and avoids floating-point division/trigonometry whenever possible! Nearly every geometric primitive (turn orientation, segment intersection, polygon area, convex hull) reduces to ONE exact integer formula: the **2D Cross Product** `A x B = A.x * B.y - A.y * B.x`.","**Andrew's Monotone Chain** builds the Convex Hull of N points in O(N log N) by sorting points by `(x, y)` and building lower and upper hulls with a stack, popping whenever a turn is clockwise (`cross <= 0`).","**Combinatorial Game Theory** solves impartial 2-player perfect-information games: **Nim** is winning iff XOR of all pile sizes != 0, and the **Sprague-Grundy Theorem** proves EVERY impartial game is equivalent to a Nim pile of size `grundy(state) = mex({grundy(next_states)})`!"],whenToUse:["Geometry: Collinearity, left/right turn, segment intersection, polygon area (Shoelace = `|sum(x_i y_{i+1} - y_i x_{i+1})| / 2`), Convex Hull.",`Game Theory: Two players alternating moves on piles/DAGs with no draws -> compute Grundy numbers (MEX) and XOR independent subgames!`],commonPitfalls:["Using `double` / `atan2` when exact 64-bit integer cross products (`long long` / `__int128`) work — floating-point epsilon bugs cause WA on collinear points!",`Not handling degenerate Convex Hull cases: N <= 2 or all points collinear.`,`Confusing normal-play Nim (last move wins -> XOR != 0) with Misère Nim (last move loses -> same EXCEPT when all piles are size 1!).`],subConcepts:[{title:`Cross Product, Orientation & Shoelace Formula`,summary:`Exact integer geometry without floating-point errors.`,details:["Orientation of ordered triplet (A, B, C): `cross(B - A, C - A)` -> `> 0` counter-clockwise (left turn), `< 0` clockwise (right turn), `== 0` collinear.","Shoelace Formula: `2 * Area = |sum_{i=0}^{n-1} (x_i * y_{i+1} - y_i * x_{i+1})|` (keep `2 * Area` as an exact integer!).","Pick's Theorem (lattice polygon): `Area = Interior + Boundary/2 - 1`."]},{title:`Convex Hull (Andrew's Monotone Chain)`,summary:`Simpler and less bug-prone than Graham Scan (no polar angle sorting!).`,details:["Sort points lexicographically by `(x, y)` and remove duplicates.","Build lower hull left-to-right and upper hull right-to-left, popping the last point while `cross(hull[k-2], hull[k-1], p) <= 0`."]},{title:`Nim & Sprague-Grundy Theorem (MEX)`,summary:`Solving any impartial game via XOR of Grundy numbers.`,details:["MEX (Minimum Excluded non-negative integer): `mex({0, 1, 3}) = 2`.","`g(terminal) = 0`. `g(u) = mex({g(v) : u -> v})`. First player wins iff `g(start) != 0`.","If a game splits into independent subgames `G1 + G2`, `g(G1 + G2) = g(G1) ^ g(G2)`!"]}],complexities:[{operation:`Cross Product / Orientation`,average:`O(1)`,worst:`O(1)`,space:`O(1)`},{operation:`Polygon Area (Shoelace)`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Convex Hull (Monotone Chain)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`},{operation:`Grundy Number DP (States V, Moves E)`,average:`O(V + E)`,worst:`O(V + E)`,space:`O(V)`}],pseudocodeTitle:`Andrew's Monotone Chain Convex Hull`,pseudocode:`function convexHull(pts):
    sort pts by (x, y) ascending; deduplicate
    if pts.size <= 2: return pts
    lower = [], upper = []
    for p in pts:
        while lower.size >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.push(p)
    for p in reversed(pts):
        while upper.size >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.push(p)
    lower.pop(); upper.pop()
    return lower + upper`,example:{title:`Nim XOR & Grundy Example`,problemStatement:`Three Nim piles of sizes [3, 4, 5]. Who wins with optimal play and what is the winning first move?`,input:`Piles = [3, 4, 5]`,output:`First player wins; reduce pile 3 -> 1 (leaving [1, 4, 5])`,steps:[`Compute XOR sum: 3 ^ 4 ^ 5 = 011 ^ 100 ^ 101 = 010 = 2 (!= 0 -> Winning state).`,`Find a pile p where (p ^ 2) < p: 3 ^ 2 = 1 < 3!`,`Reduce pile 3 to 1 -> remaining piles [1, 4, 5] have XOR = 1 ^ 4 ^ 5 = 0 (Losing state for opponent!).`],explanation:`Any move from XOR == 0 forces XOR != 0, and from any XOR != 0 there is always a move back to XOR == 0.`},code:{title:`Exact Integer Convex Hull (Monotone Chain) in C++ & Python`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct Pt {
    long long x, y;
    bool operator<(const Pt& o) const { return x < o.x || (x == o.x && y < o.y); }
    bool operator==(const Pt& o) const { return x == o.x && y == o.y; }
};

long long cross(const Pt& O, const Pt& A, const Pt& B) {
    return (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x);
}

vector<Pt> convexHull(vector<Pt> pts) {
    sort(pts.begin(), pts.end());
    pts.erase(unique(pts.begin(), pts.end()), pts.end());
    int n = pts.size();
    if (n <= 2) return pts;
    vector<Pt> h;
    for (int i = 0; i < n; ++i) {
        while (h.size() >= 2 && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    size_t lowerSz = h.size();
    for (int i = n - 2; i >= 0; --i) {
        while (h.size() > lowerSz && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    h.pop_back();
    return h;
}`,python:`def cross(o: tuple[int, int], a: tuple[int, int], b: tuple[int, int]) -> int:
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(pts: list[tuple[int, int]]) -> list[tuple[int, int]]:
    pts = sorted(set(pts))
    if len(pts) <= 2:
        return pts
    lower: list[tuple[int, int]] = []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    upper: list[tuple[int, int]] = []
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]`},references:[{topicId:`bit-manipulation`,label:`Bit Manipulation`,reason:`Nim & Sprague-Grundy rely directly on bitwise XOR.`},{topicId:`pattern-merge-intervals`,label:`Line Sweep Pattern`,reason:`Line Sweep solves closest pair and rectangle union area in geometry.`}],problems:[{id:`cf-166b`,title:`Polygons`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/166/B`,rating:`2100`,subtopic:`Convex Hull Inclusion Test`,hint:`Merge points of polygon A and B, compute convex hull keeping collinear points, and verify no point of B appears on the hull!`},{id:`atc-abc296-f`,title:`Convex Quadrilateral (ABC266 C)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc266/tasks/abc266_c`,rating:`ABC-C`,subtopic:`Cross Product Turn Orientation`,hint:`Check that all 4 consecutive cross products are strictly positive (all left turns).`},{id:`cf-1194d`,title:`1-2-K Game`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1194/D`,rating:`1700`,subtopic:`Combinatorial Game Theory / Grundy Periodicity`,hint:`Compute small Win/Lose states for small N to spot the exact mod-3 or mod-(K+1) periodicity!`}]}];export{t as a,n as i,i as n,e as o,r,a as t};