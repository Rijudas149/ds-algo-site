import { PatternWalkthrough } from '../../types/content';

export const patternWalkthroughs1: Record<string, PatternWalkthrough> = {
  'pattern-two-pointers': {
    problemTitle: 'Count Pairs (i < j) with A[i] + A[j] <= X',
    bruteForce: {
      title: 'Brute Force — Check All Pairs with Nested Loops',
      explanation:
        'Test every ordered pair (i, j) with 0 <= i < j < N using two nested loops. At N = 2 × 10⁵, this executes N(N-1)/2 ≈ 2 × 10¹⁰ checks -> guaranteed TLE.',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(1)',
      pseudocode: `count = 0
for i = 0 to N - 1:
    for j = i + 1 to N - 1:
        if A[i] + A[j] <= X:
            count += 1
return count`,
      cpp: `long long countPairsBrute(const vector<long long>& a, long long X) {
    long long cnt = 0;
    int n = a.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (a[i] + a[j] <= X) cnt++;
    return cnt;
}`,
      python: `def count_pairs_brute(a: list[int], X: int) -> int:
    cnt = 0
    n = len(a)
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] <= X:
                cnt += 1
    return cnt`,
    },
    improved: {
      title: 'Improved — Sort + Opposite-Ends Two Pointers',
      explanation:
        'Sort A ascending. Place l = 0, r = N - 1. If A[l] + A[r] <= X, then A[l] validly pairs with EVERY element in [l+1 .. r] (count = r - l), so add (r - l) and advance l++. Otherwise A[r] is too large even for the smallest remaining element A[l], so decrement r--. Each pointer moves at most N times!',
      timeComplexity: 'O(N log N) (O(N) if already sorted)',
      spaceComplexity: 'O(1)',
      pseudocode: `sort(A)
l = 0, r = N - 1, count = 0
while l < r:
    if A[l] + A[r] <= X:
        count += (r - l)
        l += 1
    else:
        r -= 1
return count`,
      cpp: `long long countPairsOptimal(vector<long long> a, long long X) {
    sort(a.begin(), a.end());
    long long cnt = 0;
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        if (a[l] + a[r] <= X) { cnt += (r - l); l++; }
        else r--;
    }
    return cnt;
}`,
      python: `def count_pairs_optimal(a: list[int], X: int) -> int:
    a = sorted(a)
    cnt, l, r = 0, 0, len(a) - 1
    while l < r:
        if a[l] + a[r] <= X:
            cnt += r - l
            l += 1
        else:
            r -= 1
    return cnt`,
    },
    classicQuestions: [
      { subpattern: 'Opposite Ends', question: '2Sum (Sorted), 3Sum, 4Sum, Pair Sum in [L, R]', idea: 'Sort and converge l, r inward eliminating a full row per step.' },
      { subpattern: 'Opposite Ends (Greedy)', question: 'Container With Most Water & Trapping Rain Water', idea: 'Move the shorter boundary inward since it caps the water level.' },
      { subpattern: 'Same Direction (Read/Write)', question: 'Remove Duplicates In-Place & Move Zeros to End', idea: 'Slow pointer marks write slot; fast pointer scans valid elements.' },
      { subpattern: 'Fast & Slow (Floyd)', question: 'Linked List Cycle Entry & Functional Graph Period', idea: 'Fast moves 2x, slow 1x; reset slow to head after meeting to find entry.' },
    ],
  },
  'pattern-sliding-window': {
    problemTitle: 'Longest Subarray with At Most K Distinct Elements',
    bruteForce: {
      title: 'Brute Force — Enumerate Every Subarray [i..j]',
      explanation:
        'Try every start index i and expand end index j while tracking distinct elements in a fresh set for each i. Takes O(N²) time -> TLE for N = 2 × 10⁵.',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(N)',
      pseudocode: `best = 0
for i = 0 to N - 1:
    seen = empty set
    for j = i to N - 1:
        seen.add(A[j])
        if seen.size > K: break
        best = max(best, j - i + 1)
return best`,
      cpp: `int longestAtMostKBrute(const vector<int>& a, int k) {
    int n = a.size(), best = 0;
    for (int i = 0; i < n; ++i) {
        unordered_set<int> seen;
        for (int j = i; j < n; ++j) {
            seen.insert(a[j]);
            if ((int)seen.size() > k) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
      python: `def longest_at_most_k_brute(a: list[int], k: int) -> int:
    n, best = len(a), 0
    for i in range(n):
        seen = set()
        for j in range(i, n):
            seen.add(a[j])
            if len(seen) > k:
                break
            best = max(best, j - i + 1)
    return best`,
    },
    improved: {
      title: 'Improved — Variable Sliding Window with Frequency Map',
      explanation:
        'Maintain one frequency map for active window [l..r]. Expand r by 1 each step; whenever distinct > K, shrink l rightward until distinct <= K again. Each element enters once and leaves at most once -> O(N)!',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(K)',
      pseudocode: `freq = empty map; l = 0; distinct = 0; best = 0
for r = 0 to N - 1:
    if freq[A[r]] == 0: distinct += 1
    freq[A[r]] += 1
    while distinct > K:
        freq[A[l]] -= 1
        if freq[A[l]] == 0: distinct -= 1
        l += 1
    best = max(best, r - l + 1)
return best`,
      cpp: `int longestAtMostKOptimal(const vector<int>& a, int k) {
    unordered_map<int, int> freq;
    int l = 0, distinct = 0, best = 0;
    for (int r = 0; r < (int)a.size(); ++r) {
        if (++freq[a[r]] == 1) distinct++;
        while (distinct > k) {
            if (--freq[a[l]] == 0) distinct--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
      python: `from collections import defaultdict

def longest_at_most_k_optimal(a: list[int], k: int) -> int:
    freq = defaultdict(int)
    l = distinct = best = 0
    for r, x in enumerate(a):
        if freq[x] == 0:
            distinct += 1
        freq[x] += 1
        while distinct > k:
            freq[a[l]] -= 1
            if freq[a[l]] == 0:
                distinct -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    classicQuestions: [
      { subpattern: 'Fixed-Size Window', question: 'Max Sum Subarray of Size K & Find All Anagrams in String', idea: 'Slide r and drop r - K in O(1) per step.' },
      { subpattern: 'Variable Longest', question: 'Longest Substring Without Repeating Chars & Max Consecutive Ones III', idea: 'Expand r, shrink l while invalid, maximize r - l + 1.' },
      { subpattern: 'Variable Shortest', question: 'Minimum Size Subarray Sum >= S & Minimum Window Substring', idea: 'Expand r, shrink l while VALID, minimize r - l + 1.' },
      { subpattern: 'Exact-K Counting', question: 'Subarrays with Exactly K Distinct Integers', idea: 'Compute atMost(K) - atMost(K - 1) where each valid r adds (r - l + 1).' },
    ],
  },
  'pattern-prefix-diff': {
    problemTitle: 'Q Range-Add Updates [L, R] += v Followed by Final Array',
    bruteForce: {
      title: 'Brute Force — Loop Over [L..R] on Every Update',
      explanation:
        'For each of Q updates, loop i from L to R and add v to A[i]. When Q = 2 × 10⁵ and N = 2 × 10⁵, worst-case work is Q · N = 4 × 10¹⁰ -> TLE.',
      timeComplexity: 'O(Q · N)',
      spaceComplexity: 'O(N)',
      pseudocode: `for each update (L, R, v):
    for i = L to R:
        A[i] += v
return A`,
      cpp: `void rangeAddBrute(vector<long long>& a, const vector<tuple<int,int,long long>>& ops) {
    for (auto [l, r, v] : ops)
        for (int i = l; i <= r; ++i) a[i] += v;
}`,
      python: `def range_add_brute(a: list[int], ops: list[tuple[int, int, int]]) -> None:
    for l, r, v in ops:
        for i in range(l, r + 1):
            a[i] += v`,
    },
    improved: {
      title: 'Improved — Difference Array + Single Prefix Sum Pass',
      explanation:
        'Record only the boundary impulses: D[L] += v and D[R + 1] -= v in O(1) per update. After all Q updates, run ONE O(N) prefix sum pass over D to materialize every element of A!',
      timeComplexity: 'O(Q + N)',
      spaceComplexity: 'O(N)',
      pseudocode: `D[0..N] = 0
for each update (L, R, v):
    D[L] += v
    D[R + 1] -= v
run = 0
for i = 0 to N - 1:
    run += D[i]
    A[i] += run`,
      cpp: `void rangeAddOptimal(vector<long long>& a, const vector<tuple<int,int,long long>>& ops) {
    int n = a.size();
    vector<long long> diff(n + 1, 0);
    for (auto [l, r, v] : ops) {
        diff[l] += v;
        if (r + 1 < n) diff[r + 1] -= v;
    }
    long long run = 0;
    for (int i = 0; i < n; ++i) { run += diff[i]; a[i] += run; }
}`,
      python: `def range_add_optimal(a: list[int], ops: list[tuple[int, int, int]]) -> None:
    n = len(a)
    diff = [0] * (n + 1)
    for l, r, v in ops:
        diff[l] += v
        if r + 1 < n:
            diff[r + 1] -= v
    run = 0
    for i in range(n):
        run += diff[i]
        a[i] += run`,
    },
    classicQuestions: [
      { subpattern: '1D Prefix Sum / XOR', question: 'Static Range Sum / XOR Queries & Equilibrium Index', idea: 'Answer [L, R] in O(1) via P[R+1] - P[L] or X[R+1] ^ X[L].' },
      { subpattern: 'Prefix + HashMap', question: 'Subarray Sum Equals K & Subarray Sums Divisible by K', idea: 'Count prior prefixes matching pref - K or pref % K.' },
      { subpattern: '2D Prefix & Diff', question: '2D Submatrix Sum Queries & 2D Rectangle Painting', idea: 'Use 4-corner inclusion-exclusion for O(1) 2D queries/updates.' },
      { subpattern: 'Prefix + Suffix Split', question: 'Product of Array Except Self & GCD Except One Element', idea: 'Combine pref[i-1] with suff[i+1] without needing division.' },
    ],
  },
  'pattern-cyclic-sort-inplace': {
    problemTitle: 'Find First Missing Positive Integer in O(N) Time, O(1) Space',
    bruteForce: {
      title: 'Brute Force — Sort or Hash Set Lookup',
      explanation:
        'Insert all elements into a Hash Set (O(N) extra space) or sort the array (O(N log N) time), then scan x = 1..N+1 to find the first missing integer. Fails strict O(N) time + O(1) space constraint.',
      timeComplexity: 'O(N log N) sort / O(N) hash',
      spaceComplexity: 'O(1) sort / O(N) hash',
      pseudocode: `S = set(A)
for x = 1 to N + 1:
    if x not in S: return x`,
      cpp: `int firstMissingBrute(const vector<int>& a) {
    unordered_set<int> s(a.begin(), a.end());
    for (int x = 1; ; ++x) if (!s.count(x)) return x;
}`,
      python: `def first_missing_brute(a: list[int]) -> int:
    s = set(a)
    x = 1
    while x in s:
        x += 1
    return x`,
    },
    improved: {
      title: 'Improved — In-Place Cyclic Sort (Place v at Index v - 1)',
      explanation:
        'The answer MUST lie in [1..N+1]. Swap every valid value v ∈ [1..N] directly to its home slot A[v - 1] while A[v - 1] != v. Each swap puts at least one element into its final position forever (≤ N swaps total!). Then the first index i with A[i] != i + 1 is the answer.',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      pseudocode: `for i = 0 to N - 1:
    while 1 <= A[i] <= N and A[A[i] - 1] != A[i]:
        swap(A[i], A[A[i] - 1])
for i = 0 to N - 1:
    if A[i] != i + 1: return i + 1
return N + 1`,
      cpp: `int firstMissingOptimal(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n; ++i)
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i])
            swap(a[i], a[a[i] - 1]);
    for (int i = 0; i < n; ++i) if (a[i] != i + 1) return i + 1;
    return n + 1;
}`,
      python: `def first_missing_optimal(a: list[int]) -> int:
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]
    for i, v in enumerate(a):
        if v != i + 1:
            return i + 1
    return n + 1`,
    },
    classicQuestions: [
      { subpattern: 'Cyclic Sort', question: 'First Missing Positive, Find All Duplicates in [1..N], Missing Number', idea: 'Place each value v at index v - 1 in O(N) swaps.' },
      { subpattern: 'Permutation Cycles', question: 'Minimum Swaps to Sort Permutation & K-th Power of Permutation', idea: 'Decompose into cycles; min swaps = N - (# of cycles).' },
      { subpattern: '3-Way Partition', question: 'Sort Colors (0s, 1s, 2s) — Dutch National Flag', idea: 'Maintain [0..lo-1]=0, [lo..mid-1]=1, [hi+1..n-1]=2 in one pass.' },
      { subpattern: 'Voting & Kadane', question: 'Majority Element (> N/2, > N/3) & Max Subarray Sum (Linear/Circular)', idea: 'Boyer-Moore cancellation and Kadane running prefix reset.' },
    ],
  },
  'pattern-binary-search-answer': {
    problemTitle: 'Minimize Maximum Subarray Sum When Splitting into K Parts',
    bruteForce: {
      title: 'Brute Force — Try Every Possible Cap X Linearly (or O(N²K) DP)',
      explanation:
        'Test every candidate maximum sum X from max(A) up to sum(A) one by one using a greedy O(N) check. Since sum(A) can be 10¹⁴, linear scan takes O(N · sum(A)) -> completely impossible!',
      timeComplexity: 'O(N · sum(A))',
      spaceComplexity: 'O(1)',
      pseudocode: `for X = max(A) to sum(A):
    if canSplit(A, K, X):
        return X`,
      cpp: `long long splitBrute(const vector<long long>& a, int K) {
    long long lo = *max_element(a.begin(), a.end());
    long long hi = accumulate(a.begin(), a.end(), 0LL);
    for (long long x = lo; x <= hi; ++x) {
        int parts = 1; long long cur = 0;
        for (long long v : a) {
            if (cur + v > x) { parts++; cur = v; }
            else cur += v;
        }
        if (parts <= K) return x;
    }
    return hi;
}`,
      python: `def split_brute(a: list[int], K: int) -> int:
    for x in range(max(a), sum(a) + 1):
        parts, cur = 1, 0
        for v in a:
            if cur + v > x:
                parts += 1
                cur = v
            else:
                cur += v
        if parts <= K:
            return x
    return sum(a)`,
    },
    improved: {
      title: 'Improved — Binary Search Over Monotonic Answer Space [max(A), sum(A)]',
      explanation:
        'Notice monotonicity: if cap X works (parts <= K), every larger cap X + 1 also works (F…F T…T). Binary search X to cut 10¹⁴ candidates down to just ~47 greedy O(N) checks!',
      timeComplexity: 'O(N · log(sum(A)))',
      spaceComplexity: 'O(1)',
      pseudocode: `lo = max(A), hi = sum(A)
while lo < hi:
    mid = lo + (hi - lo) / 2
    if canSplit(A, K, mid): hi = mid
    else: lo = mid + 1
return lo`,
      cpp: `long long splitOptimal(const vector<long long>& a, int K) {
    long long lo = *max_element(a.begin(), a.end());
    long long hi = accumulate(a.begin(), a.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int parts = 1; long long cur = 0;
        for (long long v : a) {
            if (cur + v > mid) { parts++; cur = v; }
            else cur += v;
        }
        if (parts <= K) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
      python: `def split_optimal(a: list[int], K: int) -> int:
    lo, hi = max(a), sum(a)
    while lo < hi:
        mid = (lo + hi) // 2
        parts, cur = 1, 0
        for v in a:
            if cur + v > mid:
                parts += 1
                cur = v
            else:
                cur += v
        if parts <= K:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    classicQuestions: [
      { subpattern: 'Minimize the Maximum', question: 'Allocate Books / Split Array Largest Sum / Koko Eating Bananas', idea: 'Binary search ceiling X; greedily pack into <= K groups.' },
      { subpattern: 'Maximize the Minimum', question: 'Aggressive Cows / Magnetic Force Between Balls', idea: 'Binary search min gap D; greedily place items >= D apart.' },
      { subpattern: 'K-th Smallest Value', question: 'K-th Smallest in Multiplication Table / K-th Pair Sum', idea: 'Binary search value mid and check count(<= mid) >= K.' },
      { subpattern: 'Real / Ratio Search', question: 'Maximize Average Value sum(a_i)/sum(b_i) over K Items', idea: '80 iterations of real BS checking max sum(a_i - mid * b_i) >= 0.' },
    ],
  },
  'pattern-merge-intervals': {
    problemTitle: 'Maximum Simultaneous Overlapping Intervals (Meeting Rooms II)',
    bruteForce: {
      title: 'Brute Force — For Every Interval Start, Count All Covering Intervals',
      explanation:
        'Because max overlap must occur at some interval\'s start coordinate L_i, test every L_i against all N intervals [L_j, R_j). Takes O(N²) time -> TLE at N = 2 × 10⁵.',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(1)',
      pseudocode: `best = 0
for (L_i, R_i) in intervals:
    cnt = 0
    for (L_j, R_j) in intervals:
        if L_j <= L_i < R_j: cnt += 1
    best = max(best, cnt)
return best`,
      cpp: `int maxOverlapBrute(const vector<pair<int,int>>& ivs) {
    int best = 0;
    for (auto [li, ri] : ivs) {
        int cnt = 0;
        for (auto [lj, rj] : ivs) if (lj <= li && li < rj) cnt++;
        best = max(best, cnt);
    }
    return best;
}`,
      python: `def max_overlap_brute(ivs: list[tuple[int, int]]) -> int:
    best = 0
    for li, _ in ivs:
        cnt = sum(1 for lj, rj in ivs if lj <= li < rj)
        best = max(best, cnt)
    return best`,
    },
    improved: {
      title: 'Improved — Line Sweep Event Sorting (+1 at L, -1 at R)',
      explanation:
        'Convert each half-open interval [L, R) into two events: (L, +1) and (R, -1). Sort all 2N events by coordinate (putting -1 before +1 on ties) and sweep once tracking running active count!',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      pseudocode: `events = []
for (L, R) in intervals:
    events.push((L, +1)); events.push((R, -1))
sort(events)
active = 0, best = 0
for (x, d) in events:
    active += d
    best = max(best, active)
return best`,
      cpp: `int maxOverlapOptimal(const vector<pair<int,int>>& ivs) {
    vector<pair<int,int>> ev;
    for (auto [l, r] : ivs) { ev.push_back({l, +1}); ev.push_back({r, -1}); }
    sort(ev.begin(), ev.end());
    int active = 0, best = 0;
    for (auto [x, d] : ev) { active += d; best = max(best, active); }
    return best;
}`,
      python: `def max_overlap_optimal(ivs: list[tuple[int, int]]) -> int:
    ev = []
    for l, r in ivs:
        ev.append((l, 1))
        ev.append((r, -1))
    ev.sort()
    active = best = 0
    for _, d in ev:
        active += d
        if active > best:
            best = active
    return best`,
    },
    classicQuestions: [
      { subpattern: 'Merge & Insert', question: 'Merge Overlapping Intervals, Insert Interval, Employee Free Time', idea: 'Sort by start; extend res.back().end = max(end, next.end).' },
      { subpattern: '1D Line Sweep', question: 'Meeting Rooms II, Covered Points Count, Union Length of Segments', idea: 'Split into (L, +1) and (R, -1) events and sweep.' },
      { subpattern: 'Interval Intersection', question: 'Intersection of Two Sorted Interval Lists', idea: 'Two pointers taking [max(l1, l2), min(r1, r2)], advance smaller end.' },
      { subpattern: '2D Sweep Line', question: 'Skyline Problem & Area of Union of Rectangles', idea: 'Sweep x-events while maintaining active heights in a Heap / SegTree.' },
    ],
  },
  'pattern-monotonic-stack-queue': {
    problemTitle: 'Next Greater Element for Every Index in an Array',
    bruteForce: {
      title: 'Brute Force — Scan Rightward from Each Index i',
      explanation:
        'For every index i, scan j = i + 1 .. N - 1 until finding A[j] > A[i]. On a strictly decreasing array [N, N-1, …, 1], this takes N(N-1)/2 = O(N²) -> TLE.',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(1)',
      pseudocode: `ans[0..N-1] = -1
for i = 0 to N - 1:
    for j = i + 1 to N - 1:
        if A[j] > A[i]:
            ans[i] = A[j]; break
return ans`,
      cpp: `vector<int> nextGreaterBrute(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (a[j] > a[i]) { ans[i] = a[j]; break; }
    return ans;
}`,
      python: `def next_greater_brute(a: list[int]) -> list[int]:
    n = len(a)
    ans = [-1] * n
    for i in range(n):
        for j in range(i + 1, n):
            if a[j] > a[i]:
                ans[i] = a[j]
                break
    return ans`,
    },
    improved: {
      title: 'Improved — Monotonic Decreasing Stack',
      explanation:
        'Keep indices waiting for a greater element on a decreasing stack. When A[i] arrives, pop every index `idx` with A[idx] < A[i] — A[i] is immediately their Next Greater Element! Each index is pushed once and popped at most once -> O(N).',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      pseudocode: `ans[0..N-1] = -1; st = []
for i = 0 to N - 1:
    while st not empty and A[st.top()] < A[i]:
        ans[st.pop()] = A[i]
    st.push(i)
return ans`,
      cpp: `vector<int> nextGreaterOptimal(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1), st;
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && a[st.back()] < a[i]) {
            ans[st.back()] = a[i]; st.pop_back();
        }
        st.push_back(i);
    }
    return ans;
}`,
      python: `def next_greater_optimal(a: list[int]) -> list[int]:
    ans = [-1] * len(a)
    st: list[int] = []
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            ans[st.pop()] = x
        st.append(i)
    return ans`,
    },
    classicQuestions: [
      { subpattern: 'Monotonic Stack (NGE/NSE)', question: 'Daily Temperatures, Stock Span, Next Greater Element (Circular)', idea: 'Store unresolved indices on decreasing/increasing stack.' },
      { subpattern: 'Histogram & Matrix', question: 'Largest Rectangle in Histogram & Maximal Rectangle in 0/1 Grid', idea: 'Expand bar h[i] between Prev Smaller L[i] and Next Smaller R[i].' },
      { subpattern: 'Subarray Min/Max Sum', question: 'Sum of Subarray Minimums & Sum of Subarray Ranges (Max - Min)', idea: 'Contribution of A[i] = A[i] * (i - L[i]) * (R[i] - i) with < / <= tie-break.' },
      { subpattern: 'Monotonic Deque', question: 'Sliding Window Maximum & Shortest Subarray with Sum >= K (Negatives)', idea: 'Pop dominated from back, pop expired from front in O(1) amortized.' },
    ],
  },
  'pattern-top-k-two-heaps': {
    problemTitle: 'Find Running Median After Every Insertion in a Stream',
    bruteForce: {
      title: 'Brute Force — Re-Sort Stream on Every Query',
      explanation:
        'Append each arriving integer to a list and sort the entire list whenever median() is queried. Across N insertions/queries, total time is O(N² log N) -> TLE.',
      timeComplexity: 'O(N log N) per query -> O(N² log N) total',
      spaceComplexity: 'O(N)',
      pseudocode: `arr = []
function add(x): arr.append(x)
function median():
    sort(arr)
    m = arr.size
    return arr[m/2] if m is odd else (arr[m/2 - 1] + arr[m/2]) / 2`,
      cpp: `struct MedianBrute {
    vector<long long> a;
    void add(long long x) { a.push_back(x); }
    double median() {
        sort(a.begin(), a.end());
        int n = a.size();
        return (n & 1) ? a[n / 2] : (a[n / 2 - 1] + a[n / 2]) / 2.0;
    }
};`,
      python: `class MedianBrute:
    def __init__(self): self.a = []
    def add(self, x: int): self.a.append(x)
    def median(self) -> float:
        s = sorted(self.a)
        n = len(s)
        return float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2.0`,
    },
    improved: {
      title: 'Improved — Two Balanced Heaps (Max-Heap Left + Min-Heap Right)',
      explanation:
        'Partition the stream into a Max-Heap `lo` (smaller half) and Min-Heap `hi` (larger half) keeping `0 <= lo.size() - hi.size() <= 1`. Each insertion takes 3 O(log N) heap ops and median() is O(1)!',
      timeComplexity: 'O(log N) insert, O(1) median -> O(N log N) total',
      spaceComplexity: 'O(N)',
      pseudocode: `function add(x):
    lo.push(x)
    hi.push(lo.pop())
    if hi.size > lo.size: lo.push(hi.pop())
function median():
    return lo.top() if lo.size > hi.size else (lo.top() + hi.top()) / 2`,
      cpp: `struct MedianOptimal {
    priority_queue<long long> lo;
    priority_queue<long long, vector<long long>, greater<long long>> hi;
    void add(long long x) {
        lo.push(x); hi.push(lo.top()); lo.pop();
        if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
    }
    double median() const {
        return lo.size() > hi.size() ? lo.top() : (lo.top() + hi.top()) / 2.0;
    }
};`,
      python: `import heapq

class MedianOptimal:
    def __init__(self): self.lo, self.hi = [], []
    def add(self, x: int):
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def median(self) -> float:
        return float(-self.lo[0]) if len(self.lo) > len(self.hi) else (-self.lo[0] + self.hi[0]) / 2.0`,
    },
    classicQuestions: [
      { subpattern: 'Top-K Elements', question: 'K-th Largest Element in Stream, Top-K Frequent Elements, K Closest Points', idea: 'Keep a Min-Heap of size K to evict the weakest candidate in O(log K).' },
      { subpattern: 'K-Way Merge', question: 'Merge K Sorted Lists & K-th Smallest Element in Sorted Matrix', idea: 'Min-Heap of size K holds current frontier head of each sorted list.' },
      { subpattern: 'Two Heaps', question: 'Find Median from Data Stream & Sliding Window Median', idea: 'Balance Max-Heap (left half) and Min-Heap (right half) at the median.' },
      { subpattern: 'Dual-Heap Cost', question: 'Minimize sum |x - a_i| Dynamically (AtCoder ABC127 F)', idea: 'Track sum(lo) and sum(hi) alongside Two Heaps for O(1) cost.' },
    ],
  },
  'pattern-tree-dfs-rerooting': {
    problemTitle: 'Sum of Distances from EVERY Vertex u = 1..N to All Other Vertices',
    bruteForce: {
      title: 'Brute Force — Run BFS/DFS Independently from Every Root u',
      explanation:
        'For each vertex u ∈ {1..N}, run an O(N) BFS/DFS to sum distances from u to all other nodes. Total time is O(N²) -> TLE for N = 2 × 10⁵.',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(N)',
      pseudocode: `for root = 1 to N:
    ans[root] = sum of distances from BFS(root)
return ans`,
      cpp: `vector<long long> sumDistBrute(int n, const vector<vector<int>>& adj) {
    vector<long long> ans(n + 1, 0);
    for (int s = 1; s <= n; ++s) {
        vector<int> d(n + 1, -1); queue<int> q;
        d[s] = 0; q.push(s);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            ans[s] += d[u];
            for (int v : adj[u]) if (d[v] == -1) { d[v] = d[u] + 1; q.push(v); }
        }
    }
    return ans;
}`,
      python: `from collections import deque

