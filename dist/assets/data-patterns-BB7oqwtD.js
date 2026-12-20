var e=[{id:`pattern-two-pointers`,section:`patterns`,category:`Array & Sequence Patterns`,title:`Two Pointers Pattern`,tagline:`Opposite-ends convergence, same-direction reader/writer, merging two sorted arrays, and Fast & Slow cycle detection.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:["The Two Pointers pattern replaces nested O(N^2) loops with a single O(N) linear scan by exploiting **monotonicity** or **structural ordering** so that two indices `l` and `r` each move monotonically across the array at most N times total.","It comes in four distinct sub-patterns: (1) **Opposite Ends** (`l = 0, r = n - 1` moving inward on sorted arrays: 2Sum/3Sum, Container With Most Water, Palindrome check), (2) **Same Direction** (`slow` writes valid items while `fast` scans: deduplication, partitioning), (3) **Two-Array Merge** (`i` on A, `j` on B), and (4) **Fast & Slow (Floyd's Tortoise & Hare)** for cycle detection in linked lists and functional graphs.","The core invariant proof: whenever you advance `l` or decrement `r`, you MUST be 100% certain that all skipped pairs are strictly suboptimal or invalid."],whenToUse:[`Sorted array (or sortable array) asking for pairs/triplets summing to target or bounded by K.`,`In-place O(1) space array filtering, deduplication, or Dutch National Flag partitioning.`,"Finding cycles or midpoints in Linked Lists or functional graphs (`f(x)` iterated sequences)."],commonPitfalls:["Applying opposite-ends Two Pointers on an UNSORTED array (or forgetting that sorting changes original indices — store `{val, origIdx}` if indices are needed!).","Missing duplicate skips in 3Sum/4Sum: after finding a match, skip equal adjacent values for BOTH `l` and `r` and the outer loop `i`.","Using `while (l <= r)` vs `while (l < r)`: for distinct pair indices `i < j`, ALWAYS use `l < r`!"],subConcepts:[{title:`Opposite Ends (Converging Pointers)`,summary:"In sorted array A: if `A[l] + A[r] < target`, `A[l]` can NEVER pair with anything <= `A[r]`, so `l++` is safe!",details:["For 3Sum: sort O(N log N), fix `i`, then run opposite-ends Two Pointers on `[i+1 .. n-1]` -> O(N^2) total.","For counting pairs with `A[l] + A[r] <= X`: when `A[l] + A[r] <= X`, ALL `(r - l)` elements `A[l+1..r]` pair validly with `A[l]`, so `ans += (r - l); l++;`!"]},{title:`Same-Direction (Read / Write) & Two-Sequence Merge`,summary:`Partitioning in-place or counting valid pairs across two sorted sequences.`,details:[`Merge two sorted arrays in O(N + M) by advancing whichever pointer has the smaller element.`,"Count pairs `(i, j)` with `A[i] < B[j]` in O(N + M) using one pointer per sorted array."]},{title:`Fast & Slow Pointers (Floyd's Cycle Finding)`,summary:`Finds cycle entry and cycle length in O(N) time, O(1) memory.`,details:["Move `slow = next(slow)` and `fast = next(next(fast))` until they meet.","Reset `slow = head` and advance both 1 step at a time — they meet at the EXACT cycle entry node!"]}],complexities:[{operation:`Two Pointers Scan (already sorted)`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`With Initial Sort (2Sum / Pairs)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(1)`},{operation:`3Sum (Outer loop + 2P)`,average:`O(N^2)`,worst:`O(N^2)`,space:`O(1)`}],pseudocodeTitle:`Counting Pairs with Sum <= X in O(N log N)`,pseudocode:`function countPairsAtMostX(A, X):
    sort(A)
    l = 0, r = N - 1, ans = 0
    while l < r:
        if A[l] + A[r] <= X:
            ans += (r - l)   // A[l] pairs validly with EVERY index in [l+1 .. r]
            l += 1
        else:
            r -= 1
    return ans`,example:{title:`Count Pairs with Sum <= 7 in [1, 2, 4, 5, 6]`,problemStatement:"Count pairs `(i < j)` with `A[i] + A[j] <= 7`.",input:`A = [1, 2, 4, 5, 6], X = 7`,output:`6 pairs`,steps:[`l=0 (1), r=4 (6): 1+6=7 <= 7 -> ans += 4 (pairs with 2,4,5,6), l=1.`,`l=1 (2), r=4 (6): 2+6=8 > 7 -> r=3.`,`l=1 (2), r=3 (5): 2+5=7 <= 7 -> ans += 2 (pairs with 4,5), l=2.`,`l=2 (4), r=3 (5): 4+5=9 > 7 -> r=2. Loop ends (l == r). Total = 6.`],explanation:"Every iteration strictly shrinks `r - l` by 1, guaranteeing at most N - 1 iterations."},code:{title:`Count Pairs in Range [L, R] via Two Pointers (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Count pairs (i < j) with a[i] + a[j] <= limit in O(N) on sorted array
long long countAtMost(const vector<long long>& a, long long limit) {
    long long cnt = 0;
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        if (a[l] + a[r] <= limit) {
            cnt += (r - l);
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

// Pairs with L <= a[i] + a[j] <= R
long long countInRange(vector<long long> a, long long L, long long R) {
    sort(a.begin(), a.end());
    return countAtMost(a, R) - countAtMost(a, L - 1);
}`,python:`def count_at_most(a: list[int], limit: int) -> int:
    cnt = 0
    l, r = 0, len(a) - 1
    while l < r:
        if a[l] + a[r] <= limit:
            cnt += r - l
            l += 1
        else:
            r -= 1
    return cnt

def count_in_range(a: list[int], L: int, R: int) -> int:
    a = sorted(a)
    return count_at_most(a, R) - count_at_most(a, L - 1)`},references:[{topicId:`arrays-strings`,label:`Arrays & Strings (DS)`,reason:`Contiguous O(1) indexing makes Two Pointers cache-optimal.`},{topicId:`linked-lists`,label:`Linked Lists (DS)`,reason:`Fast & Slow pointers detect linked list cycles in O(1) space.`},{topicId:`sorting-searching`,label:`Sorting & Searching (Algo)`,reason:`Sorting establishes the monotonicity required by converging pointers.`}],problems:[{id:`cf-1538c`,title:`Number of Pairs`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1538/C`,rating:`1300`,subtopic:`Opposite-Ends Pair Counting`,hint:`Sort the array and compute countAtMost(R) - countAtMost(L - 1) in O(N).`},{id:`cf-279b`,title:`Books`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/279/B`,rating:`1400`,subtopic:`Same-Direction Two Pointers`,hint:`Expand right pointer while sum <= t; shrink left pointer when sum > t.`},{id:`atc-abc353-c`,title:`Sigma Problem`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc353/tasks/abc353_c`,rating:`ABC-C`,subtopic:`Two Pointers Wrap-Around Count`,hint:`Every pair adds (A[i]+A[j]), minus 10^8 for each pair with A[i]+A[j] >= 10^8 — count those pairs with Two Pointers!`}]},{id:`pattern-sliding-window`,section:`patterns`,category:`Array & Sequence Patterns`,title:`Sliding Window Pattern`,tagline:`Fixed-size windows, variable-size shrinkable windows, "at most K" minus "at most K-1" trick for exact-K subarrays.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:["Sliding Window maintains a contiguous subarray/substring `[l, r]` and updates its state incrementally in O(1) (or O(log N)) as `r` expands rightward and `l` shrinks rightward. Because both `l` and `r` only move forward, total work across all N elements is strictly **O(N)**!","It requires **Monotonicity of Validity**: if window `[l, r]` is valid (e.g., sum <= K or distinct chars <= K), every sub-window inside it is also valid; if `[l, r]` becomes invalid, expanding `r` further can only keep it invalid (so we MUST shrink `l`).",`IMPORTANT: Standard Sliding Window BREAKS when negative numbers are present in sum constraints (because adding a negative number could shrink the sum back below K!). For negative numbers, switch to **Prefix Sum + Hash Map** or **Monotonic Deque on Prefix Sums**.`],whenToUse:[`Contiguous subarray or substring problems with non-negative elements or frequency constraints.`,`Fixed-length K subarray aggregates (max sum, distinct count, anagram matches).`,`Longest/shortest subarray satisfying a monotonic condition (at most K distinct, sum >= S, at most K zero-flips).`,"Counting subarrays with EXACTLY K distinct elements -> `atMost(K) - atMost(K - 1)`!"],commonPitfalls:[`Using Sliding Window for "subarray sum <= K" when elements can be NEGATIVE -> FAILS! Monotonicity breaks with negatives.`,`Updating answer BEFORE restoring validity (for "longest valid") or AFTER breaking validity (for "shortest valid").`,"Forgetting to decrement/erase zero-count keys from the frequency map when tracking `distinct == freq.size()`."],subConcepts:[{title:`Fixed-Size Window Template`,summary:"Add `A[r]`, remove `A[r - K]` once `r >= K`, record state when `r >= K - 1`.",details:[`Exactly N - K + 1 windows exist. Each element enters once and leaves once -> O(N).`]},{title:`Variable-Size Window (Longest vs Shortest)`,summary:"Two mirrored `while` loops for maximizing vs minimizing window length.",details:["Longest valid window: expand `r`, `while (INVALID) { remove A[l]; l++; }`, then `ans = max(ans, r - l + 1)`.","Shortest valid window: expand `r`, `while (VALID) { ans = min(ans, r - l + 1); remove A[l]; l++; }`."]},{title:`Exact-K Counting Trick: exact(K) = atMost(K) - atMost(K - 1)`,summary:`Converts non-monotonic "exact K" counting into two trivial monotonic Sliding Windows.`,details:["Inside `atMost(K)`: once `[l, r]` is valid, EVERY subarray ending at `r` starting anywhere in `[l..r]` is valid -> add `(r - l + 1)` to total!"],keyTakeaway:'When you see "count subarrays with EXACTLY K ...", immediately think `atMost(K) - atMost(K - 1)`!'}],complexities:[{operation:`Fixed / Variable Window (Array/Hash)`,average:`O(N)`,worst:`O(N)`,space:`O(Alphabet / K)`},{operation:`Window with Ordered Set / Multiset`,average:`O(N log K)`,worst:`O(N log K)`,space:`O(K)`}],pseudocodeTitle:`Variable Sliding Window — Longest Subarray & Count At Most K Distinct`,pseudocode:`function countSubarraysAtMostKDistinct(A, K):
    if K < 0: return 0
    freq = empty map; distinct = 0; l = 0; total = 0
    for r = 0 to N - 1:
        if freq[A[r]] == 0: distinct += 1
        freq[A[r]] += 1
        while distinct > K:
            freq[A[l]] -= 1
            if freq[A[l]] == 0: distinct -= 1
            l += 1
        total += (r - l + 1)          // all valid subarrays ending at r
    return total`,example:{title:`Longest Subarray with At Most 2 Distinct Elements in [1, 2, 1, 3, 2, 2]`,problemStatement:`Find the length of the longest contiguous subarray containing at most K = 2 distinct integers.`,input:`A = [1, 2, 1, 3, 2, 2], K = 2`,output:`3 ([1, 2, 1] or [3, 2, 2])`,steps:[`r=0 (1): [1], dist=1 -> best=1.`,`r=1 (2): [1,2], dist=2 -> best=2.`,`r=2 (1): [1,2,1], dist=2 -> best=3.`,`r=3 (3): [1,2,1,3], dist=3 > 2 -> shrink l=0(1), l=1(2), l=2(1) -> [1,3]? After removing 1,2, freq[1]=1, freq[2]=0 -> dist=2 at l=2: [1,3] len=2.`,`r=4 (2): [1,3,2], dist=3 -> shrink l=2(1) -> [3,2], dist=2, len=2.`,`r=5 (2): [3,2,2], dist=2 -> len=3. Best = 3.`],explanation:"Each element is inserted once at `r` and removed at most once at `l`, yielding O(N) total operations."},code:{title:`Count Subarrays with Exactly K Distinct Elements (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long atMostKDistinct(const vector<int>& a, int k) {
    if (k < 0) return 0;
    unordered_map<int, int> freq;
    int l = 0, distinct = 0;
    long long ans = 0;
    for (int r = 0; r < (int)a.size(); ++r) {
        if (++freq[a[r]] == 1) distinct++;
        while (distinct > k) {
            if (--freq[a[l]] == 0) distinct--;
            l++;
        }
        ans += (r - l + 1);
    }
    return ans;
}

long long exactlyKDistinct(const vector<int>& a, int k) {
    return atMostKDistinct(a, k) - atMostKDistinct(a, k - 1);
}`,python:`from collections import defaultdict

def at_most_k_distinct(a: list[int], k: int) -> int:
    if k < 0:
        return 0
    freq: dict[int, int] = defaultdict(int)
    l = 0
    distinct = 0
    ans = 0
    for r, x in enumerate(a):
        if freq[x] == 0:
            distinct += 1
        freq[x] += 1
        while distinct > k:
            freq[a[l]] -= 1
            if freq[a[l]] == 0:
                distinct -= 1
            l += 1
        ans += r - l + 1
    return ans

def exactly_k_distinct(a: list[int], k: int) -> int:
    return at_most_k_distinct(a, k) - at_most_k_distinct(a, k - 1)`},references:[{topicId:`arrays-strings`,label:`Arrays & Strings (DS)`,reason:`Sliding window operates on contiguous array/string slices.`},{topicId:`hashing-hash-tables`,label:`Hashing & Hash Tables (DS)`,reason:`Frequency maps maintain window element counts in O(1).`}],problems:[{id:`cf-616d`,title:`Longest k-Good Segment`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/616/D`,rating:`1600`,subtopic:`Variable Sliding Window (At Most K Distinct)`,hint:`Use a frequency array (values <= 10^6) and expand r / shrink l to track the longest window with <= K distinct values.`},{id:`atc-abc229-d`,title:`Longest X`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc229/tasks/abc229_d`,rating:`ABC-D`,subtopic:`Sliding Window with At Most K Flips`,hint:`Find the longest contiguous substring containing at most K dots ('.').`},{id:`cc-shivigod`,title:`Maximum Average Subarray (Practice)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/SHIVIGOD`,rating:`1500`,subtopic:`Fixed-Size Sliding Window`,hint:`Try each window length L in [A..B] using O(N) sliding window sum.`}]},{id:`pattern-prefix-diff`,section:`patterns`,category:`Array & Sequence Patterns`,title:`Prefix Sums, 2D Prefix & Difference Arrays`,tagline:`O(1) static range sum/XOR, 2D rectangle sums, O(1) offline range updates via Difference Arrays, and Coordinate Compression.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:["**Prefix Sums** precompute `P[i + 1] = P[i] + A[i]` in O(N) so ANY static range sum `sum(L..R)` is answered in **O(1)** via `P[R + 1] - P[L]`. The exact same trick works for **Prefix XOR** (`X[R + 1] ^ X[L]`) and **2D Rectangle Sums** via Inclusion-Exclusion!","**Difference Arrays** are the exact mathematical inverse (discrete derivative) of Prefix Sums: to add `+v` to EVERY element in `[L, R]`, simply execute `D[L] += v; D[R + 1] -= v;` in **O(1)**! After all Q updates, one O(N) prefix sum reconstructs the final array!","**Coordinate Compression** maps huge sparse coordinates (up to `10^9` or `10^18`) into dense indices `0..K-1` (`sort + unique + lower_bound`) so Prefix Sums, Difference Arrays, and Fenwick Trees can run on them."],whenToUse:[`Static array with Q <= 10^6 range sum / range XOR / character count queries -> Prefix Sums.`,"Q <= 10^6 offline range-add updates `[L, R] += v` followed by reading the final array -> Difference Array.",`2D Grid submatrix sum queries or 2D range-add updates -> 2D Prefix Sum / 2D Difference Array.`],commonPitfalls:["Forgetting 1-based padding (`P[0] = 0` of size `N + 1`) — padding eliminates `if (L == 0)` boundary checks completely!","Using `int` instead of `long long` for prefix sums (overflows whenever `N * max(A) > 2*10^9`).","Difference Array out-of-bounds on `D[R + 1] -= v` — always allocate size `N + 2`!"],subConcepts:[{title:`2D Prefix Sums (Inclusion-Exclusion)`,summary:`O(N*M) build, O(1) arbitrary sub-rectangle sum query.`,details:["Build (1-indexed): `P[r][c] = A[r][c] + P[r-1][c] + P[r][c-1] - P[r-1][c-1]`.","Query `(r1, c1)` to `(r2, c2)`: `P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1]`."]},{title:`2D Difference Array`,summary:"O(1) rectangle add `+(r1, c1, r2, c2, v)` before a single 2D prefix sum pass.",details:["`D[r1][c1] += v; D[r1][c2+1] -= v; D[r2+1][c1] -= v; D[r2+1][c2+1] += v;`.","Then take 2D prefix sum of `D` to materialize every cell!"]},{title:`Prefix Min/Max & Prefix-Suffix Split`,summary:"When you need aggregate of everything EXCEPT index `i` (e.g., Product Except Self, GCD Except One).",details:["Build `pref[i]` from left and `suff[i]` from right. Answer excluding `i` is `op(pref[i-1], suff[i+1])` — works even when division/inverse does not exist (like 0s or GCD)!"]}],complexities:[{operation:`1D Prefix Build / Range Query`,average:`O(N) / O(1)`,worst:`O(N) / O(1)`,space:`O(N)`},{operation:`1D Difference Range Add / Materialize`,average:`O(1) / O(N)`,worst:`O(1) / O(N)`,space:`O(N)`},{operation:`2D Prefix Build / Submatrix Query`,average:`O(NM) / O(1)`,worst:`O(NM) / O(1)`,space:`O(NM)`}],pseudocodeTitle:`1D Difference Array & 2D Prefix Sum`,pseudocode:`// Difference Array (0-indexed [l, r] += v)
D[0..N] = 0
for each update (l, r, v):
    D[l] += v
    D[r + 1] -= v
for i = 0 to N - 1:
    if i > 0: D[i] += D[i - 1]
    A[i] += D[i]`,example:{title:`Applying 3 Range Adds with a Difference Array`,problemStatement:`Start with A = [0, 0, 0, 0, 0]. Apply [1, 3] += 2, [0, 2] += 5, [2, 4] += 1.`,input:`N = 5; updates: (1,3,+2), (0,2,+5), (2,4,+1)`,output:`[5, 7, 8, 3, 1]`,steps:[`Init D = [0, 0, 0, 0, 0, 0] (size N+1).`,`(1,3,+2): D[1]+=2, D[4]-=2 -> [0, 2, 0, 0, -2, 0].`,`(0,2,+5): D[0]+=5, D[3]-=5 -> [5, 2, 0, -5, -2, 0].`,`(2,4,+1): D[2]+=1, D[5]-=1 -> [5, 2, 1, -5, -2, -1].`,`Prefix sum of D[0..4]: [5, 7, 8, 3, 1].`],explanation:`Even with 10^6 updates, total work is O(Q + N) instead of O(Q * N).`},code:{title:`2D Prefix Sum & 1D Difference Array (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// 2D Prefix Sum (1-indexed queries)
struct Prefix2D {
    vector<vector<long long>> p;
    Prefix2D(const vector<vector<int>>& g) {
        int r = g.size(), c = g[0].size();
        p.assign(r + 1, vector<long long>(c + 1, 0));
        for (int i = 1; i <= r; ++i)
            for (int j = 1; j <= c; ++j)
                p[i][j] = g[i - 1][j - 1] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1];
    }
    long long query(int r1, int c1, int r2, int c2) const { // 1-indexed inclusive
        return p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1];
    }
};`,python:`class Prefix2D:
    """O(R*C) build, O(1) 1-indexed inclusive submatrix sum query."""
    def __init__(self, grid: list[list[int]]):
        r, c = len(grid), len(grid[0])
        self.p = [[0] * (c + 1) for _ in range(r + 1)]
        for i in range(1, r + 1):
            row_p = self.p[i]
            prev_p = self.p[i - 1]
            row_g = grid[i - 1]
            for j in range(1, c + 1):
                row_p[j] = row_g[j - 1] + prev_p[j] + row_p[j - 1] - prev_p[j - 1]

    def query(self, r1: int, c1: int, r2: int, c2: int) -> int:
        return (self.p[r2][c2] - self.p[r1 - 1][c2]
                - self.p[r2][c1 - 1] + self.p[r1 - 1][c1 - 1])`},references:[{topicId:`arrays-strings`,label:`Arrays & Strings (DS)`,reason:`Prefix sums and difference arrays operate directly on 1D/2D arrays.`},{topicId:`fenwick-tree`,label:`Fenwick Tree (DS)`,reason:`Upgrade from static Prefix Sum to dynamic Fenwick Tree when updates and queries are interleaved!`}],problems:[{id:`cf-816b`,title:`Karen and Coffee`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/816/B`,rating:`1400`,subtopic:`Difference Array + Prefix Sum Combo`,hint:`Use a Difference Array to count recipes covering each temperature, mark >= k as 1, then build a Prefix Sum to answer [a, b] queries in O(1)!`},{id:`cf-295a`,title:`Greg and Array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/295/A`,rating:`1400`,subtopic:`Two-Level Difference Array`,hint:`First Difference Array counts how many times each operation runs; second Difference Array applies those weighted updates to the array.`},{id:`atc-abc125-c`,title:`GCD on Blackboard`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc125/tasks/abc125_c`,rating:`ABC-C`,subtopic:`Prefix + Suffix GCD Split`,hint:`Precompute prefix GCD and suffix GCD; replacing element i gives gcd(pref[i-1], suff[i+1]).`}]},{id:`pattern-cyclic-sort-inplace`,section:`patterns`,category:`Array & Sequence Patterns`,title:`Cyclic Sort & In-Place Array Patterns`,tagline:`Permutation cycle decomposition, Cyclic Sort O(N)/O(1), Dutch National Flag (3-way), Boyer-Moore Majority Vote, and Kadane's Algorithm.`,difficulty:`Beginner`,interviewFrequency:`Very High`,overview:[`When an interview or CP problem demands **O(N) time and O(1) extra space** on an array, four classic in-place patterns cover 95% of questions:`,"1. **Cyclic Sort & Permutation Cycles**: When elements lie in `[1..N]` (or `[0..N-1]`), each value `v` belongs at index `v - 1`. Swapping elements to their home index decomposes ANY permutation into disjoint cycles in O(N) total swaps — solving Missing Number, First Missing Positive, Duplicate Detection, and Minimum Swaps to Sort!","2. **Dutch National Flag (3-Way Partitioning)**: Partition array into `< pivot`, `== pivot`, `> pivot` in one O(N) pass with 3 pointers (`low, mid, high`). 3. **Boyer-Moore Majority Vote**: Find element occurring > N/2 (or > N/k) times in O(N) time, O(1) space. 4. **Kadane's Algorithm**: Maximum contiguous subarray sum in O(N), O(1) space."],whenToUse:["Array contains numbers in `[1..N]` or is a permutation -> Cyclic Sort / Cycle Decomposition.",`Sorting 3 distinct values or 3-way QuickSort partitioning -> Dutch National Flag.`,`Finding majority element (> N/2 or > N/3) in O(1) space -> Boyer-Moore Voting.`,"Maximum subarray sum (including circular subarray via `max(maxKadane, totalSum - minKadane)`) -> Kadane's Algorithm."],commonPitfalls:["In Dutch National Flag: when swapping `a[mid]` with `a[high]`, do NOT increment `mid` (the newly swapped element from `high` has not been inspected yet!).",`In Boyer-Moore Voting: if a majority element is NOT guaranteed to exist, you MUST do a second O(N) pass to verify the candidate's actual count > N/2!`,"In Circular Kadane: if ALL elements are negative, `totalSum - minKadane == 0` (empty subarray) — return `maxKadane` instead!"],subConcepts:[{title:`Permutation Cycle Decomposition`,summary:"Minimum swaps to sort a permutation of length N equals `N - (number of cycles)`.",details:["Every cycle of length `L` takes exactly `L - 1` swaps to place all `L` elements into their sorted positions.","Summing `(L_i - 1)` over `C` disjoint cycles gives `N - C`."]},{title:`Kadane's Algorithm & Circular Extension`,summary:`cur = max(x, cur + x); best = max(best, cur).`,details:["If running prefix sum `cur` becomes negative, starting fresh at `x` is strictly better.","Works even when all numbers are negative if initialized to `best = a[0], cur = a[0]` (NOT 0!)."]}],complexities:[{operation:`Cyclic Sort / Cycle Decomposition`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Dutch National Flag (3-Way)`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Boyer-Moore Majority Vote`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Kadane's Algorithm`,average:`O(N)`,worst:`O(N)`,space:`O(1)`}],pseudocodeTitle:`First Missing Positive (Cyclic Sort) & Kadane's Algorithm`,pseudocode:`// First Missing Positive in O(N) time, O(1) space
for i = 0 to N - 1:
    while 1 <= A[i] <= N and A[A[i] - 1] != A[i]:
        swap(A[i], A[A[i] - 1])
for i = 0 to N - 1:
    if A[i] != i + 1: return i + 1
return N + 1

// Kadane's Maximum Subarray Sum
cur = best = A[0]
for i = 1 to N - 1:
    cur = max(A[i], cur + A[i])
    best = max(best, cur)
return best`,example:{title:`Minimum Swaps to Sort Permutation [4, 3, 2, 1]`,problemStatement:`Find minimum swaps to sort [4, 3, 2, 1] using cycle decomposition.`,input:`[4, 3, 2, 1]`,output:`2 swaps`,steps:[`1-indexed mapping: 1->4->1 (cycle of length 2: 1 swap).`,`2->3->2 (cycle of length 2: 1 swap).`,`Total cycles C = 2, N = 4 -> min swaps = N - C = 4 - 2 = 2.`],explanation:`Swapping (4, 1) and (3, 2) immediately sorts the array in 2 swaps.`},code:{title:`Kadane's + Boyer-Moore Majority + Cyclic Sort (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long kadane(const vector<long long>& a) {
    long long cur = a[0], best = a[0];
    for (int i = 1; i < (int)a.size(); ++i) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int boyerMooreMajority(const vector<int>& a) {
    int cand = 0, votes = 0;
    for (int x : a) {
        if (votes == 0) cand = x;
        votes += (x == cand ? 1 : -1);
    }
    int cnt = count(a.begin(), a.end(), cand);
    return cnt > (int)a.size() / 2 ? cand : -1;
}`,python:`def kadane(a: list[int]) -> int:
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

def boyer_moore_majority(a: list[int]) -> int | None:
    cand, votes = 0, 0
    for x in a:
        if votes == 0:
            cand = x
        votes += 1 if x == cand else -1
    return cand if a.count(cand) > len(a) // 2 else None`},references:[{topicId:`arrays-strings`,label:`Arrays & Strings (DS)`,reason:`In-place algorithms mutate arrays directly with O(1) auxiliary space.`}],problems:[{id:`cf-1899c`,title:`Yarik and Array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1899/C`,rating:`1100`,subtopic:`Modified Kadane's Algorithm`,hint:"Run Kadane's algorithm, resetting `cur = a[i]` whenever adjacent elements have the same parity!"},{id:`cf-1249b2`,title:`Books Exchange (hard version)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1249/B2`,rating:`1300`,subtopic:`Permutation Cycle Decomposition`,hint:"Every element returns to itself after `cycle_length` days; decompose the permutation into cycles in O(N)."},{id:`atc-abc250-d`,title:`Permutation Cycle Practice (ABC350 C - Sort)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc350/tasks/abc350_c`,rating:`ABC-C`,subtopic:`Cyclic Sort in <= N-1 Swaps`,hint:"Track `pos[val]` and swap each `i` directly with `pos[i]` in O(N)."}]}],t=[{id:`pattern-binary-search-answer`,section:`patterns`,category:`Search & Ordering Patterns`,title:`Binary Search on Answer (Parametric Search)`,tagline:`Turning "Minimize the Maximum" or "Maximize the Minimum" into an O(N log MAX) monotonic feasibility check.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:["Binary Search on Answer is arguably the **single highest-ROI pattern** in both interviews and competitive programming. Whenever a problem asks to **Minimize the Maximum** (e.g., minimize max workload across K workers) or **Maximize the Minimum** (e.g., maximize minimum distance between K cows), you don't search an array — you binary search the **answer space `[lo, hi]`** directly!",'Write a boolean predicate `check(mid)`: "Is it possible to achieve an answer of `mid` (or better)?" If `check(mid)` is monotonic (`F F F T T T` for minimization, or `T T T F F F` for maximization), binary search finds the exact optimal boundary in `log2(hi - lo)` calls (~60 calls even for `hi = 10^18`!).',"Also handles **Fractional / Average Maximization** (Dinkelbach / `max sum(a_i)/sum(b_i) >= X` <=> `sum(a_i - X * b_i) >= 0`) and **K-th Smallest Pair/Sum** (`count(pairs <= mid) >= K`)!"],whenToUse:[`Problem phrasing: "Minimize the maximum...", "Maximize the minimum...", "Find the K-th smallest...".`,"Direct optimization looks hard, but verifying whether a fixed candidate value `X` is feasible is an easy O(N) greedy or BFS!","Maximizing a ratio `sum(v_i) / sum(w_i)` -> binary search real `X` (80 iterations) checking `sum(v_i - X * w_i) >= 0`!"],commonPitfalls:["Setting `hi` too small! Always calculate the true worst-case upper bound (e.g., `sum(A)` or `1e18`), and watch for overflow inside `check(mid)`!","Non-monotonic predicate: verify that if `X` is feasible, `X + 1` (for minimize) or `X - 1` (for maximize) is ALWAYS feasible.","Floating-point Binary Search infinite loop: NEVER write `while (hi - lo > 1e-9)` — ALWAYS run a fixed `for (int iter = 0; iter < 100; ++iter)` loop!"],subConcepts:[{title:`Min-Max vs Max-Min Templates`,summary:`Two exact templates that eliminate off-by-one errors.`,details:["Minimize Answer (F...F T...T): `mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid; else lo = mid + 1;`.","Maximize Answer (T...T F...F): `mid = lo + (hi - lo + 1) / 2; if (ok(mid)) lo = mid; else hi = mid - 1;`."]},{title:`Binary Search for Real / Ratio Optimization`,summary:"100 iterations shrinks `[0, 10^9]` to precision `10^9 / 2^100 < 10^-21`!",details:["To maximize `sum(a_i) / sum(b_i)` over K chosen items: for fixed `mid`, score each item `a_i - mid * b_i`, pick top K, check if sum >= 0!"]}],complexities:[{operation:`Integer Answer Space [0, R]`,average:`O(T_check * log R)`,worst:`O(T_check * log R)`,space:`O(1)`},{operation:`Real Answer Space (100 iters)`,average:`O(100 * T_check)`,worst:`O(100 * T_check)`,space:`O(1)`}],pseudocodeTitle:`Minimize Maximum Partition Sum (Split Array into K Subarrays)`,pseudocode:`function canSplit(A, K, maxAllowed):
    parts = 1, curSum = 0
    for x in A:
        if curSum + x > maxAllowed:
            parts += 1
            curSum = x
        else:
            curSum += x
    return parts <= K

function minMaxSubarraySum(A, K):
    lo = max(A), hi = sum(A)
    while lo < hi:
        mid = lo + (hi - lo) / 2
        if canSplit(A, K, mid): hi = mid
        else: lo = mid + 1
    return lo`,example:{title:`Split [7, 2, 5, 10, 8] into K = 2 Subarrays Minimizing Max Sum`,problemStatement:`Partition [7, 2, 5, 10, 8] into 2 contiguous subarrays to minimize the largest subarray sum.`,input:`A = [7, 2, 5, 10, 8], K = 2`,output:`18 ([7, 2, 5] = 14, [10, 8] = 18)`,steps:[`lo = max(A) = 10, hi = sum(A) = 32.`,`mid = 21: [7,2,5]=14, [10,8]=18 -> 2 parts <= 2 (True) -> hi = 21.`,`mid = 15: [7,2,5]=14, [10]=10, [8]=8 -> 3 parts > 2 (False) -> lo = 16.`,`mid = 18: [7,2,5]=14, [10,8]=18 -> 2 parts <= 2 (True) -> hi = 18.`,`mid = 17: [7,2,5]=14, [10]=10, [8]=8 -> 3 parts > 2 (False) -> lo = 18. Return 18!`],explanation:"Checking if a cap `mid` fits in <= K subarrays is a trivial O(N) greedy scan."},code:{title:`Binary Search on Answer: Split Array / Aggressive Cows (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Maximize minimum distance between k placed items on sorted positions
long long maxMinDistance(vector<long long> pos, int k) {
    sort(pos.begin(), pos.end());
    auto ok = [&](long long d) {
        int placed = 1;
        long long last = pos[0];
        for (int i = 1; i < (int)pos.size(); ++i) {
            if (pos[i] - last >= d) {
                placed++;
                last = pos[i];
                if (placed >= k) return true;
            }
        }
        return false;
    };
    long long lo = 0, hi = pos.back() - pos.front();
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        if (ok(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}`,python:`def max_min_distance(pos: list[int], k: int) -> int:
    """Maximize the minimum distance between k chosen sorted positions."""
    pos = sorted(pos)

    def ok(d: int) -> bool:
        placed = 1
        last = pos[0]
        for p in pos[1:]:
            if p - last >= d:
                placed += 1
                last = p
                if placed >= k:
                    return True
        return False

    lo, hi = 0, pos[-1] - pos[0]
    while lo < hi:
        mid = lo + (hi - lo + 1) // 2
        if ok(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`},references:[{topicId:`sorting-searching`,label:`Sorting & Searching (Algo)`,reason:`Provides the monotonic binary search invariant.`},{topicId:`greedy`,label:`Greedy Algorithms (Algo)`,reason:"Most `check(mid)` feasibility functions are O(N) greedy scans."}],problems:[{id:`cf-371c`,title:`Hamburgers`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/371/C`,rating:`1600`,subtopic:`Binary Search on Max Count up to 10^13`,hint:"Check if making `mid` hamburgers costs <= budget r; binary search `mid` in `[0, 10^13]`."},{id:`cf-1117c`,title:`Magic Ship`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1117/C`,rating:`1900`,subtopic:`Binary Search on Minimum Days`,hint:"After `d` days, wind moves you deterministically to `(wx, wy)`; you can reach `(x2, y2)` iff Manhattan distance `<= d`!"},{id:`atc-abc144-e`,title:`Gluttony`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc144/tasks/abc144_e`,rating:`ABC-E`,subtopic:`Min-Max Binary Search + Rearrangement Greedy`,hint:"Pair largest A with smallest F; binary search max product `mid` and check total training reductions `<= K`."}]},{id:`pattern-merge-intervals`,section:`patterns`,category:`Search & Ordering Patterns`,title:`Merge Intervals & Line Sweep`,tagline:"Interval merging, overlap counting, event sorting (`+1` at start, `-1` at end), and 2D coordinate sweep.",difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:["Interval problems ask about unions, intersections, gaps, or maximum simultaneous overlaps among segments `[L_i, R_i]`. Almost every interval problem begins by **sorting** either the intervals themselves or their **endpoint events**.","**Merge Intervals**: Sort by `start` ascending. If `next.start <= cur.end`, merge via `cur.end = max(cur.end, next.end)`; otherwise emit `cur` and start a new merged interval.","**Line Sweep (Event Sorting)**: Split each interval `[L, R]` into two events: `(L, +1)` (enter) and `(R, -1)` (leave). Sort all 2N events by coordinate and sweep left-to-right maintaining `active` count — solving Maximum Simultaneous Overlaps (Meeting Rooms II), Total Union Length, and 2D Rectangle Union Area (with Segment Tree)!"],whenToUse:[`Merging overlapping ranges, inserting a new interval, finding free time gaps.`,`Maximum overlapping intervals at any instant (Meeting Rooms II, max concurrent customers).`,"1D/2D geometric intersection, Skyline problem, or offline range queries where events activate/deactivate at `L` and `R`."],commonPitfalls:["Tie-breaking at equal coordinates in Line Sweep! Decide carefully: if `[1, 3]` and `[3, 5]` DO overlap at `3`, process `+1` BEFORE `-1`; if they do NOT overlap (half-open `[1, 3)` and `[3, 5)`), process `-1` BEFORE `+1`!","Using `cur.end = next.end` instead of `cur.end = max(cur.end, next.end)` when one interval completely contains another (`[1, 10]` followed by `[2, 5]`)!"],subConcepts:[{title:`Closed vs Half-Open Tie-Breaking in Line Sweep`,summary:`One sign error in event sorting changes boundary overlap counts.`,details:["Half-open `[L, R)`: events `(L, +1)` and `(R, -1)`. Default pair sort puts `-1` before `+1` at equal x -> `[1, 3)` and `[3, 5)` do NOT overlap.","Closed `[L, R]`: events `(L, +1)` and `(R + 1, -1)` (for integers) or `(L, -1)` / `(R, +1)` negated so starts come first!"]},{title:`Union Length of Intervals via Sweep`,summary:"Accumulate `x - prevX` whenever `active > 0` before applying the event delta.",details:["Works directly even when coordinates are up to `10^18` without any array allocation!"]}],complexities:[{operation:`Merge Intervals`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`},{operation:`1D Line Sweep (Events)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`}],pseudocodeTitle:`Line Sweep: Max Simultaneous Overlaps & Total Union Length`,pseudocode:`events = []
for (L, R) in intervals:              // half-open [L, R)
    events.push((L, +1))
    events.push((R, -1))
sort(events)                         // at equal x, -1 comes before +1

active = 0, maxOverlap = 0, unionLen = 0, prevX = events[0].x
for (x, delta) in events:
    if active > 0:
        unionLen += (x - prevX)
    active += delta
    maxOverlap = max(maxOverlap, active)
    prevX = x`,example:{title:`Meeting Rooms (Max Overlap) on [1, 4), [2, 5), [4, 7)`,problemStatement:`Find the maximum number of simultaneous meetings and total covered time.`,input:`[1, 4), [2, 5), [4, 7)`,output:`maxOverlap = 2, unionLen = 6 ([1, 7))`,steps:[`Sorted events: (1,+1), (2,+1), (4,-1), (4,+1), (5,-1), (7,-1).`,`(1,+1): active=1, max=1, prev=1.`,`(2,+1): union+=1, active=2, max=2, prev=2.`,`(4,-1): union+=2 (3), active=1, prev=4.`,`(4,+1): union+=0, active=2, max=2, prev=4.`,`(5,-1): union+=1 (4), active=1, prev=5.`,`(7,-1): union+=2 (6), active=0. Done!`],explanation:"Processing `(4, -1)` before `(4, +1)` accurately reflects that meeting 1 ended before meeting 3 began."},code:{title:`Merge Intervals & Line Sweep Event Processor (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, long long>> mergeIntervals(vector<pair<long long, long long>> ivs) {
    if (ivs.empty()) return {};
    sort(ivs.begin(), ivs.end());
    vector<pair<long long, long long>> res = {ivs[0]};
    for (int i = 1; i < (int)ivs.size(); ++i) {
        if (ivs[i].first <= res.back().second)
            res.back().second = max(res.back().second, ivs[i].second);
        else
            res.push_back(ivs[i]);
    }
    return res;
}

// Half-open [L, R): returns {maxOverlap, totalUnionLength}
pair<int, long long> lineSweep(const vector<pair<long long, long long>>& ivs) {
    vector<pair<long long, int>> ev;
    ev.reserve(ivs.size() * 2);
    for (auto [l, r] : ivs) { ev.push_back({l, +1}); ev.push_back({r, -1}); }
    sort(ev.begin(), ev.end());
    int active = 0, maxOv = 0;
    long long unionLen = 0, prevX = ev.empty() ? 0 : ev[0].first;
    for (auto [x, d] : ev) {
        if (active > 0) unionLen += (x - prevX);
        active += d;
        maxOv = max(maxOv, active);
        prevX = x;
    }
    return {maxOv, unionLen};
}`,python:`def merge_intervals(ivs: list[tuple[int, int]]) -> list[tuple[int, int]]:
    if not ivs:
        return []
    ivs = sorted(ivs)
    res = [list(ivs[0])]
    for l, r in ivs[1:]:
        if l <= res[-1][1]:
            if r > res[-1][1]:
                res[-1][1] = r
        else:
            res.append([l, r])
    return [(l, r) for l, r in res]

def line_sweep(ivs: list[tuple[int, int]]) -> tuple[int, int]:
    """Half-open [L, R): returns (max_overlap, total_union_length)."""
    events = []
    for l, r in ivs:
        events.append((l, 1))
        events.append((r, -1))
    events.sort()
    active = max_ov = union_len = 0
    prev_x = events[0][0] if events else 0
    for x, d in events:
        if active > 0:
            union_len += x - prev_x
        active += d
        if active > max_ov:
            max_ov = active
        prev_x = x
    return max_ov, union_len`},references:[{topicId:`sorting-searching`,label:`Sorting & Searching (Algo)`,reason:`Event sorting is the O(N log N) backbone of Line Sweep.`},{topicId:`greedy`,label:`Greedy Algorithms (Algo)`,reason:`Interval Scheduling and Interval Covering pair directly with interval sorting.`}],problems:[{id:`cf-1420c`,title:`Covered Points Count`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1000/C`,rating:`1700`,subtopic:`Line Sweep over 10^18 Coordinates`,hint:"Add events `(l, +1)` and `(r + 1, -1)`; between consecutive events add `(x - prevX)` to `ans[active]`!"},{id:`atc-abc256-d`,title:`Union of Interval`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc256/tasks/abc256_d`,rating:`ABC-D`,subtopic:`Merge Intervals`,hint:`Sort intervals by L and merge overlapping ranges in O(N log N).`},{id:`cc-cletab`,title:`Overlapping Intervals / Sweep Practice (TADELIVE / INTERVAL)`,platform:`CodeChef`,url:`https://www.codechef.com/problems/MSTICK`,rating:`1600`,subtopic:`Interval Events & Range Bounds`,hint:`Combine interval reasoning with RMQ / sweep boundaries.`}]},{id:`pattern-monotonic-stack-queue`,section:`patterns`,category:`Search & Ordering Patterns`,title:`Monotonic Stack & Monotonic Deque`,tagline:`Next Greater/Smaller Element, Largest Rectangle in Histogram, Subarray Min/Max Sum Contribution, and O(N) Sliding Window Max.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:["A **Monotonic Stack** maintains elements in strictly increasing or strictly decreasing order from bottom to top. When a new element `A[i]` violates the order, we pop all dominated elements — and **the exact moment an element is popped, `A[i]` is its Next Greater (or Smaller) Element!**",`Because every element is pushed ONCE and popped AT MOST ONCE, the entire traversal is strictly **O(N)**!`,"A **Monotonic Deque** extends this to a fixed sliding window of size K: pop dominated elements from the **back**, and pop expired indices (`dq.front() <= i - K`) from the **front**. The front of the deque is ALWAYS the exact window minimum or maximum in **O(1)** amortized!"],whenToUse:[`Finding Next/Previous Greater or Smaller Element for every index in O(N).`,`Largest Rectangle in Histogram & Maximal Rectangle in a Binary Matrix.`,"Sum of `min(subarray)` or `max(subarray)` over ALL subarrays -> Contribution Technique using Prev/Next Smaller Element!",`Sliding Window Maximum/Minimum in O(N) and Monotonic Queue DP Optimization.`],commonPitfalls:["Double-counting equal elements in Subarray Min/Max Contribution! If `A = [2, 2]`, BOTH 2s would claim `[2, 2]` if you use strict `<` on both sides. Fix: use strict `<` on ONE side (e.g. left) and non-strict `<=` on the OTHER side (right)!","Storing VALUES instead of INDICES on the monotonic stack/deque — ALWAYS store INDICES so you can compute widths `r - l - 1` and check window expiration `dq.front() <= i - K`!"],subConcepts:[{title:`Largest Rectangle in Histogram (O(N))`,summary:"Each bar `h[i]` expands left to Previous Smaller `L[i]` and right to Next Smaller `R[i]`.",details:["Area with `h[i]` as limiting height = `h[i] * (R[i] - L[i] - 1)`.","Push a sentinel `0` at the end of the histogram to flush all remaining bars from the increasing stack in one pass!"]},{title:`Sum of Subarray Minimums (Contribution + Monotonic Stack)`,summary:"Element `A[i]` is the minimum of `(i - L[i]) * (R[i] - i)` subarrays.",details:["`L[i]` = nearest index `< i` with `A[L[i]] < A[i]` (or -1).","`R[i]` = nearest index `> i` with `A[R[i]] <= A[i]` (or N).","Total sum of minimums = `sum_i A[i] * (i - L[i]) * (R[i] - i)` in O(N)!"]}],complexities:[{operation:`Next Greater / Smaller for all N`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Largest Rectangle in Histogram`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Sliding Window Max/Min (Deque)`,average:`O(N)`,worst:`O(N)`,space:`O(K)`}],pseudocodeTitle:`Sliding Window Maximum (Monotonic Deque) & Histogram (Monotonic Stack)`,pseudocode:`// Sliding Window Maximum of size K in O(N)
deque dq = []                        // stores indices; A[dq] is strictly decreasing
for i = 0 to N - 1:
    while dq not empty and dq.front() <= i - K:
        dq.pop_front()               // remove expired index
    while dq not empty and A[dq.back()] <= A[i]:
        dq.pop_back()                // remove dominated smaller elements
    dq.push_back(i)
    if i >= K - 1:
        output(A[dq.front()])`,example:{title:`Sliding Window Maximum for [1, 3, -1, -3, 5, 3, 6], K = 3`,problemStatement:`Output the maximum of every contiguous window of size 3.`,input:`A = [1, 3, -1, -3, 5, 3, 6], K = 3`,output:`[3, 3, 5, 5, 6]`,steps:[`i=0 (1): dq=[0(1)]`,`i=1 (3): pop 0(1), dq=[1(3)]`,`i=2 (-1): dq=[1(3), 2(-1)] -> out 3`,`i=3 (-3): dq=[1(3), 2(-1), 3(-3)] -> out 3`,`i=4 (5): expire 1? 1<=1 yes pop_front; pop -3,-1; dq=[4(5)] -> out 5`,`i=5 (3): dq=[4(5), 5(3)] -> out 5`,`i=6 (6): pop 3, 5; dq=[6(6)] -> out 6.`],explanation:"At every step, `dq.front()` is the oldest unexpired element that has not been beaten by a larger element to its right."},code:{title:`Largest Rectangle in Histogram & Sliding Window Max (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long largestHistogram(vector<long long> h) {
    h.push_back(0); // sentinel flushes stack
    vector<int> st;
    long long best = 0;
    for (int i = 0; i < (int)h.size(); ++i) {
        while (!st.empty() && h[st.back()] > h[i]) {
            long long height = h[st.back()]; st.pop_back();
            int left = st.empty() ? -1 : st.back();
            best = max(best, height * (i - left - 1));
        }
        st.push_back(i);
    }
    return best;
}

vector<int> slidingWindowMax(const vector<int>& a, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)a.size(); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}`,python:`from collections import deque

def largest_histogram(heights: list[int]) -> int:
    h = heights + [0]
    st: list[int] = []
    best = 0
    for i, val in enumerate(h):
        while st and h[st[-1]] > val:
            height = h[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height * (i - left - 1))
        st.append(i)
    return best

def sliding_window_max(a: list[int], k: int) -> list[int]:
    dq: deque[int] = deque()
    res: list[int] = []
    for i, x in enumerate(a):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(a[dq[0]])
    return res`},references:[{topicId:`stacks-queues`,label:`Stacks, Queues & Deques (DS)`,reason:`Monotonic patterns enforce an ordering invariant inside stacks and deques.`},{topicId:`pattern-dp-sos-optimization`,label:`DP Optimizations Pattern`,reason:`Monotonic Deque optimizes sliding-window DP transitions from O(NK) to O(N).`}],problems:[{id:`cf-547b`,title:`Mike and Feet`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/547/B`,rating:`1900`,subtopic:`Monotonic Stack (Prev/Next Smaller)`,hint:"Each a[i] is the minimum of a maximal window of length `R[i] - L[i] - 1`; update `ans[len] = max(ans[len], a[i])` and suffix-max!"},{id:`cf-817d`,title:`Imbalanced Array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/817/D`,rating:`1900`,subtopic:`Sum of (Max - Min) Over All Subarrays`,hint:"Compute `sum(max) - sum(min)` using two monotonic stacks with strict `<` on left and `<=` on right."},{id:`atc-abc189-c`,title:`Mandarin Orange`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc189/tasks/abc189_c`,rating:`ABC-C`,subtopic:`Largest Rectangle in Histogram`,hint:`Direct application of Largest Rectangle in Histogram in O(N)!`}]},{id:`pattern-top-k-two-heaps`,section:`patterns`,category:`Search & Ordering Patterns`,title:`Top-K Elements, K-Way Merge & Two Heaps`,tagline:`O(N log K) Top-K selection, O(N log K) K-Way Sorted Merge, and Dual-Heap Running Median.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`Three high-frequency interview & CP patterns revolve around Priority Queues (Heaps):`,`1. **Top-K Elements**: Keep a **Min-Heap** of size K to find the K **LARGEST** elements in O(N log K) time and O(K) space (evict the smallest whenever size exceeds K — opposite heap orientation!).`,`2. **K-Way Merge**: Merge K sorted arrays/lists (or find K-th smallest element in a sorted matrix) by pushing the head of each list into a Min-Heap, popping the global minimum, and pushing the next element from that same list -> O(N log K).`,"3. **Two Heaps (Running Median)**: Maintain a **Max-Heap** `lo` (smaller half) and a **Min-Heap** `hi` (larger half) with invariant `0 <= lo.size() - hi.size() <= 1`. The median is ALWAYS `lo.top()` (odd) or `(lo.top() + hi.top()) / 2` (even) in **O(1)**!"],whenToUse:[`Streaming Top-K largest/smallest elements or K closest points.`,`Merging K sorted streams, K-th smallest pair sum across two sorted arrays.`,`Maintaining running median or dynamic k-th percentile of a stream.`],commonPitfalls:[`Using a Max-Heap instead of a Min-Heap for Top-K Largest — a Max-Heap doesn't let you evict the weakest of the K candidates in O(log K)!`,"In Two Heaps: forgetting to ALWAYS route a new element through `lo` -> move `lo.top()` to `hi` -> rebalance back to `lo` if `hi.size() > lo.size()` (this 4-line idiom guarantees `lo.top() <= hi.top()` without messy `if/else`!)."],subConcepts:[{title:`Two Heaps Rebalance Idiom`,summary:"4 bug-free lines maintain both size balance AND ordering `max(lo) <= min(hi)`.",details:["1. `lo.push(x)`","2. `hi.push(lo.top()); lo.pop();`","3. `if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }`","Done! `lo.size()` is always equal to `hi.size()` or `hi.size() + 1`, and every element in `lo` <= every element in `hi`."]}],complexities:[{operation:`Top-K from N elements`,average:`O(N log K)`,worst:`O(N log K)`,space:`O(K)`},{operation:`K-Way Merge (Total N elements)`,average:`O(N log K)`,worst:`O(N log K)`,space:`O(K)`},{operation:`Two-Heap Running Median (Insert / Query)`,average:`O(log N) / O(1)`,worst:`O(log N) / O(1)`,space:`O(N)`}],pseudocodeTitle:`Two Heaps Running Median`,pseudocode:`maxHeap lo, minHeap hi
function addNum(x):
    lo.push(x)
    hi.push(lo.pop())
    if hi.size > lo.size:
        lo.push(hi.pop())

function getMedian():
    if lo.size > hi.size: return lo.top()
    return (lo.top() + hi.top()) / 2.0`,example:{title:`Running Median on Stream [5, 2, 10, 4]`,problemStatement:`Output median after each insertion.`,input:`[5, 2, 10, 4]`,output:`[5, 3.5, 5, 4.5]`,steps:[`Add 5: lo=[5], hi=[] -> med = 5.`,`Add 2: lo=[2], hi=[5] -> med = (2+5)/2 = 3.5.`,`Add 10: lo=[5,2], hi=[10] -> med = 5.`,`Add 4: lo=[4,2], hi=[5,10] -> med = (4+5)/2 = 4.5.`],explanation:`Every insertion does at most 3 heap operations (O(log N)), and median queries are O(1).`},code:{title:`Two-Heap Running Median (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct MedianFinder {
    priority_queue<long long> lo; // max-heap (smaller half)
    priority_queue<long long, vector<long long>, greater<long long>> hi; // min-heap

    void add(long long x) {
        lo.push(x);
        hi.push(lo.top()); lo.pop();
        if (hi.size() > lo.size()) {
            lo.push(hi.top()); hi.pop();
        }
    }

    double median() const {
        if (lo.size() > hi.size()) return lo.top();
        return (lo.top() + hi.top()) / 2.0;
    }
};`,python:`import heapq

class MedianFinder:
    def __init__(self) -> None:
        self.lo: list[int] = []  # max-heap via negated values
        self.hi: list[int] = []  # min-heap

    def add(self, x: int) -> None:
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def median(self) -> float:
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2.0`},references:[{topicId:`heaps-priority-queues`,label:`Heaps & Priority Queues (DS)`,reason:`Directly implements Top-K, K-Way Merge, and Two Heaps.`},{topicId:`bst-balanced-trees`,label:`BST & PBDS Ordered Set (DS)`,reason:`Alternative when you also need arbitrary deletion + arbitrary k-th order statistic.`}],problems:[{id:`atc-abc234-d`,title:`Prefix K-th Max`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc234/tasks/abc234_d`,rating:`ABC-D`,subtopic:`Min-Heap of Size K`,hint:`Maintain a Min-Heap of the K largest elements seen so far; its top is always the K-th largest!`},{id:`atc-abc127-f`,title:`Absolute Minima`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc127/tasks/abc127_f`,rating:`ABC-F`,subtopic:`Two Heaps Running Median + Sum of |x - a_i|`,hint:`The minimizer of sum |x - a_i| is the median! Track sum(lo) and sum(hi) alongside the Two Heaps.`},{id:`cf-1935c`,title:`Messenger in MAC`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1935/C`,rating:`1800`,subtopic:`Sorting + Max-Heap Budget Maintenance`,hint:`Sort by b_i, fix left endpoint l, sweep r keeping smallest a_i values in a max-heap while sum + (b_r - b_l) <= L.`}]}],n=[{id:`pattern-tree-dfs-rerooting`,section:`patterns`,category:`Tree & Graph Patterns`,title:`Tree DFS, Subtree Aggregation & Rerooting DP`,tagline:`Bottom-up Subtree DP, Top-down In-Out / Rerooting DP (answers for EVERY root in O(N)), and Euler Tour + Range Queries.`,difficulty:`Advanced`,interviewFrequency:`High`,overview:["Most tree problems ask for a value computed over a rooted tree (like sum of distances from root, max independent set, or number of colorings). A single bottom-up **Post-order DFS** (`dfs1`) solves it for ONE fixed root (say root = 1) in O(N).",`What if the problem asks for the answer **for EVERY vertex u = 1..N as the root** (e.g., "for every node u, find the sum of distances from u to all other nodes")? Running DFS from each node would be O(N^2) TLE!`,"The **Rerooting Technique (In-Out DP)** solves ALL N roots in **O(N) total** via a second top-down DFS (`dfs2`): when shifting the root along edge `u -> v`, only `u` and `v` change roles (v's subtree becomes 1 step closer, and all `N - sz[v]` nodes outside v's subtree become 1 step farther!). For non-invertible operations like max/product mod M, use **Prefix & Suffix aggregates** over `u`'s children list!"],whenToUse:["Problem asks to compute an answer for EVERY vertex `u` in a tree (e.g., sum of distances, max distance / eccentricity, number of ways rooted at u).",`Path/subtree optimization on trees (House Robber III, Tree Matching, Tree Diameter).`,"Subtree queries with updates -> combine with Euler Tour (`tin[u], tout[u]`) + Fenwick/Segment Tree."],commonPitfalls:["Using division / subtraction during rerooting when the operation is `max` or `product mod M` (where a child could be 0 mod M)! Use **Prefix & Suffix arrays** over each node's children instead of dividing!","Forgetting to initialize `sz[u] = 1` before iterating children in `dfs1`."],subConcepts:[{title:`Invertible Rerooting (Sum of Distances)`,summary:"`ans[v] = ans[u] - sz[v] + (N - sz[v]) = ans[u] + N - 2 * sz[v]`.",details:["DFS1 computes `sz[u]` and `down[u]` (sum of distances from u to its subtree). Set `ans[1] = down[1]`.","DFS2 propagates top-down: moving root from `u` to child `v` decreases distance to `sz[v]` nodes by 1 and increases distance to `N - sz[v]` nodes by 1!"]},{title:`Non-Invertible Rerooting (Prefix & Suffix over Children)`,summary:`Works for ANY associative monoid (max, min, product mod M — even with zeros!).`,details:["At node `u` with children `c_0, c_1, ..., c_{k-1}`, precompute `pref[i]` = combine(c_0..c_{i-1}) and `suff[i]` = combine(c_{i+1}..c_{k-1}).","The contribution to child `c_i` from OUTSIDE `c_i`'s subtree is `combine(up[u], pref[i], suff[i])` — zero division or subtraction needed!"]}],complexities:[{operation:`DFS1 (Bottom-Up Subtree DP)`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`DFS2 (Top-Down Rerooting DP)`,average:`O(N)`,worst:`O(N)`,space:`O(N)`}],pseudocodeTitle:`Rerooting DP — Sum of Distances from Every Node in O(N)`,pseudocode:`function dfs1(u, p):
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
        dfs2(v, u)`,example:{title:`Sum of Distances for Every Node on Path 1 - 2 - 3`,problemStatement:`Tree edges: 1-2, 2-3 (N = 3). Find sum of distances from every node.`,input:`N = 3, edges = [(1,2), (2,3)]`,output:`ans = [_, 3, 2, 3]`,steps:[`DFS1 rooted at 1: sz[3]=1, down[3]=0; sz[2]=2, down[2]=0+1=1; sz[1]=3, down[1]=1+2=3.`,`Set ans[1] = down[1] = 3.`,`DFS2: shift 1 -> 2: ans[2] = ans[1] + (3 - 2*2) = 3 - 1 = 2.`,`Shift 2 -> 3: ans[3] = ans[2] + (3 - 2*1) = 2 + 1 = 3.`],explanation:`Moving from root 1 to node 2 gets closer to {2,3} (-2) and farther from {1} (+1), net change -1.`},code:{title:`Rerooting DP: Sum of Distances to All Nodes (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import sys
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
    return ans`},references:[{topicId:`trees-binary-trees`,label:`Trees & Binary Trees (DS)`,reason:`Rerooting builds directly on rooted tree DFS and Euler Tour.`},{topicId:`dynamic-programming`,label:`Dynamic Programming (Algo)`,reason:`Rerooting is In-Out Dynamic Programming on trees.`}],problems:[{id:`cf-1187e`,title:`Tree Painting`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1187/E`,rating:`2100`,subtopic:`Classic Invertible Rerooting DP`,hint:"Starting at root u gives total score `sum_v sz[v]`; rerooting along u->v changes score by `N - 2 * sz[v]`!"},{id:`cf-1324f`,title:`Maximum White Subtree`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1324/F`,rating:`1800`,subtopic:`Rerooting DP with max(0, child)`,hint:"First DFS computes `dp[u] = color[u] + sum max(0, dp[v])`; second DFS reroutes `dp[u] - max(0, dp[v])` down to v."},{id:`atc-dp-v`,title:`Subtree (AtCoder EDPC V)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_v`,rating:`EDPC-V`,subtopic:`Non-Invertible Rerooting (Prefix/Suffix Products mod M)`,hint:`Modulo M is NOT guaranteed prime! Use prefix and suffix products over children instead of modular inverse.`}]},{id:`pattern-bfs-shortest-state`,section:`patterns`,category:`Tree & Graph Patterns`,title:`BFS State-Space, Multi-Source & 0-1 BFS`,tagline:`Multi-Source simultaneous propagation, Grid BFS, Implicit State-Space BFS, and Deque 0-1 BFS.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:["BFS is not just for explicit adjacency lists — its biggest interview & CP superpower is **Implicit State-Space Search** where vertices are configurations like `(row, col, keyBitmask)` or `(jugA, jugB)` and edges are valid 1-step transitions!",'**Multi-Source BFS** solves "distance from EVERY cell to the NEAREST source" (Rotting Oranges, Monsters Escape, Nearest Zero in 01-Matrix) in ONE O(V + E) pass by pushing ALL sources into the queue at `dist = 0` simultaneously!',"**Bidirectional BFS** searches from both Start and Goal simultaneously, meeting in the middle and shrinking branching factor `b^d` down to `2 * b^(d/2)` (crucial for Word Ladder and 8-puzzle)."],whenToUse:[`Minimum number of unweighted moves/transformations to reach a target configuration -> State-Space BFS.`,`Minimum distance to the nearest of K sources (fire spread, nearest hospital/exit) -> Multi-Source BFS.`,`Minimum cost where moves cost either 0 or 1 (e.g., free walk vs paid wall-break) -> 0-1 BFS with Deque.`],commonPitfalls:[`Running N separate BFS calls from each source instead of ONE Multi-Source BFS (turns O(NM) into O(K * NM) TLE!).`,"Forgetting to include ALL state dimensions in `visited` (e.g., visiting `(r, c)` with keymask `01` is a DIFFERENT state from `(r, c)` with keymask `11`!)."],subConcepts:[{title:`Multi-Source BFS (Simultaneous Wavefront)`,summary:`Conceptually equivalent to adding a virtual super-source connected to all sources with 0-weight edges.`,details:["Initialize `dist[s] = 0` and `q.push(s)` for EVERY source `s` before starting the `while (!q.empty())` loop.","First time any cell `u` is reached is guaranteed to be its shortest distance to the nearest source!"]},{title:`Grid + Bitmask State-Space BFS`,summary:"Encoding small extra state (keys collected, wall-breaks left) inside `dist[r][c][mask]`.",details:["Total states = `R * C * 2^K`. With `R, C <= 50` and `K <= 6`, total states = `160,000` -> instant BFS!"]}],complexities:[{operation:`Multi-Source Grid BFS`,average:`O(R * C)`,worst:`O(R * C)`,space:`O(R * C)`},{operation:`State-Space BFS (States S, Trans T)`,average:`O(S * T)`,worst:`O(S * T)`,space:`O(S)`}],pseudocodeTitle:`Multi-Source Grid BFS (Nearest Source Distance)`,pseudocode:`dist[0..R-1][0..C-1] = INF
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
            q.push((nr, nc))`,example:{title:`Multi-Source Distance to Nearest 0 in 3x3 Grid`,problemStatement:"Find distance of each cell to nearest 0 in `[[0,1,1],[1,1,1],[1,1,0]]`.",input:`Sources at (0,0) and (2,2)`,output:`[[0,1,2],[1,2,1],[2,1,0]]`,steps:[`Layer 0: push (0,0) and (2,2) with dist = 0.`,`Layer 1: neighbors (0,1),(1,0),(1,2),(2,1) get dist = 1.`,`Layer 2: remaining cells (0,2),(1,1),(2,0) get dist = 2.`],explanation:`Both wavefronts expand in lockstep, touching every cell at most once in O(R * C).`},code:{title:`Multi-Source Grid BFS Template (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`from collections import deque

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
    return dist`},references:[{topicId:`graph-representations-traversals`,label:`Graph Traversals (DS/Algo)`,reason:`Explains BFS, 0-1 BFS, and graph representations in full detail.`},{topicId:`stacks-queues`,label:`Stacks, Queues & Deques (DS)`,reason:`Queues & Deques back Multi-Source and 0-1 BFS.`}],problems:[{id:`cf-1272e`,title:`Nearest Opposite Parity`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1272/E`,rating:`1900`,subtopic:`Reversed Graph + Multi-Source BFS`,hint:`Reverse all jump edges; run ONE Multi-Source BFS from all even indices (to answer odd indices) and ONE from all odd indices!`},{id:`cf-1063b`,title:`Labyrinth`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1063/B`,rating:`1800`,subtopic:`0-1 BFS (Minimize Left Moves)`,hint:`Up/Down/Right cost 0, Left costs 1 — since right_moves = left_moves + (c - start_c), minimizing left moves minimizes BOTH!`},{id:`atc-abc302-f`,title:`Merge Set`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc302/tasks/abc302_f`,rating:`ABC-F`,subtopic:`Bipartite Virtual-Node BFS`,hint:`Connect each set node S_i to its element nodes v (avoiding O(N^2) set-to-set edges) and run BFS from element 1 to element M!`}]},{id:`pattern-dsu-offline`,section:`patterns`,category:`Tree & Graph Patterns`,title:`Offline DSU, Reverse Time & Small-to-Large`,tagline:`Reversing time to turn deletions into DSU insertions, offline threshold sorting, and Small-to-Large (DSU on Tree) O(N log N) merging.`,difficulty:`Advanced`,interviewFrequency:`CP-Focused`,overview:[`DSU supports **merging** sets in O(α(N)), NOT splitting/deleting! Whenever a problem deletes edges/vertices or asks queries over increasing edge-weight thresholds, **go Offline**:`,"1. **Reverse Time**: Read all queries first, build the graph with ONLY the edges that are NEVER deleted, then iterate queries **backwards from Q down to 1** so every deletion becomes a DSU `unite()`!","2. **Offline Threshold Sorting**: Sort edges by weight AND sort queries by threshold `W`; advance an edge pointer uniting all edges with `w <= W` before answering each query!","3. **Small-to-Large Merging (Sack / DSU on Tree)**: When merging two sets/maps/vectors across a tree or DSU, ALWAYS iterate over the **SMALLER** set and insert into the **LARGER** set (swapping pointers in O(1) if `a.size() < b.size()`). Every element doubles its container size whenever it moves, so each element moves at most `log2(N)` times -> **O(N log N)** total!"],whenToUse:[`Graph queries with edge/node DELETIONS and connectivity / component-size queries -> Reverse Time + DSU!`,`Queries asking "how many pairs are reachable using only edges with weight <= X" -> Sort edges & queries by X + DSU!`,`Tree queries asking for distinct colors / mode / frequency in every subtree -> Small-to-Large map/set merging in O(N log^2 N) or O(N log N)!`],commonPitfalls:["Copying `set/map` instead of `std::swap(a, b)` in C++ Small-to-Large! `swap()` exchanges internal pointers in O(1); copying destroys the O(N log N) bound back to O(N^2)!",`In Reverse Time, forgetting that an element deleted MULTIPLE times should only be re-added at its FIRST (earliest) deletion when walking backwards.`],subConcepts:[{title:`Why Small-to-Large is O(N log N)`,summary:`Each time an element is moved, its new set has size >= 2 * its old set.`,details:["An element starting in a set of size 1 can double at most `log2(N)` times before reaching size N.","Therefore total element insertions across ALL merges is `<= N log2(N)`!"],keyTakeaway:"Adding `if (a.size() < b.size()) swap(a, b);` turns an O(N^2) tree-merging TLE into an instant O(N log N) AC!"}],complexities:[{operation:`Reverse Time DSU (Q ops)`,average:`O((N + Q) α(N))`,worst:`O((N + Q) α(N))`,space:`O(N + Q)`},{operation:`Small-to-Large Merging (std::set/map)`,average:`O(N log^2 N)`,worst:`O(N log^2 N)`,space:`O(N)`}],pseudocodeTitle:`Small-to-Large Distinct Colors per Subtree in O(N log^2 N)`,pseudocode:`function dfs(u, p):
    mySet = { color[u] }
    for v in adj[u]:
        if v == p: continue
        childSet = dfs(v, u)
        if mySet.size < childSet.size:
            swap(mySet, childSet)      // O(1) pointer swap!
        for x in childSet:
            mySet.insert(x)
    ans[u] = mySet.size
    return mySet`,example:{title:`Reverse-Time Array Destruction (Max Remaining Segment Sum)`,problemStatement:`Array [1, 3, 2, 5]. Destroy indices in order [2, 0, 3, 1]. Output max contiguous remaining sum after each destruction.`,input:`A = [1, 3, 2, 5], order = [2, 0, 3, 1]`,output:`[5, 5, 3, 0]`,steps:[`Process in REVERSE: [1, 3, 0, 2]. Start with all inactive, maxSum = 0.`,`Before activating 1 (after last destroy): ans = 0. Activate 1 (val=3) -> maxSum = 3.`,`Before activating 3: ans = 3. Activate 3 (val=5) -> maxSum = 5.`,`Before activating 0: ans = 5. Activate 0 (val=1), unite with active 1 -> segSum=4, maxSum = 5.`,`Before activating 2: ans = 5. Reverse answers -> [5, 5, 3, 0].`],explanation:`Destroying elements splits segments (hard); adding them in reverse merges adjacent active segments with DSU in O(α(N))!`},code:{title:`Small-to-Large Distinct Colors in Every Subtree (C++ & Python)`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import sys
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
    return ans`},references:[{topicId:`dsu`,label:`Disjoint Set Union (DS)`,reason:`Reverse-Time and Threshold-Sorting offline tricks directly use DSU.`},{topicId:`trees-binary-trees`,label:`Trees & Binary Trees (DS)`,reason:`Small-to-Large operates on rooted tree DFS.`}],problems:[{id:`cf-722c`,title:`Destroying Array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/722/C`,rating:`1600`,subtopic:`Reverse-Time DSU`,hint:`Add elements in reverse destruction order, uniting adjacent active indices and tracking max segment sum.`},{id:`cf-600e`,title:`Lomsat gelral`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/600/E`,rating:`2300`,subtopic:`Small-to-Large Merging on Tree`,hint:"Merge frequency maps from smaller child into larger child while maintaining `(maxFreq, sumOfDominantColors)`!"},{id:`atc-abc120-d`,title:`Decayed Bridges`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc120/tasks/abc120_d`,rating:`ABC-D`,subtopic:`Reverse-Time Edge Addition DSU`,hint:"Start with N(N-1)/2 disconnected pairs; add bridges in reverse, subtracting `sz[rx] * sz[ry]` on each new merge!"}]},{id:`pattern-shortest-path-layered`,section:`patterns`,category:`Tree & Graph Patterns`,title:`Layered Graphs & State-Space Dijkstra`,tagline:`Modeling extra constraints (K discount coupons, K edge skips, parity, fuel tank) as K+1 graph layers in Dijkstra.`,difficulty:`Advanced`,interviewFrequency:`High`,overview:[`A classic CP & interview twist on Shortest Paths adds a small extra constraint: "You may halve the weight of up to K edges", "You can skip 1 edge", "Path length must have even number of edges", or "You have a fuel tank of capacity C".`,"Instead of inventing a brand-new algorithm, **expand the vertex set into a Layered Graph**: each state becomes `(vertex u, state k)` with distance `dist[u][k]`! Every normal edge `(u -> v, w)` stays in the same layer `(u, k) -> (v, k)` with weight `w`, while a special action (using a coupon) jumps to the next layer `(u, k) -> (v, k + 1)` with weight `w / 2` (or `0`)!","Then run completely standard **Dijkstra** on the expanded graph of `V * (K + 1)` states in `O((V + E) * K * log(V * K))`!"],whenToUse:[`Weighted shortest path with at most K special moves (coupons, teleports, free flights, wall breaks) where K is small (K <= 20).`,"Shortest path with parity constraint (`dist[u][0]` = even hops, `dist[u][1]` = odd hops) or mode switching (walking vs driving with switching cost).","Second Shortest Path (track top 2 distances `dist[u][0]` and `dist[u][1]` per vertex!)."],commonPitfalls:["Not explicitly building the edges — you do NOT need to allocate a `V * K` adjacency list! Simply store `dist[u][k]` and push `(d, u, k)` tuples into Dijkstra's priority queue on the fly!","Taking `dist[target][K]` instead of `min_{0 <= k <= K} dist[target][k]` when you are allowed to use *at most* K coupons (using fewer coupons might be better if the graph is short!)."],subConcepts:[{title:`Virtual Super-Nodes for Star / Hub Transitions`,summary:`Preventing O(V^2) clique edges when groups of vertices can teleport to each other.`,details:["If all vertices of color `c` can jump to each other at cost `W`, do NOT add O(V^2) edges! Add ONE virtual hub node `hub_c`, connect `u -> hub_c` (cost `W`) and `hub_c -> u` (cost `0`) -> only O(V) edges!"]}],complexities:[{operation:`Layered Dijkstra (K layers)`,average:`O(K(V + E) log(KV))`,worst:`O(K(V + E) log(KV))`,space:`O(KV)`}],pseudocodeTitle:`State-Space Dijkstra with K Half-Price Coupons`,pseudocode:`dist[1..N][0..K] = INF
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
            pq.push((d + w / 2, v, used + 1))`,example:{title:`1 Coupon Shortest Path: 1 --(10)--> 2 --(2)--> 3 vs 1 --(4)--> 3`,problemStatement:`With K = 1 coupon that halves an edge weight, find shortest path from 1 to 3.`,input:`1->2 (10), 2->3 (2), 1->3 (4), K = 1`,output:`2 (halve edge 1->3 from 4 to 2)`,steps:[`dist[1][0] = 0. Pop (0, 1, 0):`,`Relax (2,0)=10, (2,1)=5, (3,0)=4, (3,1)=2.`,`Pop (2, 3, 1): reached target 3 with cost 2! Minimum across layers = min(4, 2) = 2.`],explanation:`Evaluating both coupon and non-coupon transitions simultaneously inside Dijkstra guarantees the global optimum.`},code:{title:`Layered Dijkstra (Up to K Free/Halved Edges) in C++ & Python`,cpp:`#include <bits/stdc++.h>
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
}`,python:`import heapq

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
    return min(dist[dst])`},references:[{topicId:`shortest-paths`,label:`Shortest Path Algorithms (Algo)`,reason:`Layered graphs run standard Dijkstra on an expanded state space.`},{topicId:`heaps-priority-queues`,label:`Heaps & Priority Queues (DS)`,reason:"Priority queue orders `(dist, node, layer)` tuples."}],problems:[{id:`cf-1473e`,title:`Minimum Path`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1473/E`,rating:`2400`,subtopic:`4-Layer State-Space Dijkstra`,hint:"Model subtracting max edge and adding min edge as 2 boolean flags `(usedSub, usedAdd)` -> 4 layers in Dijkstra!"},{id:`cf-1725m`,title:`Moving Both Hands`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1725/M`,rating:`1800`,subtopic:`2-Layer Forward/Reverse Graph Dijkstra`,hint:`Layer 0 uses original edges; switch once at cost 0 to Layer 1 which uses REVERSED edges -> single Dijkstra from node 1!`},{id:`atc-abc164-e`,title:`Two Currencies`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc164/tasks/abc164_e`,rating:`ABC-E`,subtopic:"State-Space Dijkstra `(city, silver_coins)`",hint:"Cap silver coins at `max_A * N <= 2500`; run Dijkstra over `(city, coins)` states!"}]}],r=[{id:`pattern-dp-knapsack-subsequence`,section:`patterns`,category:`Dynamic Programming Patterns`,title:`Knapsack, Subset Sum & Subsequence DP`,tagline:`0/1, Unbounded, Bounded (Binary Splitting), Value-Axis Swap Knapsack, LCS, Edit Distance, and O(N log N) LIS.`,difficulty:`Intermediate`,interviewFrequency:`Very High`,overview:[`Knapsack and Subsequence DP are the most frequently tested DP patterns in both FAANG interviews and Codeforces/AtCoder contests.`,"**Knapsack Variations**: (1) **0/1 Knapsack**: each item used at most once -> iterate `w` **BACKWARDS** (`W` down to `wt[i]`); (2) **Unbounded Knapsack** (Coin Change): unlimited copies -> iterate `w` **FORWARDS** (`wt[i]` up to `W`); (3) **Bounded Knapsack** (up to `c_i` copies): split `c_i` into powers of 2 (`1, 2, 4, ..., rem`) so `c_i` copies become `O(log c_i)` 0/1 items!; (4) **Value-Axis Swap**: when `W <= 10^9` is huge but `sum(val) <= 10^5` is small, define `dp[v]` = MINIMUM weight needed to achieve value `v`!","**Subsequence DP**: Two-string alignment (`dp[i][j]` on prefixes `s[0..i-1], t[0..j-1]`) solves LCS, Edit Distance, Shortest Common Supersequence, and Wildcard/Regex Matching in O(NM)."],whenToUse:[`Choosing a subset of items under a capacity/budget/sum constraint -> Knapsack / Subset Sum.`,"Counting ways to form sum `S`: **Combinations** (order doesn't matter: outer loop = coins, inner loop = sum) vs **Permutations** (order matters: outer loop = sum, inner loop = coins)!","Comparing or transforming two sequences -> 2D prefix DP `dp[i][j]`."],commonPitfalls:["Mixing up Combinations vs Permutations in Coin Change II: outer loop over COINS gives combinations (`1+2` == `2+1`); outer loop over SUM gives permutations (`1+2` != `2+1`)!","Not noticing huge `W = 10^9` with small `sum(val) = 10^5` (AtCoder EDPC E — Knapsack 2) -> swap state and value!","Using O(N * W) boolean Subset Sum when `W = 10^6` and `N = 1000` -> use C++ `std::bitset<1000005> bs; bs |= (bs << x);` for a 64x speedup!"],subConcepts:[{title:`Combinations vs Permutations Loop Order`,summary:"Swapping two `for` loops completely changes what you are counting!",details:["Combinations (Unordered, e.g., {1,2} counted once): `for coin in coins: for s in coin..S: dp[s] += dp[s - coin]`.","Permutations (Ordered, e.g., 1+2 and 2+1 both counted): `for s in 1..S: for coin in coins: dp[s] += dp[s - coin]`."]},{title:`Bounded Knapsack via Binary Splitting`,summary:"Reduces `c_i` copies to `O(log c_i)` 0/1 items.",details:["Break `c` into `1, 2, 4, ..., 2^k, rem`. Every integer in `[0..c]` can be formed as a subset sum of these bundles!"]},{title:`Subset Sum Bitset Trick (O(N * W / 64))`,summary:`3 lines of C++ solve N = 1000, W = 10^6 Subset Sum in 5ms.`,details:["`bitset<MAXW> dp; dp[0] = 1; for (int x : a) dp |= (dp << x);`"]}],complexities:[{operation:`0/1 or Unbounded Knapsack`,average:`O(N * W)`,worst:`O(N * W)`,space:`O(W)`},{operation:`Value-Axis Swapped Knapsack`,average:`O(N * sum(V))`,worst:`O(N * sum(V))`,space:`O(sum(V))`},{operation:`Bitset Subset Sum`,average:`O(N * W / 64)`,worst:`O(N * W / 64)`,space:`O(W / 8) bytes`},{operation:`LCS / Edit Distance`,average:`O(N * M)`,worst:`O(N * M)`,space:`O(min(N, M))`}],pseudocodeTitle:`Value-Axis Swapped Knapsack (W <= 10^9, sum(V) <= 10^5)`,pseudocode:`maxV = sum(val)
dp[0..maxV] = INF
dp[0] = 0
for i = 0 to N - 1:
    for v = maxV down to val[i]:
        dp[v] = min(dp[v], dp[v - val[i]] + wt[i])
return largest v such that dp[v] <= W`,example:{title:`Edit Distance between "horse" and "ros"`,problemStatement:`Minimum insertions, deletions, or replacements to convert "horse" to "ros".`,input:`s = "horse", t = "ros"`,output:`3 (horse -> rorse -> rose -> ros)`,steps:[`Base: dp[i][0] = i, dp[0][j] = j.`,`If s[i-1] == t[j-1]: dp[i][j] = dp[i-1][j-1] (0 cost).`,`Else: dp[i][j] = 1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace)).`,`Final dp[5][3] = 3.`],explanation:`Every cell compares the 3 single-character edit operations on prefixes.`},code:{title:`Edit Distance & Coin Change Combinations (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

int editDistance(const string& s, const string& t) {
    int n = s.size(), m = t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; ++i) dp[i][0] = i;
    for (int j = 0; j <= m; ++j) dp[0][j] = j;
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j)
            dp[i][j] = (s[i - 1] == t[j - 1])
                ? dp[i - 1][j - 1]
                : 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
    return dp[n][m];
}

// Coin Change Combinations mod 1e9+7
long long coinCombinations(int S, const vector<int>& coins) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(S + 1, 0);
    dp[0] = 1;
    for (int c : coins)
        for (int s = c; s <= S; ++s)
            dp[s] = (dp[s] + dp[s - c]) % MOD;
    return dp[S];
}`,python:`def edit_distance(s: str, t: str) -> int:
    n, m = len(s), len(t)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): dp[i][0] = i
    for j in range(m + 1): dp[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[n][m]

def coin_combinations(S: int, coins: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (S + 1)
    dp[0] = 1
    for c in coins:
        for s in range(c, S + 1):
            dp[s] = (dp[s] + dp[s - c]) % mod
    return dp[S]`},references:[{topicId:`dynamic-programming`,label:`Dynamic Programming (Algo)`,reason:`Core DP methodology, base cases, and space optimization.`},{topicId:`bit-manipulation`,label:`Bit Manipulation (DS/Algo)`,reason:`C++ std::bitset accelerates Subset Sum by 64x.`}],problems:[{id:`atc-dp-e`,title:`Knapsack 2 (AtCoder EDPC E)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_e`,rating:`EDPC-E`,subtopic:`Value-Axis Swapped Knapsack`,hint:`W <= 10^9 is too large, but sum(v_i) <= 10^5 -> let dp[v] be minimum weight to reach value v!`},{id:`atc-dp-f`,title:`LCS (AtCoder EDPC F)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_f`,rating:`EDPC-F`,subtopic:`LCS + Backtracking Reconstruction`,hint:`Build dp[i][j] then walk backwards from (n, m) to reconstruct the actual LCS string.`},{id:`cf-19b`,title:`Checkout Assistant`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/19/B`,rating:`1900`,subtopic:`0/1 Knapsack with Clamped Capacity`,hint:"Buying item i covers `t_i + 1` items total; run 0/1 min-cost knapsack to cover at least N items!"}]},{id:`pattern-dp-grid-interval`,section:`patterns`,category:`Dynamic Programming Patterns`,title:`Grid Paths & Interval (Range) DP`,tagline:"2D Grid path counting/optimization, multi-agent grid DP, and O(N^3) Interval DP (`dp[l][r]` iterating by length).",difficulty:`Advanced`,interviewFrequency:`High`,overview:["**Grid DP** solves path optimization/counting on an `R x C` grid where movement is acyclic (typically Right & Down). For two simultaneous agents walking from `(0,0)` to `(R-1, C-1)`, synchronize them by step count `k = r1 + c1 = r2 + c2` so state compresses from 4D `(r1, c1, r2, c2)` down to **3D `(k, r1, r2)`**!","**Interval (Range) DP** solves problems on a contiguous subarray `A[l..r]` where operations **merge adjacent segments**, **split a range at pivot `k`**, or **remove the last remaining element in `[l, r]`** (Matrix Chain Multiplication, Burst Balloons, Palindrome Insertion, Slime Merging).","The golden rule of bottom-up Interval DP: **iterate by interval LENGTH `len = 2..N` in the OUTER loop**, and `l = 0..N-len` (`r = l + len - 1`) inside — so every smaller sub-interval `[l, k]` and `[k+1, r]` is ALREADY computed!"],whenToUse:[`Grid paths with obstacles, costs, or two simultaneous traversals -> Grid DP.`,"Constraints `N <= 500`, combining adjacent items (slimes, stones), multiplying matrices, triangulating polygons, or deleting palindromes -> Interval DP (`O(N^3)`)."],commonPitfalls:["Writing `for l = 0..N-1: for r = l..N-1:` in bottom-up Interval DP -> WRONG! When computing `dp[l][r]`, `dp[l+1][r]` has NOT been computed yet! Always loop by `len = 2..N` (or `l` backwards from `N-1` down to `0`)!","In Burst Balloons / Removal Interval DP: thinking about the FIRST element removed creates non-independent subproblems; instead, think about the **LAST** element `k` removed in `[l, r]` — then `[l, k-1]` and `[k+1, r]` are 100% independent!"],subConcepts:[{title:`Interval DP — "Last Action" Trick`,summary:`Deciding the LAST split/merge decouples left and right intervals completely.`,details:["Merge Slimes / Stones: `dp[l][r] = min_{l <= k < r} (dp[l][k] + dp[k+1][r]) + sum(l..r)`.","Burst Balloons: Pad with 1s at both ends; `dp[l][r] = max_{l < k < r} (dp[l][k] + dp[k][r] + a[l]*a[k]*a[r])` where `k` is the LAST balloon burst in `(l, r)`!"]}],complexities:[{operation:`2D Grid DP`,average:`O(R * C)`,worst:`O(R * C)`,space:`O(C) rolling`},{operation:`Interval / Range DP`,average:`O(N^3)`,worst:`O(N^3)`,space:`O(N^2)`}],pseudocodeTitle:`Bottom-Up Interval DP Template (Merge Adjacent Slimes)`,pseudocode:`// Base case: single elements cost 0
for i = 0 to N - 1: dp[i][i] = 0

// MUST iterate by length ascending!
for len = 2 to N:
    for l = 0 to N - len:
        r = l + len - 1
        dp[l][r] = INF
        rangeSum = pref[r + 1] - pref[l]
        for k = l to r - 1:
            dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + rangeSum)
return dp[0][N - 1]`,example:{title:`Merging Slimes [10, 20, 30] with Minimum Total Cost`,problemStatement:`Merging two adjacent slimes of sizes x, y costs x + y and leaves one slime of size x + y. Minimize total cost.`,input:`[10, 20, 30]`,output:`90 (merge 10+20=30 [cost 30], then 30+30=60 [cost 60] -> 90)`,steps:[`len=1: dp[0][0]=dp[1][1]=dp[2][2]=0.`,`len=2: dp[0][1]=30, dp[1][2]=50.`,`len=3: dp[0][2] = min(dp[0][0]+dp[1][2], dp[0][1]+dp[2][2]) + 60 = min(50, 30) + 60 = 90.`],explanation:`Notice merging (20+30) first gives 50+60=110, whereas (10+20) first gives 30+60=90.`},code:{title:`Interval DP — Minimum Cost to Merge Adjacent Slimes (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long minMergeSlimes(const vector<long long>& a) {
    int n = a.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];

    const long long INF = 4e18;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));
    for (int len = 2; len <= n; ++len) {
        for (int l = 0; l + len - 1 < n; ++l) {
            int r = l + len - 1;
            dp[l][r] = INF;
            long long segSum = pref[r + 1] - pref[l];
            for (int k = l; k < r; ++k)
                dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r] + segSum);
        }
    }
    return dp[0][n - 1];
}`,python:`def min_merge_slimes(a: list[int]) -> int:
    n = len(a)
    pref = [0] * (n + 1)
    for i, x in enumerate(a):
        pref[i + 1] = pref[i] + x

    INF = 10**18
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for l in range(n - length + 1):
            r = l + length - 1
            seg_sum = pref[r + 1] - pref[l]
            best = INF
            for k in range(l, r):
                cand = dp[l][k] + dp[k + 1][r] + seg_sum
                if cand < best:
                    best = cand
            dp[l][r] = best
    return dp[0][n - 1]`},references:[{topicId:`dynamic-programming`,label:`Dynamic Programming (Algo)`,reason:`Explains DP state design and transition tables.`},{topicId:`pattern-prefix-diff`,label:`Prefix Sums Pattern`,reason:"Provides O(1) `sum(l..r)` inside Interval DP transitions."}],problems:[{id:`atc-dp-n`,title:`Slimes (AtCoder EDPC N)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_n`,rating:`EDPC-N`,subtopic:`Classic O(N^3) Interval DP`,hint:"Direct implementation of `dp[l][r] = min(dp[l][k] + dp[k+1][r]) + sum(l..r)`."},{id:`cf-607b`,title:`Zuma`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/607/B`,rating:`1900`,subtopic:`Palindrome Deletion Interval DP`,hint:"If `a[l] == a[r]`, `dp[l][r]` can inherit `dp[l+1][r-1]` for FREE (deleted together with the inner palindrome)!"},{id:`atc-dp-h`,title:`Grid 1 (AtCoder EDPC H)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_h`,rating:`EDPC-H`,subtopic:`2D Grid Path Counting with Obstacles`,hint:"`dp[r][c] = (dp[r-1][c] + dp[r][c-1]) % MOD` for open cells, 0 for walls."}]},{id:`pattern-dp-bitmask-digit`,section:`patterns`,category:`Dynamic Programming Patterns`,title:`Bitmask DP & Digit DP`,tagline:`Subset-state DP for N <= 20 (TSP, Assignment, Hamiltonian Paths) and Digit-Automaton DP for counting in [L, R] up to 10^18.`,difficulty:`Advanced`,interviewFrequency:`CP-Focused`,overview:["**Bitmask DP** encodes a visited subset of `N <= 20` items as an integer `mask` in `[0 .. 2^N - 1]`. Classic states: `dp[mask]` (minimum cost / number of ways to match/cover `mask`) or `dp[mask][last]` (TSP / Hamiltonian path ending at `last`). Because `mask` always strictly increases when adding a new bit, iterating `mask = 0 .. (1 << N) - 1` is automatically a valid topological order!","**Digit DP** counts integers in `[L, R]` (where `R <= 10^18` or even `10^10000`!) satisfying a digit property (e.g., digit sum divisible by D, no two adjacent equal digits, contains digit 7). Compute `solve(R) - solve(L - 1)` by building the number digit-by-digit from MSB to LSB with state `(pos, tight, started, extraState)`.","In Digit DP, `tight` (boolean) tracks whether the prefix so far equals `R`'s prefix (if `tight == true`, next digit is capped at `R[pos]`, otherwise `0..9`), and `started` (boolean) handles leading zeros cleanly!"],whenToUse:["Constraint `N <= 20` asking for optimal assignment, TSP, Hamiltonian path, or partitioning -> Bitmask DP.",'Constraint `L, R <= 10^18` (or 1000-digit string) asking "how many numbers in [L, R] satisfy property P?" -> Digit DP.'],commonPitfalls:["In Digit DP: caching memo states when `tight == true` across DIFFERENT upper bounds (R vs L-1) — clear memo between `solve(R)` and `solve(L - 1)` (or only memoize when `tight == false`)!","In Digit DP with `L` as a 10000-digit string: subtracting 1 from `L` is annoying; instead compute `solve(R) - solve(L) + isValid(L)`!","In Bitmask DP: `dp[1 << N][N]` uses `2^20 * 20 * 8 = 160 MB` — watch memory limits and use `int` when possible."],subConcepts:[{title:`Bitmask DP Symmetry Optimization (Matching)`,summary:"Drops `O(N^2 * 2^N)` down to `O(N * 2^N)` by fixing the element assigned to `popcount(mask)`.",details:["Example (AtCoder EDPC O — Matching): To match N men to N women, `manIdx = __builtin_popcount(mask)` is FIXED by `mask`! So state is just `dp[mask]` (no second dimension!), transitioning over unused woman `j` in `O(N * 2^N)`!"]},{title:"Digit DP Automaton (`pos, tight, started, state`)",summary:`Top-down memoization makes Digit DP clean and almost bug-proof.`,details:["Base case: `if (pos == digits.size()) return valid(state);`.","Upper limit: `limit = tight ? digits[pos] : 9`. Loop `d = 0..limit`: `nextTight = tight && (d == limit)`.","Handle leading zeros with `nextStarted = started || (d != 0)`."]}],complexities:[{operation:"Bitmask DP (`dp[mask]`)",average:`O(N * 2^N)`,worst:`O(N * 2^N)`,space:`O(2^N)`},{operation:"TSP Bitmask DP (`dp[mask][last]`)",average:`O(N^2 * 2^N)`,worst:`O(N^2 * 2^N)`,space:`O(N * 2^N)`},{operation:"Digit DP (`D` digits, `S` states)",average:`O(D * S * 10)`,worst:`O(D * S * 10)`,space:`O(D * S)`}],pseudocodeTitle:`Digit DP Template (Count Numbers <= S with Digit Sum % D == 0)`,pseudocode:`function dfs(pos, rem, tight):
    if pos == len(S):
        return (rem == 0) ? 1 : 0
    if not tight and memo[pos][rem] != -1:
        return memo[pos][rem]
    limit = tight ? (S[pos] - '0') : 9
    ways = 0
    for d = 0 to limit:
        ways = (ways + dfs(pos + 1, (rem + d) % D, tight and (d == limit))) % MOD
    if not tight: memo[pos][rem] = ways
    return ways`,example:{title:`Bipartite Matching Ways via Bitmask DP (N = 3)`,problemStatement:`Count perfect matchings between 3 men and 3 women given compatibility matrix.`,input:`compat = [[1,1,0], [0,1,1], [1,0,1]]`,output:`2 matchings: (0->0,1->1,2->2) and (0->1,1->2,2->0)`,steps:[`dp[000] = 1.`,`mask=000 (man 0): can take woman 0 -> dp[001]+=1, woman 1 -> dp[010]+=1.`,`mask=001 (man 1): can take woman 1 -> dp[011]+=1, woman 2 -> dp[101]+=1.`,`mask=010 (man 1): can take woman 2 -> dp[110]+=1.`,`man 2: dp[011]->woman 2 => dp[111]+=1; dp[110]->woman 0 => dp[111]+=1. Total dp[111] = 2!`],explanation:"Using `man = popcount(mask)` avoids redundant permutations of men, reducing complexity by a factor of N."},code:{title:`Bitmask DP (TSP) & Digit DP (Digit Sum % D == 0) in C++ & Python`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Bitmask TSP: min cost visiting all N cities starting at 0 in O(N^2 * 2^N)
long long tsp(const vector<vector<long long>>& cost) {
    int n = cost.size(), full = (1 << n) - 1;
    const long long INF = 4e18;
    vector<vector<long long>> dp(1 << n, vector<long long>(n, INF));
    dp[1][0] = 0;
    for (int mask = 1; mask <= full; ++mask) {
        for (int u = 0; u < n; ++u) {
            if (dp[mask][u] == INF) continue;
            for (int v = 0; v < n; ++v) {
                if (!(mask & (1 << v)))
                    dp[mask | (1 << v)][v] = min(dp[mask | (1 << v)][v], dp[mask][u] + cost[u][v]);
            }
        }
    }
    return *min_element(dp[full].begin(), dp[full].end());
}`,python:`from functools import lru_cache

def count_digit_sum_divisible(S: str, D: int, mod: int = 10**9 + 7) -> int:
    """Counts integers in [1, S] whose digit sum is divisible by D."""
    digits = [int(c) for c in S]
    n = len(digits)

    @lru_cache(maxsize=None)
    def dfs(pos: int, rem: int, tight: bool) -> int:
        if pos == n:
            return 1 if rem == 0 else 0
        limit = digits[pos] if tight else 9
        total = 0
        for d in range(limit + 1):
            total += dfs(pos + 1, (rem + d) % D, tight and d == limit)
        return total % mod

    return (dfs(0, 0, True) - 1) % mod  # subtract 0`},references:[{topicId:`bit-manipulation`,label:`Bit Manipulation & Bitmasks (DS)`,reason:`Bitmask DP uses bitwise ops and O(3^N) submask enumeration.`},{topicId:`dynamic-programming`,label:`Dynamic Programming (Algo)`,reason:`Top-down memoization powers Digit DP.`}],problems:[{id:`atc-dp-o`,title:`Matching (AtCoder EDPC O)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_o`,rating:`EDPC-O`,subtopic:`O(N * 2^N) Bitmask DP`,hint:"Match man `popcount(mask)` to any unused compatible woman `j`."},{id:`atc-dp-s`,title:`Digit Sum (AtCoder EDPC S)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_s`,rating:`EDPC-S`,subtopic:`Classic Digit DP (10000-digit K)`,hint:"Direct implementation of `dfs(pos, rem, tight)` counting numbers in `[1, K]` with digit sum `% D == 0`."},{id:`cf-1036c`,title:`Classy Numbers`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1036/C`,rating:`1900`,subtopic:`Digit DP (At Most 3 Non-Zero Digits)`,hint:"State `(pos, nonZeroCount <= 3, tight)` solves `L, R <= 10^18` in microseconds!"}]},{id:`pattern-dp-sos-optimization`,section:`patterns`,category:`Dynamic Programming Patterns`,title:`Counting DP, Contribution Technique & DP Optimizations`,tagline:`Linearity of Expectation / Contribution-to-Total, Prefix-Sum DP, Monotonic Queue DP, and Convex Hull Trick intuition.`,difficulty:`Expert`,interviewFrequency:`CP-Focused`,overview:["When a naive DP runs in `O(N^2)` or `O(N * K^2)` and TLEs, three master techniques drop a full factor of N or K:",'1. **Contribution Technique (Swap the Sum)**: Instead of summing `f(subarray)` over all `N^2` subarrays (or `2^N` subsets), ask **"For each element `A[i]`, in how many subarrays/subsets does `A[i]` contribute?"** Multiply `A[i] * count(i)` and sum over `i = 1..N` in O(N)! Works identically for **Expected Value** via Linearity of Expectation `E[sum X_i] = sum E[X_i]` (even when `X_i` are dependent!).',"2. **Prefix-Sum DP Optimization**: When `dp[i][j] = sum_{k = j - L}^{j} dp[i-1][k]`, build a 1D prefix sum of `dp[i-1]` so each transition drops from O(K) to **O(1)**!","3. **Monotonic Queue DP Optimization**: When `dp[i][j] = min_{j - L <= k <= j} (dp[i-1][k] + C(k)) + D(j)`, maintain a sliding window Monotonic Deque of `dp[i-1][k] + C(k)` to drop transition from O(K) to **O(1) amortized**!"],whenToUse:[`Problem asks for "Sum of f(S) over all subarrays/subsets/trees" or "Expected value of total score" -> Contribution Technique / Linearity of Expectation!`,"DP transition sums over a contiguous range `[j - L, j]` -> Prefix-Sum DP!","DP transition takes `min/max` over a sliding window `[j - L, j]` -> Monotonic Deque DP!"],commonPitfalls:["Forgetting modulo normalization `((pref[r+1] - pref[l]) % MOD + MOD) % MOD` in Prefix-Sum DP!","Thinking Linearity of Expectation requires independence — IT DOES NOT! `E[X + Y] = E[X] + E[Y]` holds for ALL random variables regardless of correlation!"],subConcepts:[{title:`Prefix-Sum DP Optimization (Candies / Bounded Sum)`,summary:"Drops `O(N * K^2)` to `O(N * K)` in 4 lines.",details:["For each row `i`, compute `pref[0] = 0; pref[j+1] = (pref[j] + dp[j]) % MOD`.","Then `new_dp[j] = (pref[j + 1] - pref[max(0, j - a[i])] + MOD) % MOD` in O(1)!"]},{title:`Convex Hull Trick (CHT) Intuition`,summary:"Optimizes `dp[i] = min_{j < i} (m_j * x_i + b_j)` from O(N^2) to O(N) or O(N log N).",details:["Each earlier state `j` defines a line `y = m_j * x + b_j`. Maintain the lower envelope of lines using a deque (if slopes `m_j` and queries `x_i` are monotonic -> O(N)) or a Li Chao Segment Tree (arbitrary slopes -> O(N log MAX_X))."]}],complexities:[{operation:`Contribution Technique`,average:`O(N)`,worst:`O(N)`,space:`O(1)`},{operation:`Prefix-Sum DP Optimization`,average:`O(N * K)`,worst:`O(N * K)`,space:`O(K)`},{operation:`Monotonic Deque DP Optimization`,average:`O(N * K)`,worst:`O(N * K)`,space:`O(K)`}],pseudocodeTitle:`Prefix-Sum Optimized DP (Distribute K Candies to N Kids, kid i gets <= a[i])`,pseudocode:`dp[0..K] = 0; dp[0] = 1
for i = 0 to N - 1:
    pref[0] = 0
    for j = 0 to K:
        pref[j + 1] = (pref[j] + dp[j]) % MOD
    for j = 0 to K:
        l = max(0, j - a[i])
        dp[j] = (pref[j + 1] - pref[l] + MOD) % MOD
return dp[K]`,example:{title:`Contribution Technique: Sum of All Subarray Sums of [3, 1, 2]`,problemStatement:`Compute sum of all contiguous subarrays of [3, 1, 2] in O(N).`,input:`A = [3, 1, 2]`,output:`19`,steps:["Element A[i] appears in `(i + 1) * (N - i)` subarrays (choices for left start * choices for right end).",`i=0 (3): 1 * 3 = 3 subarrays -> 3 * 3 = 9.`,`i=1 (1): 2 * 2 = 4 subarrays -> 1 * 4 = 4.`,`i=2 (2): 3 * 1 = 3 subarrays -> 2 * 3 = 6. Total = 9 + 4 + 6 = 19 (matches [3]+[1]+[2]+[3,1]+[1,2]+[3,1,2] = 19).`],explanation:`Swapping the sum from "per subarray" to "per element" collapses O(N^2) to O(N) in one line.`},code:{title:`Prefix-Sum DP (AtCoder EDPC M: Candies) in C++ & Python`,cpp:`#include <bits/stdc++.h>
using namespace std;

long long countCandyDistributions(int K, const vector<int>& a) {
    const long long MOD = 1e9 + 7;
    vector<long long> dp(K + 1, 0), pref(K + 2, 0);
    dp[0] = 1;
    for (int limit : a) {
        pref[0] = 0;
        for (int j = 0; j <= K; ++j) pref[j + 1] = (pref[j] + dp[j]) % MOD;
        for (int j = 0; j <= K; ++j) {
            int l = max(0, j - limit);
            dp[j] = (pref[j + 1] - pref[l] + MOD) % MOD;
        }
    }
    return dp[K];
}`,python:`def count_candy_distributions(K: int, limits: list[int], mod: int = 10**9 + 7) -> int:
    dp = [0] * (K + 1)
    dp[0] = 1
    for limit in limits:
        pref = [0] * (K + 2)
        for j in range(K + 1):
            pref[j + 1] = (pref[j] + dp[j]) % mod
        dp = [(pref[j + 1] - pref[max(0, j - limit)]) % mod for j in range(K + 1)]
    return dp[K]`},references:[{topicId:`dynamic-programming`,label:`Dynamic Programming (Algo)`,reason:`Builds directly on bottom-up DP state tables.`},{topicId:`pattern-prefix-diff`,label:`Prefix Sums Pattern`,reason:`Prefix sums eliminate the inner transition loop.`},{topicId:`pattern-monotonic-stack-queue`,label:`Monotonic Stack & Queue Pattern`,reason:`Monotonic Deque optimizes min/max sliding-window DP transitions.`}],problems:[{id:`atc-dp-m`,title:`Candies (AtCoder EDPC M)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_m`,rating:`EDPC-M`,subtopic:`Prefix-Sum DP Optimization`,hint:`Use prefix sums of the previous DP row to compute each transition in O(1).`},{id:`cf-1777c`,title:`Frog 3 (AtCoder EDPC Z)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/dp/tasks/dp_z`,rating:`EDPC-Z`,subtopic:`Convex Hull Trick (CHT) DP`,hint:"Expand `(h_i - h_j)^2 + C` into `(-2 h_j) * h_i + (dp[j] + h_j^2) + h_i^2 + C` -> lines with monotonic slopes!"},{id:`cf-1696e`,title:`Sum of Subarray Distinct Counts (ABC290 E / CF 1788E)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1788/E`,rating:`2200`,subtopic:`Fenwick/SegTree DP Optimization`,hint:"Coordinate-compress prefix sums `P[i]` and query max `(dp[j] - j)` over all `P[j] <= P[i]` using a Fenwick Tree!"}]}],i=[{id:`pattern-meet-in-the-middle`,section:`patterns`,category:`CP Power Patterns`,title:`Meet in the Middle (MITM)`,tagline:`Splitting O(2^N) into two O(2^(N/2)) halves to crush N <= 40 subset & search problems.`,difficulty:`Advanced`,interviewFrequency:`CP-Focused`,overview:["When you see constraints like **`N <= 36..42`** with huge values (`A[i] <= 10^9`, ruling out Knapsack DP), `2^40 ≈ 10^12` is WAY too slow for brute force — yet **`2^(40/2) = 2^20 ≈ 10^6`** is lightning fast!","**Meet in the Middle (MITM)** splits the input into two halves: Left (`N/2` elements) and Right (`N - N/2` elements). Enumerate all `2^(N/2)` subset results of Left into list `L` and all `2^(N/2)` subset results of Right into list `R`.","Then sort `R` and combine: for each `x in L`, use **Binary Search** (`lower_bound` / `upper_bound`) or **Two Pointers** on `R` to find the optimal or counting match in `O(2^(N/2) * N)` time!"],whenToUse:["Dead giveaway constraint: **`N <= 40`** (too big for `2^N`, too small for polynomial, values up to `10^18`!).",`Subset Sum <= S, Subset Sum == S, Max Subset Sum mod M, or 4-Sum / Bidirectional shortest path.`],commonPitfalls:["Using `unordered_map` on `2^20` entries (slow hashing + high memory) instead of sorting a flat `vector<long long>` + Two Pointers / Binary Search!","Not generating subset sums in sorted order (you can merge-generate `2^(N/2)` sums in O(2^(N/2)) without even calling `std::sort`, eliminating the extra `log` factor!)."],subConcepts:[{title:`Combining Left & Right Halves`,summary:`Exact match, upper-bounded max, or modular wrap-around.`,details:["Count subsets with sum == S: for `x in L`, add `upper_bound(R, S - x) - lower_bound(R, S - x)`.","Max subset sum <= S: for `x in L` (`x <= S`), find largest `y in R` with `y <= S - x`.","Max `(x + y) % M`: best candidate is either largest `y < M - x` (no wrap) OR `R.back()` (wrap-around)!"]}],complexities:[{operation:`Meet in the Middle (Sort + BS)`,average:`O(N * 2^(N/2))`,worst:`O(N * 2^(N/2))`,space:`O(2^(N/2))`}],pseudocodeTitle:`Meet in the Middle — Max Subset Sum <= S (N <= 40)`,pseudocode:`half = N / 2
L = all 2^half subset sums of A[0 .. half-1]
R = all 2^(N - half) subset sums of A[half .. N-1]
sort(R)
best = 0
for x in L:
    if x > S: continue
    it = upper_bound(R, S - x) - 1    // largest y in R with x + y <= S
    best = max(best, x + *it)
return best`,example:{title:`Max Subset Sum <= 15 from [3, 9, 7, 11]`,problemStatement:`Find the maximum subset sum <= 15 using Meet in the Middle.`,input:`A = [3, 9, 7, 11], S = 15`,output:`14 (3 + 11)`,steps:[`Left [3, 9] -> L = [0, 3, 9, 12].`,`Right [7, 11] -> R = [0, 7, 11, 18] (sorted).`,`x=0: need <=15 -> y=11 -> sum=11.`,`x=3: need <=12 -> y=11 -> sum=14.`,`x=9: need <=6 -> y=0 -> sum=9.`,`x=12: need <=3 -> y=0 -> sum=12. Max = 14!`],explanation:`At N = 40, this reduces 10^12 operations to just 10^6!`},code:{title:`Meet in the Middle: Max Subset Sum <= S (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

vector<long long> genSums(const vector<long long>& a, int l, int r) {
    vector<long long> res = {0};
    for (int i = l; i < r; ++i) {
        int sz = res.size();
        for (int j = 0; j < sz; ++j) res.push_back(res[j] + a[i]);
    }
    return res;
}

long long maxSubsetSumAtMostS(const vector<long long>& a, long long S) {
    int n = a.size(), mid = n / 2;
    auto L = genSums(a, 0, mid);
    auto R = genSums(a, mid, n);
    sort(R.begin(), R.end());
    long long best = 0;
    for (long long x : L) {
        if (x > S) continue;
        auto it = upper_bound(R.begin(), R.end(), S - x);
        if (it != R.begin()) best = max(best, x + *prev(it));
    }
    return best;
}`,python:`from bisect import bisect_right

def gen_sums(arr: list[int]) -> list[int]:
    res = [0]
    for x in arr:
        res += [s + x for s in res]
    return res

def max_subset_sum_at_most_s(a: list[int], S: int) -> int:
    mid = len(a) // 2
    L = gen_sums(a[:mid])
    R = sorted(gen_sums(a[mid:]))
    best = 0
    for x in L:
        if x > S:
            continue
        idx = bisect_right(R, S - x) - 1
        if idx >= 0:
            best = max(best, x + R[idx])
    return best`},references:[{topicId:`recursion-backtracking`,label:`Recursion & Backtracking (Algo)`,reason:`MITM splits exponential backtracking into two halves.`},{topicId:`sorting-searching`,label:`Sorting & Searching (Algo)`,reason:`Binary search matches complementary halves in O(log 2^(N/2)).`}],problems:[{id:`cf-888e`,title:`Maximum Subsequence`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/888/E`,rating:`1800`,subtopic:`Meet in the Middle Modulo M`,hint:`N <= 35: generate all subset sums mod M for both halves; for each x in L, match largest y < M - x or R.back().`},{id:`atc-abc184-f`,title:`Programming Contest`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc184/tasks/abc184_f`,rating:`ABC-F`,subtopic:`Classic MITM Subset Sum <= T`,hint:"Direct application of `maxSubsetSumAtMostS(A, T)` for N <= 40!"},{id:`cf-1006f`,title:`Xor-Paths`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1006/F`,rating:`2100`,subtopic:`2D Grid Diagonal Meet in the Middle`,hint:"Grid 20x20: DFS from (0,0) to the main anti-diagonal `(r + c == N - 1)` and from (N-1,M-1) backwards to the same diagonal!"}]},{id:`pattern-sqrt-mo`,section:`patterns`,category:`CP Power Patterns`,title:`Square Root Decomposition & Mo's Algorithm`,tagline:`Block decomposition O(sqrt(N)), Mo's Offline Range Query Sorting O((N + Q) sqrt(N)), and Heavy-Light / Sqrt Casework.`,difficulty:`Advanced`,interviewFrequency:`CP-Focused`,overview:["**Square Root Decomposition** divides an array of size `N` into `sqrt(N)` blocks of size `B ≈ sqrt(N)`. Range queries span at most `2` partial boundary blocks (`O(B)`) plus `N / B` full blocks (`O(N / B)`), balancing total work at **`O(sqrt(N))`**!",'**Mo\'s Algorithm** answers `Q` **offline** static range queries `[L, R]` (like "count distinct elements in [L, R]" or "sum of `freq[x]^2 * x`" where Segment Trees CANNOT merge two halves!) in **`O((N + Q) * sqrt(N))`** by sorting queries by `(L / B, R)` and sliding two pointers `[curL, curR]` with O(1) `add(idx)` and `remove(idx)`!',"**Sqrt Casework (Heavy vs Light)**: Whenever total sum of sizes/degrees `<= N` (e.g., string lengths or graph degrees), there are at most `sqrt(N)` **Heavy** items (size `> sqrt(N)`) and all other items are **Light** (size `<= sqrt(N)`). Handle Light items by brute force and Heavy items by precomputation!"],whenToUse:["Offline static range queries on frequencies (`distinct count`, `mode`, `sum of freq^2 * val`) where Segment Tree merge fails -> **Mo's Algorithm**!","Problem with sum of sizes `<= N` (sets, strings, vertex degrees, triangle counting) -> **Heavy/Light Sqrt Casework**!"],commonPitfalls:["In Mo's Algorithm: ALWAYS expand `[curL, curR]` BEFORE shrinking! (`while (curL > q.l) add(--curL); while (curR < q.r) add(++curR);` BEFORE the two `remove` loops) — shrinking first can cause `curL > curR` with negative frequencies!","Using Mo's Algorithm when there are point updates without adding a 3rd time dimension (Mo's with updates uses block size `N^(2/3)`)."],subConcepts:[{title:`Mo's Zig-Zag (Odd/Even Block) Optimization`,summary:`Cuts Mo's runtime in HALF with 1 line of comparator code!`,details:["For even blocks `L / B`, sort `R` ASCENDING; for odd blocks `L / B`, sort `R` DESCENDING! This eliminates the `R` pointer snapping back from N to 0 at every block boundary."]}],complexities:[{operation:`Sqrt Block Update / Query`,average:`O(1) / O(sqrt(N))`,worst:`O(sqrt(N))`,space:`O(N)`},{operation:`Mo's Algorithm (N, Q)`,average:`O((N + Q) sqrt(N))`,worst:`O((N + Q) sqrt(N))`,space:`O(N + Q)`}],pseudocodeTitle:`Mo's Algorithm (Offline Range Queries with O(1) Add/Remove)`,pseudocode:`B = max(1, floor(N / sqrt(Q)))
sort queries by (q.l / B, (q.l / B is even) ? q.r : -q.r)

curL = 0, curR = -1
for q in queries:
    while curL > q.l: add(--curL)      // EXPAND FIRST!
    while curR < q.r: add(++curR)
    while curL < q.l: remove(curL++)   // SHRINK SECOND!
    while curR > q.r: remove(curR--)
    ans[q.id] = currentAnswer`,example:{title:`Mo's Algorithm: Distinct Elements in [L, R]`,problemStatement:"Maintain `distinct` count under `add(idx)` and `remove(idx)` in O(1).",input:`A = [1, 2, 1, 3, 2], queries = [(0,2), (1,4)]`,output:`[2, 3]`,steps:[`add(idx): if (++freq[A[idx]] == 1) distinct++;`,`remove(idx): if (--freq[A[idx]] == 0) distinct--;`,`Query (0,2): window [1,2,1] -> freq={1:2, 2:1}, distinct=2.`,`Query (1,4): expand R to 4 (add 3, add 2), shrink L to 1 (remove 1) -> [2,1,3,2], distinct=3.`],explanation:"Because queries are ordered by block of `L` and monotonic `R`, `curL` moves O(Q * B) and `curR` moves O(N * (N/B)) = O((N + Q) sqrt(N))."},code:{title:`Mo's Algorithm Template — Distinct Count per Range (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

struct Query { int l, r, id; };

vector<int> mosDistinct(const vector<int>& a, vector<Query> qs) {
    int n = a.size(), q = qs.size();
    int B = max(1, (int)(n / sqrt(max(1, q))));
    sort(qs.begin(), qs.end(), [&](const Query& x, const Query& y) {
        int bx = x.l / B, by = y.l / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? (x.r > y.r) : (x.r < y.r);
    });

    vector<int> freq(1000005, 0), ans(q);
    int distinct = 0, curL = 0, curR = -1;
    auto add = [&](int i) { if (++freq[a[i]] == 1) distinct++; };
    auto rem = [&](int i) { if (--freq[a[i]] == 0) distinct--; };

    for (auto& qr : qs) {
        while (curL > qr.l) add(--curL);
        while (curR < qr.r) add(++curR);
        while (curL < qr.l) rem(curL++);
        while (curR > qr.r) rem(curR--);
        ans[qr.id] = distinct;
    }
    return ans;
}`,python:`import math

def mos_distinct(a: list[int], queries: list[tuple[int, int]]) -> list[int]:
    n, q = len(a), len(queries)
    B = max(1, int(n / math.sqrt(max(1, q))))
    indexed = [(l, r, i) for i, (l, r) in enumerate(queries)]
    indexed.sort(key=lambda x: (x[0] // B, -x[1] if (x[0] // B) & 1 else x[1]))

    freq: dict[int, int] = {}
    distinct = 0
    cur_l, cur_r = 0, -1
    ans = [0] * q

    for l, r, idx in indexed:
        while cur_l > l:
            cur_l -= 1
            v = a[cur_l]
            freq[v] = freq.get(v, 0) + 1
            if freq[v] == 1: distinct += 1
        while cur_r < r:
            cur_r += 1
            v = a[cur_r]
            freq[v] = freq.get(v, 0) + 1
            if freq[v] == 1: distinct += 1
        while cur_l < l:
            v = a[cur_l]
            freq[v] -= 1
            if freq[v] == 0: distinct -= 1
            cur_l += 1
        while cur_r > r:
            v = a[cur_r]
            freq[v] -= 1
            if freq[v] == 0: distinct -= 1
            cur_r -= 1
        ans[idx] = distinct
    return ans`},references:[{topicId:`segment-tree`,label:`Segment Trees (DS)`,reason:`Use Mo's Algorithm when the range aggregate cannot be merged across a Segment Tree.`},{topicId:`arrays-strings`,label:`Arrays & Strings (DS)`,reason:`Flat frequency arrays keep Mo's add/remove strictly O(1).`}],problems:[{id:`cf-86d`,title:`Powerful array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/86/D`,rating:`2200`,subtopic:`Classic Mo's Algorithm`,hint:"When `cnt[x]` increases by 1, `cnt[x]^2 * x` changes by `(2 * cnt[x] + 1) * x` in O(1)!"},{id:`cf-220b`,title:`Little Elephant and Array`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/220/B`,rating:`1800`,subtopic:`Mo's Algorithm (Count x with freq[x] == x)`,hint:"Ignore values > N; update `matches` whenever `freq[x]` enters or leaves `x`."},{id:`atc-abc242-g`,title:`Range Pairing Query`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc242/tasks/abc242_g`,rating:`ABC-G`,subtopic:`Mo's Algorithm (Sum of floor(freq[x] / 2))`,hint:"On add: `pairs += (++freq[x] % 2 == 0)`; on remove: `pairs -= (freq[x]-- % 2 == 0)`."}]},{id:`pattern-greedy-exchange`,section:`patterns`,category:`CP Power Patterns`,title:`Regret Greedy (Priority Queue Undo) & Exchange`,tagline:`Greedy with an "Undo" button via Min/Max Heap, Deadline Scheduling, and Stock Buy-Sell with Regret.`,difficulty:`Advanced`,interviewFrequency:`High`,overview:[`Standard Greedy commits to choices permanently and fails when an early choice blocks a better future choice. **Regret Greedy** (also called **Greedy with Undo / Priority Queue Greedy**) fixes this by **allowing you to undo your worst past choice using a Heap!**`,`Classic example (Course Schedule III / Potions Hard): Take EVERY item as you scan left-to-right, pushing its cost/penalty into a Heap. The moment a constraint is violated (health < 0, or total time > deadline), **regret (evict) the single worst item taken so far** from the Heap!`,'This generalizes into the **Slope Trick** (maintaining piecewise-linear convex DP functions using two heaps) and solves famous problems like "Buy/Sell Stock Unlimited with Regret" (`cf-865d`: push each price `p` into a min-heap TWICE — once as a real buy, once as a virtual "undo previous sell" option!).'],whenToUse:[`Maximize count of tasks/items under deadlines or running non-negative health/budget -> **Regret Greedy with Heap**!`,`Maximize profit buying/selling at most 1 stock per day -> **Double-Push Regret Min-Heap**!`],commonPitfalls:["Forgetting to check `!pq.empty()` or forgetting to restore the budget/health when popping the regretted element.",'In Stock Regret (`Buy Low Sell High`): pushing `p` only ONCE instead of TWICE when `p > pq.top()` — the second push represents the right to later "cancel" selling at `p` and sell even higher!'],subConcepts:[{title:`Double-Push Stock Regret Trick (CF 865D)`,summary:"Allows `(sell at p2) - (buy at p1)` to later convert into `(sell at p3) - (buy at p1)` via `(p3 - p2) + (p2 - p1)`.",details:["For each day's price `p`: if `!pq.empty() && pq.top() < p`, add `p - pq.top()` to profit, `pq.pop()`, and push `p` (virtual undo). Always push `p` (real buy option) too!"]}],complexities:[{operation:`Regret Greedy (N items)`,average:`O(N log N)`,worst:`O(N log N)`,space:`O(N)`}],pseudocodeTitle:`Regret Greedy — Max Tasks Completed Before Deadlines`,pseudocode:`sort tasks by deadline ascending
curTime = 0
maxHeap taken = []
for (duration, deadline) in tasks:
    curTime += duration
    taken.push(duration)
    if curTime > deadline:
        curTime -= taken.pop()        // Regret the longest task taken so far!
return taken.size`,example:{title:`Potions Regret Greedy on [4, -4, 1, -3, 1, -3]`,problemStatement:`Start with health 0. Drink maximum potions while keeping running health >= 0.`,input:`[4, -4, 1, -3, 1, -3]`,output:`5 potions (skip one -4 -> take [4, 1, -3, 1, -3] = 0)`,steps:[`Drink 4: hp=4, minHeap=[].`,`Drink -4: hp=0, minHeap=[-4].`,`Drink 1: hp=1, minHeap=[-4].`,`Drink -3: hp=-2 < 0! Pop most negative (-4): hp = -2 - (-4) = 2, minHeap=[-3].`,`Drink 1: hp=3, minHeap=[-3].`,`Drink -3: hp=0, minHeap=[-3, -3]. Total drank = 5!`],explanation:"Regretting `-4` swapped a 1-for-1 potion count while strictly increasing remaining health by `+4`."},code:{title:`Regret Greedy: Max Potions & Buy Low Sell High (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Max potions drank keeping prefix health >= 0
int maxPotions(const vector<long long>& a) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    long long hp = 0;
    int taken = 0;
    for (long long x : a) {
        hp += x;
        taken++;
        if (x < 0) pq.push(x);
        if (hp < 0) {
            hp -= pq.top(); pq.pop();
            taken--;
        }
    }
    return taken;
}

// CF 865D: Buy Low Sell High (Regret Min-Heap)
long long maxStockProfit(const vector<long long>& prices) {
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    long long profit = 0;
    for (long long p : prices) {
        if (!pq.empty() && pq.top() < p) {
            profit += p - pq.top();
            pq.pop();
            pq.push(p); // virtual undo option
        }
        pq.push(p);     // real buy option
    }
    return profit;
}`,python:`import heapq

def max_potions(a: list[int]) -> int:
    pq: list[int] = []
    hp = 0
    taken = 0
    for x in a:
        hp += x
        taken += 1
        if x < 0:
            heapq.heappush(pq, x)
        if hp < 0:
            hp -= heapq.heappop(pq)
            taken -= 1
    return taken

def max_stock_profit(prices: list[int]) -> int:
    pq: list[int] = []
    profit = 0
    for p in prices:
        if pq and pq[0] < p:
            profit += p - heapq.heappop(pq)
            heapq.heappush(pq, p)  # virtual undo
        heapq.heappush(pq, p)      # real buy
    return profit`},references:[{topicId:`greedy`,label:`Greedy Algorithms (Algo)`,reason:`Explains Exchange Argument proofs behind greedy scheduling.`},{topicId:`heaps-priority-queues`,label:`Heaps & Priority Queues (DS)`,reason:`Heaps extract the worst previous decision in O(log N).`}],problems:[{id:`cf-865d`,title:`Buy Low Sell High`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/865/D`,rating:`2400`,subtopic:`Double-Push Regret Min-Heap`,hint:`Match each day p with the cheapest available buy/undo price in a min-heap, pushing p twice when matched.`},{id:`cf-1526c2-p`,title:`Potions (Hard Version)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1526/C2`,rating:`1600`,subtopic:`Regret Greedy on Prefix Sum >= 0`,hint:`Drink every potion; whenever health drops < 0, regret the most negative potion consumed so far.`},{id:`cf-1196f`,title:`Work Scheduling (ABC137 D - Summer Vacation)`,platform:`AtCoder`,url:`https://atcoder.jp/contests/abc137/tasks/abc137_d`,rating:`ABC-D`,subtopic:`Reverse-Day Max-Heap Greedy`,hint:`Iterate days backwards from M-1 down to 0, unlocking jobs with A_i <= remaining_days into a max-heap!`}]},{id:`pattern-constructive-invariants`,section:`patterns`,category:`CP Power Patterns`,title:`Constructive Algorithms, Invariants & Interactive`,tagline:`Finding parity/sum/XOR invariants, working backwards from the goal, induction construction, and interactive flush rules.`,difficulty:`Intermediate`,interviewFrequency:`CP-Focused`,overview:[`Codeforces Div.2 A–D is packed with **Constructive** and **Ad-hoc Invariant** problems that don't fit a standard textbook DS — instead, they reward systematic mathematical thinking:`,"1. **Invariants & Monovariants**: Identify a quantity that **NEVER changes** under allowed operations (total sum, parity `sum % 2`, XOR sum, inversion parity, `sum of (-1)^i * a[i]`, or `gcd` of differences). If the start and goal have different invariants, the answer is IMMEDIATELY `NO`!","2. **Work Backwards & Solve Small Cases**: Reverse the operation (transform goal -> start), or write a 10-line brute-force script for `N = 2, 3, 4, 5` to discover the exact constructive pattern (alternating high/low, checkerboard 2-coloring, induction `N -> N + 2`).","3. **Interactive Problems**: Your program exchanges queries with an online judge. ALWAYS flush stdout (`cout << flush` / `endl` in C++, `sys.stdout.flush()` in Python) after every query, and watch query budgets (`log2(N)` -> Binary Search; `2N` -> linear sweep)."],whenToUse:[`Problem asks "Output ANY valid array/graph/sequence satisfying conditions, or -1 if impossible" -> Constructive + Invariant.`,'Problem allows an unusual transformation ("pick two adjacent elements and add +1 to both") -> find the invariant (here, alternating sum `a[0] - a[1] + a[2] - ...` never changes!).',`Problem says "This is an interactive problem. You can make at most Q queries..." -> Interactive pattern.`],commonPitfalls:["Forgetting to flush stdout in Interactive problems -> guaranteed **Idleness Limit Exceeded (ILE)**! Never use `cin.tie(nullptr)` without manually flushing `cout << endl` after every query.",`Proving necessity of an invariant without checking sufficiency (always verify a concrete construction achieves the bound!).`],subConcepts:[{title:`Top 5 CP Invariants to Check First`,summary:`Your 30-second checklist on any transformation problem.`,details:["1. Total Sum `sum(A)` or `sum(A) mod K`.","2. Alternating Sum `a_0 - a_1 + a_2 - a_3 ...` (invariant under adding +c to adjacent pairs!).","3. Total XOR `a_0 ^ a_1 ^ ...` (invariant under replacing `a, b` with `a^x, b^x`).",`4. Parity of Inversions (every swap flips inversion parity!).`,"5. Checkerboard `(r + c) % 2` coloring on grids (every orthogonal step flips color!)."]},{title:`Interactive Query Budget Hints`,summary:"The query limit `Q` literally tells you the intended algorithm!",details:["`Q = ceil(log2(N))` (e.g., 20 for `10^6`, 30 for `10^9`) -> Standard Binary Search.","`Q = 2 * log2(N)` -> Exponential Search + Binary Search or Ternary Search.","`Q = N` or `N + 1` -> Anchor at index 1 and query `(1, i)` for all `i = 2..N`!"]}],complexities:[{operation:`Invariant Check / Construction`,average:`O(N)`,worst:`O(N)`,space:`O(N)`},{operation:`Interactive Binary Search`,average:`O(log N) queries`,worst:`O(log N) queries`,space:`O(1)`}],pseudocodeTitle:`Interactive Binary Search Template (Always Flush!)`,pseudocode:`lo = 1, hi = N
while lo < hi:
    mid = lo + (hi - lo) / 2
    print("? " + mid)
    FLUSH_STDOUT()
    response = readInput()
    if response == "<": hi = mid - 1
    else: lo = mid
print("! " + lo)
FLUSH_STDOUT()`,example:{title:`Alternating-Sum Invariant on Adjacent +1 Operations`,problemStatement:"Can `[1, 4, 2]` become `[0, 0, 0]` by adding/subtracting 1 from any two adjacent elements?",input:`A = [1, 4, 2]`,output:`NO (alternating sum is 1 - 4 + 2 = -1 != 0)`,steps:[`Let I = a[0] - a[1] + a[2].`,`Adding +c to (a[0], a[1]) changes I by (+c - c) = 0; adding +c to (a[1], a[2]) changes I by (-c + c) = 0!`,`Thus I is invariant! Start has I = -1, goal [0,0,0] has I = 0 -> Impossible!`],explanation:`A 2-second invariant check immediately proves impossibility without exploring any search tree.`},code:{title:`Interactive Problem Query Wrapper (C++ & Python)`,cpp:`#include <bits/stdc++.h>
using namespace std;

// Safe interactive query helper (flushes every time!)
int ask(int mid) {
    cout << "? " << mid << endl; // endl automatically flushes!
    string res;
    cin >> res;
    return res == ">=" ? 1 : 0;
}

void solveInteractive(int n) {
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (ask(mid)) lo = mid;
        else hi = mid - 1;
    }
    cout << "! " << lo << endl;
}`,python:`import sys

def ask(mid: int) -> bool:
    sys.stdout.write(f"? {mid}\\n")
    sys.stdout.flush()  # CRITICAL: always flush in interactive problems!
    return sys.stdin.readline().strip() == ">="

def solve_interactive(n: int) -> None:
    lo, hi = 1, n
    while lo < hi:
        mid = lo + (hi - lo + 1) // 2
        if ask(mid):
            lo = mid
        else:
            hi = mid - 1
    sys.stdout.write(f"! {lo}\\n")
    sys.stdout.flush()`},references:[{topicId:`math-number-theory`,label:`Math & Number Theory (Algo)`,reason:`Modular parity, GCD, and sum invariants power constructive proofs.`},{topicId:`sorting-searching`,label:`Sorting & Searching (Algo)`,reason:`Binary search is the #1 interactive query strategy.`}],problems:[{id:`cf-1486c2`,title:`Guessing the Greatest (hard version)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1486/C2`,rating:`1900`,subtopic:`Interactive Binary Search (20 Queries)`,hint:"Query `[1, N]` to locate the 2nd max `s`; query `[1, s]` to know which side of `s` holds the max, then binary search that side!"},{id:`cf-1365c`,title:`Constructive Parity Practice (CF 1365B - Trouble Sort)`,platform:`Codeforces`,url:`https://codeforces.com/problemset/problem/1365/B`,rating:`1300`,subtopic:`Swap Invariant`,hint:`If BOTH types (0 and 1) exist, you can simulate ANY swap using a third opposite-type element as a temporary buffer!`},{id:`atc-arc113-c`,title:`String Invasion`,platform:`AtCoder`,url:`https://atcoder.jp/contests/arc113/tasks/arc113_c`,rating:`ARC-C`,subtopic:`Working Backwards / Right-to-Left Invariant`,hint:"Scan right-to-left: whenever `s[i] == s[i+1]`, overwriting the entire suffix gives `(n - i - 2) - freq[s[i]]` operations!"}]}];export{e as a,t as i,r as n,n as r,i as t};