def sum_dist_brute(n: int, adj: list[list[int]]) -> list[int]:
    ans = [0] * (n + 1)
    for s in range(1, n + 1):
        d = [-1] * (n + 1); d[s] = 0; q = deque([s])
        while q:
            u = q.popleft(); ans[s] += d[u]
            for v in adj[u]:
                if d[v] == -1: d[v] = d[u] + 1; q.append(v)
    return ans`,
    },
    improved: {
      title: 'Improved — Two-Pass Rerooting DP (O(N) Total)',
      explanation:
        'DFS1 roots the tree at 1 and computes subtree sizes sz[u] and ans[1]. DFS2 shifts the root from u to child v in O(1): all sz[v] nodes inside v\'s subtree get 1 closer (-sz[v]), and all (N - sz[v]) nodes outside get 1 farther (+(N - sz[v])) -> ans[v] = ans[u] + N - 2*sz[v]!',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      pseudocode: `dfs1(1, 0)                  // computes sz[u] and ans[1]
function dfs2(u, p):
    for v in adj[u]:
        if v != p:
            ans[v] = ans[u] + (N - 2 * sz[v])
            dfs2(v, u)`,
      cpp: `vector<long long> sumDistOptimal(int n, const vector<vector<int>>& adj) {
    vector<long long> sz(n + 1, 0), ans(n + 1, 0);
    function<void(int,int)> dfs1 = [&](int u, int p) {
        sz[u] = 1;
        for (int v : adj[u]) if (v != p) { dfs1(v, u); sz[u] += sz[v]; ans[u] += ans[v] + sz[v]; }
    };
    function<void(int,int)> dfs2 = [&](int u, int p) {
        for (int v : adj[u]) if (v != p) { ans[v] = ans[u] + n - 2 * sz[v]; dfs2(v, u); }
    };
    dfs1(1, 0); dfs2(1, 0);
    return ans;
}`,
      python: `def sum_dist_optimal(n: int, adj: list[list[int]]) -> list[int]:
    sz, ans = [0] * (n + 1), [0] * (n + 1)
    def dfs1(u: int, p: int):
        sz[u] = 1
        for v in adj[u]:
            if v != p:
                dfs1(v, u); sz[u] += sz[v]; ans[u] += ans[v] + sz[v]
    def dfs2(u: int, p: int):
        for v in adj[u]:
            if v != p:
                ans[v] = ans[u] + n - 2 * sz[v]; dfs2(v, u)
    dfs1(1, 0); dfs2(1, 0)
    return ans`,
    },
    classicQuestions: [
      { subpattern: 'Invertible Rerooting', question: 'Sum of Distances in Tree & Tree Painting (CF 1187E)', idea: 'Shift root u -> v in O(1) using `ans[u] + N - 2 * sz[v]`.' },
      { subpattern: 'Non-Invertible Rerooting', question: 'Max Distance from Every Node (Eccentricity) & AtCoder EDPC V', idea: 'Use Prefix & Suffix aggregates over children list to avoid division.' },
      { subpattern: 'Subtree DP', question: 'House Robber III (Max Independent Set on Tree) & Tree Matching', idea: '`dp[u][0/1]` combining children bottom-up in post-order DFS.' },
      { subpattern: 'Euler Tour + BIT', question: 'Dynamic Subtree Sum Updates & Path Queries', idea: 'Flatten subtree to `[tin[u], tout[u]]` and query with Fenwick/SegTree.' },
    ],
  },
  'pattern-bfs-shortest-state': {
    problemTitle: 'Distance from Every Grid Cell to the Nearest Source (0-1 Matrix)',
    bruteForce: {
      title: 'Brute Force — Run Separate BFS from Every Non-Source Cell',
      explanation:
        'Start a fresh BFS from every cell (r, c) until hitting the first source cell. For an R × C grid, running R·C BFS calls of O(R·C) each costs O((R·C)²) -> TLE at R = C = 500.',
      timeComplexity: 'O((R · C)²)',
      spaceComplexity: 'O(R · C)',
      pseudocode: `for each cell (r, c):
    ans[r][c] = distance from single-source BFS(r, c) to nearest '0'
return ans`,
      cpp: `// O((R*C)^2): run BFS separately for each cell (r, c)
int nearestFromCell(const vector<string>& g, int sr, int sc) {
    int R = g.size(), C = g[0].size();
    vector<vector<int>> d(R, vector<int>(C, -1));
    queue<pair<int,int>> q; d[sr][sc] = 0; q.push({sr, sc});
    const int dr[4]={-1,1,0,0}, dc[4]={0,0,-1,1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        if (g[r][c] == '0') return d[r][c];
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr>=0 && nr<R && nc>=0 && nc<C && d[nr][nc]==-1) { d[nr][nc]=d[r][c]+1; q.push({nr,nc}); }
        }
    }
    return -1;
}`,
      python: `from collections import deque

def nearest_from_cell(g: list[str], sr: int, sc: int) -> int:
    R, C = len(g), len(g[0])
    d = [[-1] * C for _ in range(R)]
    d[sr][sc] = 0; q = deque([(sr, sc)])
    while q:
        r, c = q.popleft()
        if g[r][c] == '0': return d[r][c]
        for nr, nc in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):
            if 0 <= nr < R and 0 <= nc < C and d[nr][nc] == -1:
                d[nr][nc] = d[r][c] + 1; q.append((nr, nc))
    return -1`,
    },
    improved: {
      title: 'Improved — Single Multi-Source BFS (All Sources Enqueued at dist = 0)',
      explanation:
        'Flip perspective! Enqueue ALL source cells simultaneously at distance 0, then run ONE single BFS wavefront. Every cell is visited AT MOST ONCE -> O(R · C)!',
      timeComplexity: 'O(R · C)',
      spaceComplexity: 'O(R · C)',
      pseudocode: `dist[all] = -1; q = []
for every source cell (r, c):
    dist[r][c] = 0; q.push((r, c))
while q not empty:
    (r, c) = q.pop_front()
    for each valid neighbor (nr, nc):
        if dist[nr][nc] == -1:
            dist[nr][nc] = dist[r][c] + 1
            q.push((nr, nc))`,
      cpp: `vector<vector<int>> multiSourceOptimal(const vector<string>& g) {
    int R = g.size(), C = g[0].size();
    vector<vector<int>> d(R, vector<int>(C, -1));
    queue<pair<int,int>> q;
    for (int r = 0; r < R; ++r)
        for (int c = 0; c < C; ++c)
            if (g[r][c] == '0') { d[r][c] = 0; q.push({r, c}); }
    const int dr[4]={-1,1,0,0}, dc[4]={0,0,-1,1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr>=0 && nr<R && nc>=0 && nc<C && d[nr][nc]==-1) { d[nr][nc]=d[r][c]+1; q.push({nr,nc}); }
        }
    }
    return d;
}`,
      python: `from collections import deque

def multi_source_optimal(g: list[str]) -> list[list[int]]:
    R, C = len(g), len(g[0])
    d = [[-1] * C for _ in range(R)]
    q = deque()
    for r in range(R):
        for c in range(C):
            if g[r][c] == '0': d[r][c] = 0; q.append((r, c))
    while q:
        r, c = q.popleft()
        for nr, nc in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):
            if 0 <= nr < R and 0 <= nc < C and d[nr][nc] == -1:
                d[nr][nc] = d[r][c] + 1; q.append((nr, nc))
    return d`,
    },
    classicQuestions: [
      { subpattern: 'Multi-Source BFS', question: 'Rotting Oranges, Walls & Gates, Nearest Opposite Parity (CF 1272E)', idea: 'Push all starting sources at dist=0 simultaneously.' },
      { subpattern: '0-1 BFS (Deque)', question: 'Min Walls to Break to Reach Exit & Wizard in Maze (ABC176 D)', idea: '0-cost moves push_front; 1-cost moves push_back in O(V+E).' },
      { subpattern: 'State-Space BFS', question: 'Shortest Path to Get All Keys & Open the Lock', idea: 'BFS over `(r, c, keyMask)` or puzzle state strings.' },
      { subpattern: 'Bidirectional BFS', question: 'Word Ladder Shortest Transformation', idea: 'Expand from smaller of start/end frontiers until they meet.' },
    ],
  },
};
