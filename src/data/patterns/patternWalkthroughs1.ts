import { PatternWalkthrough } from '../../types/content';

export const patternWalkthroughs1: Record<string, PatternWalkthrough> = {
  'pattern-two-pointers': {
    whatIsPattern: [
      'Two pointers is the pattern of replacing a nested search over pairs with two indices that only move forward (or only toward each other). The array, string, or linked structure must have an order you can trust: it is sorted, it is a sequence you scan once from the left, or each node has exactly one successor. Under that order, looking at a pair tells you that a whole row or column of other pairs is impossible, so you throw those pairs away in constant time instead of testing them.',
      'The name covers four different movements, and mixing them up is the usual bug. Opposite-ends pointers start at the two boundaries of a sorted array and walk inward. Same-direction pointers both walk left to right, one reading and one writing, or one on each of two sorted sequences. Fast and slow pointers walk the same chain at different speeds and are about cycles, not about sums. If you cannot write the sentence "when I move this pointer, every skipped candidate is illegal or worse," you do not have a two-pointer algorithm yet; you have two loops that happen to use the letters l and r.',
      'Complexity comes from the movement rule, not from the problem statement. If each pointer moves at most N times and each step does O(1) work, the scan is O(N) after whatever preprocessing created the order. Sorting is the usual preprocessing and costs O(N log N). The nested brute force is O(N²) because it refuses to discard any pair. Extra memory stays O(1) when the pointers are only integers, and becomes O(N) only if you must keep original indices or build a new array.',
    ],
    subpatterns: [
      {
        title: 'Opposite ends on a sorted array',
        whatItIs: [
          'Place l at the start and r at the end of a non-decreasing array. The pair (A[l], A[r]) is the most extreme pair still under consideration: smallest unused value with largest unused value. Because the array is sorted, every value between them lies between A[l] and A[r]. That single fact lets one comparison delete either every partner of A[l] or every partner of A[r].',
          'Use this when the predicate is monotone in each argument. "Sum ≤ X", "sum ≥ X", "two sum equal to target", and "widest container whose height is the shorter wall" all have that shape. Do not use it on an unsorted array. Sorting is allowed only when the answer does not depend on original positions; if it does, sort pairs of (value, index) and be careful that the two pointers still refer to distinct positions.',
        ],
        bruteForce: {
          title: 'Test every pair with two nested loops',
          explanation: [
            'A pair is any two indices i < j. The definition does not mention order, so the correct first program walks i from 0 to N−1 and j from i+1 to N−1, adds A[i] + A[j], and counts the pair when the sum is at most X. Duplicates, zeros, and negative numbers are all handled, because nothing is assumed about A.',
            'You cannot stop the inner loop early on an unsorted array. A large value at j might be followed by a small value that still fits under X. The algorithm therefore performs exactly N(N−1)/2 additions. At N = 2×10⁵ that is about 2×10¹⁰ operations. A one- or two-second limit is on the order of 10⁸ simple operations, so this is a time-limit failure even though the answer is right.',
            'Extra memory is a handful of integers: the two indices and the counter. That is O(1) auxiliary space on top of the input. The bottleneck is time, not memory.',
          ],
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
    int n = (int)a.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (a[i] + a[j] <= X) ++cnt;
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
          title: 'Sort, then discard a whole row or column per step',
          explanation: [
            'Sorting does not change which values form a pair, only the order in which we look at them. After A is non-decreasing, set l = 0 and r = N−1. If A[l] + A[r] ≤ X, then A[l] + A[k] ≤ X for every k with l < k ≤ r, because those A[k] are at most A[r]. There are exactly r − l such partners. Count them in one addition and advance l. A[l] will never be needed again: every legal partner to its right has been counted, and partners to its left were already counted when those left indices were the left pointer.',
            'If A[l] + A[r] > X, then A[r] is already too large for the smallest remaining partner. Any other remaining partner is at least A[l], so A[r] has no legal partner left. Decrement r. The loop condition is l < r so an element is never paired with itself. Each iteration moves exactly one pointer, and each pointer moves at most N times, so the scan is O(N). With the sort, the whole algorithm is O(N log N) time and O(1) extra memory if you sort in place.',
            'A range L ≤ sum ≤ R is two counts: pairs with sum ≤ R, minus pairs with sum ≤ L−1. Subtraction is safe because every pair counted in the tighter bound is also counted in the looser one. For 3Sum, sort once, fix the outer index i, and run this scan on the suffix i+1 … N−1, skipping equal neighbors after a hit so duplicate triplets are not reported twice. That outer loop makes 3Sum O(N²), which is the standard bound, not a failure of the pointer argument.',
          ],
          timeComplexity: 'O(N log N), or O(N) if A is already sorted',
          spaceComplexity: 'O(1) extra if sorted in place',
          pseudocode: `sort(A)
l = 0, r = N - 1, count = 0
while l < r:
    if A[l] + A[r] <= X:
        count += (r - l)    # A[l] pairs with every index l+1 .. r
        l += 1
    else:
        r -= 1              # A[r] pairs with nobody still in range
return count`,
          cpp: `long long countPairsOptimal(vector<long long> a, long long X) {
    sort(a.begin(), a.end());
    long long cnt = 0;
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        if (a[l] + a[r] <= X) {
            cnt += (r - l);
            ++l;
        } else {
            --r;
        }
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
        questions: [
          {
            question: 'Count pairs whose sum lies in [L, R]',
            idea: 'Sort and evaluate count(sum ≤ R) − count(sum ≤ L−1). Each count is one opposite-ends scan. Watch the off-by-one on L−1 when sums can be negative: the predicate is still monotone after sorting.',
          },
          {
            question: '3Sum and 4Sum, including unique triplets',
            idea: 'Sort, fix the outer indices, and solve a 2Sum on the remaining suffix. After a match, skip equal values on both pointers and on the outer index, or the same triplet is emitted many times.',
          },
          {
            question: 'Container with most water',
            idea: 'Area is min(height[l], height[r]) × (r − l). Moving the taller side cannot raise the min height and only shrinks the width, so only the shorter side is allowed to move. That is the same elimination idea with a different comparison.',
          },
        ],
      },
      {
        title: 'Same-direction scan and merging two sorted sequences',
        whatItIs: [
          'Both pointers move only to the right. In the read/write form, fast inspects every element and slow is the next slot that should keep a kept element. The gap between them is the elements already rejected. In the two-array form, i walks A and j walks B, and you always consume the side that the comparison says is next. Merging two sorted lists is this pattern; so is counting pairs (i, j) with A[i] < B[j] after both arrays are sorted.',
          'The invariant is that everything before slow (or everything already consumed from both arrays) is finished and will never be revisited. That is why the total work is O(N + M) rather than O(NM). If a decision about the current element depends on a future element in a non-monotone way, you cannot commit, and this pattern does not apply.',
        ],
        bruteForce: {
          title: 'Rebuild the array, or compare every element of A with every element of B',
          explanation: [
            'For "remove duplicates from a sorted array in place," the obvious program allocates a new vector, pushes A[i] when it differs from the previous kept value, then copies the vector back. That is correct and O(N) time, but it spends O(N) extra memory. The in-place requirement is exactly what the slow pointer is for. If the statement allows extra memory, the new array is already an acceptable solution and two pointers are only a space improvement.',
            'For "count pairs with A[i] < B[j]," the obvious program is a double loop over the two arrays. It is correct for any input and uses O(1) extra memory, but it is Θ(NM). At N = M = 2×10⁵ that product is 4×10¹⁰ comparisons.',
            'People sometimes try to binary-search each A[i] inside B. That is a real improvement to O(N log M) if B is sorted, and it is the right answer when you only have one array sorted and cannot afford to sort the other. Two pointers win when both sides can be sorted or already are, because a linear merge beats N binary searches.',
          ],
          timeComplexity: 'O(N) time but O(N) extra space for filtering; O(NM) for pair counting',
          spaceComplexity: 'O(N) for the rebuilt array, or O(1) for the double loop',
          pseudocode: `kept = empty list
for x in A:
    if kept is empty or x != kept.back():
        kept.push(x)
copy kept back into A
return kept.size()

# pair count
count = 0
for x in A:
    for y in B:
        if x < y: count += 1`,
          cpp: `int dedupExtra(vector<int> a) {
    vector<int> kept;
    for (int x : a)
        if (kept.empty() || kept.back() != x) kept.push_back(x);
    return (int)kept.size();
}

long long countLessBrute(const vector<int>& a, const vector<int>& b) {
    long long cnt = 0;
    for (int x : a)
        for (int y : b)
            if (x < y) ++cnt;
    return cnt;
}`,
          python: `def dedup_extra(a: list[int]) -> int:
    kept: list[int] = []
    for x in a:
        if not kept or kept[-1] != x:
            kept.append(x)
    return len(kept)

def count_less_brute(a: list[int], b: list[int]) -> int:
    return sum(1 for x in a for y in b if x < y)`,
        },
        improved: {
          title: 'One forward pass that never rewinds',
          explanation: [
            'On a sorted array, duplicates of a value form one contiguous block. Keep a write index w. Scan with r. Whenever A[r] differs from the last written value, write it at w and advance w. Everything before w is the compressed prefix. Each index is read once and written at most once, so this is O(N) time and O(1) extra memory. The same skeleton partitions an array (Dutch national flag uses three pointers: next red slot, next white slot, and the unprocessed scan) as long as each pointer only moves in one direction.',
            'To count pairs with A[i] < B[j], sort both arrays. Walk i through A and keep j as the first index in B that might still be greater than A[i]. When A[i] grows, j only needs to move right, never left, because a later A value is larger and therefore rejects every B value the previous A value already rejected. When j settles, B[j], B[j+1], … are all greater than A[i], so add M − j. Over the whole scan j moves at most M steps, so the cost is O(N log N + M log M) for the sorts plus O(N + M) for the scan.',
            'The bug to avoid is resetting j to 0 for every i. That silently turns the algorithm back into a quadratic loop with a pointer costume. Also decide the tie rule before coding: A[i] < B[j] versus A[i] ≤ B[j] changes whether j stops on equals.',
          ],
          timeComplexity: 'O(N) in place for dedup; O((N + M) log (N + M)) for cross-array pair counts',
          spaceComplexity: 'O(1) extra beyond the sort',
          pseudocode: `w = 0
for r = 0 to N - 1:
    if w == 0 or A[r] != A[w - 1]:
        A[w] = A[r]
        w += 1
return w

sort(A); sort(B)
j = 0, count = 0
for x in A:
    while j < M and B[j] <= x:
        j += 1
    count += (M - j)
return count`,
          cpp: `int dedupInPlace(vector<int>& a) {
    int w = 0;
    for (int x : a) {
        if (w == 0 || a[w - 1] != x) a[w++] = x;
    }
    return w;
}

long long countLess(vector<int> a, vector<int> b) {
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    long long cnt = 0;
    int j = 0, m = (int)b.size();
    for (int x : a) {
        while (j < m && b[j] <= x) ++j;
        cnt += (m - j);
    }
    return cnt;
}`,
          python: `def dedup_in_place(a: list[int]) -> int:
    w = 0
    for x in a:
        if w == 0 or a[w - 1] != x:
            a[w] = x
            w += 1
    return w

def count_less(a: list[int], b: list[int]) -> int:
    a.sort(); b.sort()
    j = cnt = 0
    m = len(b)
    for x in a:
        while j < m and b[j] <= x:
            j += 1
        cnt += m - j
    return cnt`,
        },
        questions: [
          {
            question: 'Remove duplicates from a sorted array, move zeros, partition by a pivot',
            idea: 'The slow index is the boundary of the finished prefix. The fast index is the only one allowed to look at new input. Write the predicate "should this element be kept, and where?" before writing the loop.',
          },
          {
            question: 'Merge two sorted arrays, or count inversions across two sequences',
            idea: 'Always advance the pointer on the side whose current head is the one the comparison selects. If you need the count of crossings rather than the merged sequence, add the number of remaining elements on the other side instead of writing them out.',
          },
          {
            question: 'Shortest unsorted continuous subarray, or two-sum on two sorted arrays that must return indices',
            idea: 'Same-direction still works when each array is sorted and you may move the pointer of the array that is currently too small or too large. Store original indices if the output is positions rather than values.',
          },
        ],
      },
      {
        title: 'Fast and slow pointers (Floyd cycle finding)',
        whatItIs: [
          'On a linked list, or on any function f where every state has exactly one next state, the structure is a chain that may enter a loop. A slow pointer advances one step and a fast pointer advances two. If there is no cycle, fast reaches the end. If there is a cycle of length λ after a tail of length μ, fast gains one step per iteration on slow and they meet inside the cycle.',
          'Meeting is not the answer most problems want. The entry of the cycle is found by a second phase: park one pointer at the start and move both one step at a time. They meet at the first node of the cycle. The proof is the congruence μ ≡ (kλ − μ) (mod λ) after they meet, so walking μ steps from the start and from the meeting point lands on the same node. Memory is two pointers, which is why this replaces a hash set of seen nodes.',
        ],
        bruteForce: {
          title: 'Remember every node you have visited',
          explanation: [
            'Walk from the head. Insert each node pointer (or each state id) into a hash set. If the next node is already in the set, you have entered a cycle, and the repeated node is the entry. If you reach null, there is no cycle. This is easy to prove: the first repeat must be the first node that has two incoming paths, which on a functional graph is the cycle entrance.',
            'Time is O(μ + λ), the same as Floyd, because you visit each node on the tail and cycle a constant number of times. The cost that matters is memory. The set stores every distinct node. On a list of length N that is O(N) extra words. In an interview that asks for O(1) memory, or in a graph whose states do not fit in memory, the set is the brute force even though its time is fine.',
            'A second brute force for the cycle length is to mark the entry and walk until you return. That part is already O(λ). The waste is only the set used to find the entry.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(N) for the set of seen nodes',
          pseudocode: `seen = empty set
node = head
while node is not null:
    if node in seen: return node     # cycle entry
    seen.add(node)
    node = node.next
return null`,
          cpp: `ListNode* cycleEntryBrute(ListNode* head) {
    unordered_set<ListNode*> seen;
    for (auto* node = head; node; node = node->next) {
        if (!seen.insert(node).second) return node;
    }
    return nullptr;
}`,
          python: `def cycle_entry_brute(head):
    seen = set()
    node = head
    while node is not None:
        if id(node) in seen:
            return node
        seen.add(id(node))
        node = node.next
    return None`,
        },
        improved: {
          title: 'Tortoise and hare, then reset one pointer to the start',
          explanation: [
            'Phase one: slow = next(slow), fast = next(next(fast)), until fast falls off the end or slow and fast point at the same node. If fast falls off, there is no cycle. If they meet, a cycle exists. Fast gains one edge per iteration, so once both are in the cycle the meeting happens within λ iterations. Total steps are O(μ + λ).',
            'Phase two: set one pointer back to the head and leave the other at the meeting node. Advance both by one edge. The first node where they meet is the cycle entrance. You do not need the numeric values of μ and λ to find the entrance. If you do need the length, freeze the entrance and walk until you return, counting edges.',
            'On a functional graph given as an array next[x] = f(x), the same code works with indices instead of pointers. To jump K steps for a huge K, find μ and λ, then if K < μ walk K steps, otherwise walk μ + (K − μ) mod λ. That is how "where am I after 10¹⁸ applications of f" becomes O(μ + λ) preprocessing and O(μ + λ) or better with binary lifting. Extra memory is O(1) besides the input array.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow == fast: break
if fast is null or fast.next is null: return null
slow = head
while slow != fast:
    slow = slow.next
    fast = fast.next
return slow`,
          cpp: `ListNode* cycleEntry(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) break;
    }
    if (!fast || !fast->next) return nullptr;
    slow = head;
    while (slow != fast) {
        slow = slow->next;
        fast = fast->next;
    }
    return slow;
}`,
          python: `def cycle_entry(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            break
    else:
        return None
    slow = head
    while slow is not fast:
        slow = slow.next
        fast = fast.next
    return slow`,
        },
        questions: [
          {
            question: 'Detect a cycle, return the entry node, or return the cycle length',
            idea: 'Hashing finds the entry directly but stores every node. Floyd uses two phases and constant memory. Measure length only after you know the entry, by walking one lap.',
          },
          {
            question: 'Happy numbers, and any x → f(x) sequence',
            idea: 'Treat the function as a linked list of states. A repeated state means a cycle. Floyd works even when the state space is too large to store, as long as you can compute f(x) and f(f(x)).',
          },
          {
            question: 'Middle of a linked list, or start of the second half',
            idea: 'This is the same two speeds with a different stop rule: when fast reaches the end, slow is at the middle. There is no cycle to find. Guard the even-length case so you know whether slow should stop on the first or second middle node.',
          },
        ],
      },
    ],
  },

  'pattern-sliding-window': {
    whatIsPattern: [
      'A sliding window is two pointers on a contiguous segment [l, r], plus a small piece of state that describes that segment: a sum, a frequency map, a count of distinct values, a balance of brackets, or the number of zeros. You grow the segment by moving r to the right and, when the segment breaks the rule, shrink it by moving l to the right. Both ends only move forward, so every element enters the state once and leaves once.',
      'The pattern is legal only when the best left endpoint is monotone. Write L*(r) for the leftmost start that makes [L*(r), r] valid. If L*(r+1) is always at least L*(r), then the pointer l never has to move backward, and one pass is enough. "At most K distinct values" has this property. "Sum at most K" has it when every element is non-negative, and loses it as soon as a negative number can repair a sum you already abandoned. When the property fails, the window is the wrong tool; prefix sums, a deque, or a different state are the replacements.',
      'Fixed windows and variable windows are the same state machine with different shrink rules. A fixed window of length K adds A[r] and, once r ≥ K, removes A[r−K]. A variable window removes from the left while the window is illegal (for a longest valid segment) or while it is still legal (for a shortest valid segment). Counting subarrays with an exact count is usually two monotone counts: atMost(K) minus atMost(K−1).',
    ],
    subpatterns: [
      {
        title: 'Fixed-length window',
        whatItIs: [
          'You want an aggregate of every contiguous segment of length exactly K: maximum sum, average, number of distinct values, or whether the segment is an anagram of a pattern. There are N−K+1 such segments. They overlap in K−1 positions, so recomputing each one from scratch repeats almost all of the work.',
          'The window state is updated by one arrival and one departure. If both updates are O(1), or O(log K) with an ordered multiset, the whole scan is linear or N log K. This sub-pattern does not search for the best length. The length is given, and l is always r−K+1.',
        ],
        bruteForce: {
          title: 'Recompute each block of length K from scratch',
          explanation: [
            'For every start i from 0 through N−K, loop j from i to i+K−1 and add A[j] into a fresh sum. Track the maximum sum. The answer is correct because every legal window is examined and windows of any other length are ignored.',
            'Adjacent windows share K−1 elements, but this program does not use that. It performs (N−K+1)·K additions. When K is Θ(N), that is Θ(N²). At N = 2×10⁵ a quadratic pass does not finish. Extra memory is O(1) if the aggregate is a number. If you rebuild a frequency map per window, extra memory is O(K) and the time picks up a log or hash factor on top of the same quadratic shape.',
            'The same critique applies to anagram search. Building a count of the pattern once is fine. Rebuilding the count of every substring of length K from scratch is the brute force, even if each rebuild is careful.',
          ],
          timeComplexity: 'O(NK), which is O(N²) when K grows with N',
          spaceComplexity: 'O(1) for a numeric aggregate, O(K) if each window rebuilds a map',
          pseudocode: `best = -infinity
for i = 0 to N - K:
    sum = 0
    for j = i to i + K - 1:
        sum += A[j]
    best = max(best, sum)
return best`,
          cpp: `long long maxSumKBrute(const vector<int>& a, int k) {
    long long best = LLONG_MIN;
    int n = (int)a.size();
    for (int i = 0; i + k <= n; ++i) {
        long long sum = 0;
        for (int j = i; j < i + k; ++j) sum += a[j];
        best = max(best, sum);
    }
    return best;
}`,
          python: `def max_sum_k_brute(a: list[int], k: int) -> int:
    best = float("-inf")
    n = len(a)
    for i in range(n - k + 1):
        best = max(best, sum(a[i:i + k]))
    return best`,
        },
        improved: {
          title: 'Add the new right end and drop the element that fell out',
          explanation: [
            'Compute the sum of the first window A[0..K−1] directly. That is the only O(K) seed. For r from K to N−1, the next window is the previous sum plus A[r] minus A[r−K]. One addition and one subtraction replace K additions. After N−K such steps the best sum is known. Total time is O(N), extra memory O(1).',
            'The same update works for frequencies. Add one to freq[A[r]]. If r ≥ K, subtract one from freq[A[r−K]]. The number of distinct values changes only when a count goes from 0 to 1 or from 1 to 0. For anagrams, maintain a mismatch counter against the pattern counts: a slot that matched and then breaks increments the counter, and a slot that breaks and then matches decrements it. The window is an anagram exactly when the mismatch counter is zero.',
            'Negative numbers do not break a fixed window. You are not deciding whether to shrink; the length is forced. Negatives only break the variable-window argument for "sum at most K". If the aggregate itself is not invertible in O(1), for example the median, put the window in two heaps or a policy-based tree and pay O(log K) per step.',
          ],
          timeComplexity: 'O(N) for sum, counts, or anagram mismatch; O(N log K) if each update needs an ordered set',
          spaceComplexity: 'O(1), or O(alphabet) / O(K) for the frequency state',
          pseudocode: `if K > N: return "impossible"
sum = A[0] + ... + A[K - 1]
best = sum
for r = K to N - 1:
    sum += A[r]
    sum -= A[r - K]
    best = max(best, sum)
return best`,
          cpp: `long long maxSumK(const vector<int>& a, int k) {
    int n = (int)a.size();
    if (k > n) return LLONG_MIN;
    long long sum = 0;
    for (int i = 0; i < k; ++i) sum += a[i];
    long long best = sum;
    for (int r = k; r < n; ++r) {
        sum += a[r];
        sum -= a[r - k];
        best = max(best, sum);
    }
    return best;
}`,
          python: `def max_sum_k(a: list[int], k: int) -> int:
    if k > len(a):
        raise ValueError("window longer than array")
    window = sum(a[:k])
    best = window
    for r in range(k, len(a)):
        window += a[r] - a[r - k]
        best = max(best, window)
    return best`,
        },
        questions: [
          {
            question: 'Maximum sum or maximum average of a subarray of length K',
            idea: 'Average is the sum divided by K, and K is constant, so maximizing the sum maximizes the average. Seed the first window, then add the incoming element and subtract the outgoing one.',
          },
          {
            question: 'Find all anagrams of a pattern in a string',
            idea: 'The window length is the pattern length. Keep counts for the pattern and a mismatch counter for the window. Record index r−K+1 whenever the mismatch counter hits zero.',
          },
          {
            question: 'Maximum of every window of length K',
            idea: 'A running sum updates in O(1), but a running maximum does not: removing the old maximum forces you to know the next one. That problem is a monotonic deque, not a plain sum window. Do not force the fixed-window sum template onto it.',
          },
        ],
      },
      {
        title: 'Variable window: longest valid and shortest valid',
        whatItIs: [
          'The length is not given. You want the longest subarray that stays inside a rule, or the shortest subarray that achieves a rule. The rule has to be monotone in the window length for a fixed right end: growing the window can only move validity in one direction. "At most K distinct" becomes worse or stays the same as the window grows. "Sum at least S" with non-negative numbers becomes better or stays the same as the window grows.',
          'Those two goals use opposite shrink loops. For the longest window that is still valid, expand r, then while the window is invalid, drop A[l] and advance l, then consider length r−l+1. For the shortest window that is already valid, expand r, then while the window is valid, record the length and shrink l. Shrinking in the second template is how you search for a tighter left edge; you must record the answer before the shrink that breaks validity.',
        ],
        bruteForce: {
          title: 'Try every start and grow the end until the rule breaks',
          explanation: [
            'For the longest subarray with at most K distinct values, try every left index i. From that i, move j to the right and insert A[j] into a fresh set or map. Stop when the set size exceeds K. The best j−i+1 over all i is the answer. This examines every feasible window and stops a row once it becomes illegal, so it is slightly better than checking all O(N²) windows with no early stop, but a single i can still scan Θ(N) elements. Worst-case time remains O(N²) set operations.',
            'The shortest subarray with sum at least S, on non-negative numbers, has the same shape: for each i, grow j until the sum reaches S and then stop, because further growth only makes the segment longer. Again each row can be Θ(N), and rebuilding the sum from i is Θ(N²).',
            'Both programs are useful as oracles. On a random small array they are the specification you test the linear window against. They are not contest solutions at N = 2×10⁵. Extra memory is the map of the current row, O(N) in the worst case.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(N) for the per-row set or the sum',
          pseudocode: `best = 0
for i = 0 to N - 1:
    freq = empty map
    distinct = 0
    for j = i to N - 1:
        if freq[A[j]] == 0: distinct += 1
        freq[A[j]] += 1
        if distinct > K: break
        best = max(best, j - i + 1)
return best`,
          cpp: `int longestAtMostKBrute(const vector<int>& a, int k) {
    int n = (int)a.size(), best = 0;
    for (int i = 0; i < n; ++i) {
        unordered_map<int, int> freq;
        int distinct = 0;
        for (int j = i; j < n; ++j) {
            if (++freq[a[j]] == 1) ++distinct;
            if (distinct > k) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
          python: `def longest_at_most_k_brute(a: list[int], k: int) -> int:
    best = 0
    for i in range(len(a)):
        seen = set()
        for j in range(i, len(a)):
            seen.add(a[j])
            if len(seen) > k:
                break
            best = max(best, j - i + 1)
    return best`,
        },
        improved: {
          title: 'One frequency map, with l moving only to the right',
          explanation: [
            'Keep a single map for the active window [l, r]. When r advances, add A[r]. If its count goes from 0 to 1, the distinct count increases. While distinct exceeds K, remove A[l], and if its count hits 0 the distinct count decreases, then advance l. After the while loop the window is valid again, and r−l+1 is the longest valid window ending at r. The global answer is the maximum of those lengths.',
            'Why l never returns to the left: any window that ended at r and needed to start at l is illegal if you start further left, because the left side only adds more elements. A window ending at r+1 cannot start before that l either, since it contains the already-illegal prefix. So the new L* is at least the old one. Each index is added once and removed at most once. With a hash map the expected time is O(N); the map holds at most K+1 keys, so extra memory is O(K).',
            'For the shortest subarray with sum ≥ S and non-negative elements, flip the while condition. Add A[r] to the sum. While the sum is still at least S, record r−l+1 and then subtract A[l] and advance l. Non-negativity is the hypothesis: a negative element could make a longer window have a smaller sum, so a left edge you abandoned might become correct again. If negatives are allowed, build prefix sums and ask a deque or a range structure for the farthest earlier prefix that keeps the difference large enough.',
          ],
          timeComplexity: 'O(N) expected with a hash map',
          spaceComplexity: 'O(K) for the frequencies inside the window',
          pseudocode: `freq = empty map
l = 0, distinct = 0, best = 0
for r = 0 to N - 1:
    if freq[A[r]] == 0: distinct += 1
    freq[A[r]] += 1
    while distinct > K:
        freq[A[l]] -= 1
        if freq[A[l]] == 0: distinct -= 1
        l += 1
    best = max(best, r - l + 1)
return best`,
          cpp: `int longestAtMostK(const vector<int>& a, int k) {
    unordered_map<int, int> freq;
    int l = 0, distinct = 0, best = 0;
    for (int r = 0; r < (int)a.size(); ++r) {
        if (++freq[a[r]] == 1) ++distinct;
        while (distinct > k) {
            if (--freq[a[l]] == 0) --distinct;
            ++l;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
          python: `from collections import defaultdict

def longest_at_most_k(a: list[int], k: int) -> int:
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
        questions: [
          {
            question: 'Longest substring without repeating characters',
            idea: 'This is at most 1 occurrence of each character, so K is not a separate budget: the window is invalid exactly when the newly added character was already present. Shrink until that character’s count is 1.',
          },
          {
            question: 'Longest subarray after at most K replacements, or at most K zero flips',
            idea: 'Store the count of the thing you are allowed to spend (zeros, or characters that are not the majority in the window). Shrink while the spend exceeds K. For "longest repeating replacement," the spend is window length minus the most frequent character inside it.',
          },
          {
            question: 'Minimum window substring, and minimum length subarray with sum at least S',
            idea: 'Expand until the window covers the need, record the length, then shrink while it still covers the need. Record before you shrink. If the array can contain negatives, sum ≥ S is no longer this template.',
          },
        ],
      },
      {
        title: 'Counting exactly K by subtracting two at-most counts',
        whatItIs: [
          'A window that shrinks until a property becomes exactly K is the wrong shape for counting. Exactness is not monotone: a window can go from K−1 distinct, to K, to K+1, and subarrays that end at the same r but start earlier or later also have their own counts. The clean identity is count(exactly K) = count(at most K) − count(at most K−1). Both "at most" predicates are monotone, so each is one sliding window.',
          'Inside an at-most window that is valid on [l, r], every start t with l ≤ t ≤ r also gives a valid subarray [t, r], because deleting elements from the left cannot increase the number of distinct values. There are r−l+1 such subarrays. Add that number each time r moves. Do not add 1; adding 1 counts only the whole window and drops the nested ones.',
        ],
        bruteForce: {
          title: 'Build every subarray and test its distinct count',
          explanation: [
            'For every pair (i, j), insert A[i..j] into a set and test whether the set size equals K. There are N(N+1)/2 subarrays. Building each set from scratch is even worse, O(N³). Reusing the set as j grows, and restarting it for each i, brings the cost to O(N²) hash operations. The answer is the number of pairs that pass.',
            'This program is the definition of the problem, which makes it the right brute force to test against. It has no hidden invariant. It also has no path to N = 2×10⁵. Extra memory is the set of one row.',
            'A common half-optimization is to keep growing j and, once distinct exceeds K, break. That correctly counts windows with at most K if you add them before the break, but it still starts a new row at every i, so it stays quadratic. The subtraction identity is what removes the extra loop, not an earlier break.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(N)',
          pseudocode: `ans = 0
for i = 0 to N - 1:
    freq = empty map
    distinct = 0
    for j = i to N - 1:
        if freq[A[j]] == 0: distinct += 1
        freq[A[j]] += 1
        if distinct == K: ans += 1
        if distinct > K: break
return ans`,
          cpp: `long long exactlyKBrute(const vector<int>& a, int k) {
    long long ans = 0;
    int n = (int)a.size();
    for (int i = 0; i < n; ++i) {
        unordered_map<int, int> freq;
        int distinct = 0;
        for (int j = i; j < n; ++j) {
            if (++freq[a[j]] == 1) ++distinct;
            if (distinct == k) ++ans;
            if (distinct > k) break;
        }
    }
    return ans;
}`,
          python: `def exactly_k_brute(a: list[int], k: int) -> int:
    ans = 0
    for i in range(len(a)):
        seen = set()
        for j in range(i, len(a)):
            seen.add(a[j])
            if len(seen) == k:
                ans += 1
            elif len(seen) > k:
                break
    return ans`,
        },
        improved: {
          title: 'atMost(K) minus atMost(K−1), adding r−l+1 per right end',
          explanation: [
            'Write one function atMost(k). If k is negative, return 0, so that exactly-0 is well defined when you subtract atMost(−1) is not the call; exactly K calls atMost(K) and atMost(K−1), and atMost(−1) returns 0. Scan r from left to right with the same frequency map as the longest-window algorithm. After shrinking so that distinct ≤ k, add (r−l+1) to the answer, not the length as a maximum. That addition is the number of valid starts for this fixed r.',
            'exactly(K) = atMost(K) − atMost(K−1). Every subarray with at most K−1 distinct values is counted in both terms and cancels. Every subarray with exactly K survives only in the first term. Subarrays with more than K are in neither. The identity is exact, not an approximation.',
            'Each call is O(N) expected time and O(K) memory. Two calls do not change the class. The answer can be as large as N(N+1)/2, so the counter must be 64-bit. The same subtraction works for "exactly K odd numbers" or "exactly K zeros": redefine the thing the window counts, keep the shrink rule monotone, and keep adding r−l+1.',
          ],
          timeComplexity: 'O(N) expected',
          spaceComplexity: 'O(K)',
          pseudocode: `function atMost(k):
    if k < 0: return 0
    freq = empty map
    l = 0, distinct = 0, total = 0
    for r = 0 to N - 1:
        add A[r], update distinct
        while distinct > k:
            remove A[l], update distinct
            l += 1
        total += (r - l + 1)
    return total

return atMost(K) - atMost(K - 1)`,
          cpp: `long long atMostK(const vector<int>& a, int k) {
    if (k < 0) return 0;
    unordered_map<int, int> freq;
    int l = 0, distinct = 0;
    long long total = 0;
    for (int r = 0; r < (int)a.size(); ++r) {
        if (++freq[a[r]] == 1) ++distinct;
        while (distinct > k) {
            if (--freq[a[l]] == 0) --distinct;
            ++l;
        }
        total += (r - l + 1);
    }
    return total;
}

long long exactlyK(const vector<int>& a, int k) {
    return atMostK(a, k) - atMostK(a, k - 1);
}`,
          python: `from collections import defaultdict

def at_most_k(a: list[int], k: int) -> int:
    if k < 0:
        return 0
    freq = defaultdict(int)
    l = distinct = 0
    total = 0
    for r, x in enumerate(a):
        if freq[x] == 0:
            distinct += 1
        freq[x] += 1
        while distinct > k:
            freq[a[l]] -= 1
            if freq[a[l]] == 0:
                distinct -= 1
            l += 1
        total += r - l + 1
    return total

def exactly_k(a: list[int], k: int) -> int:
    return at_most_k(a, k) - at_most_k(a, k - 1)`,
        },
        questions: [
          {
            question: 'Number of subarrays with exactly K distinct integers',
            idea: 'Do not try to freeze the window at exactly K. Compute at most K, compute at most K−1, and subtract. Inside at most K, add r−l+1 so every valid start is counted.',
          },
          {
            question: 'Number of subarrays with exactly K odd numbers, or exactly B odd numbers in a binary view',
            idea: 'Replace the distinct counter with a counter of odds. The shrink rule and the r−l+1 addition stay the same. The subtraction identity does not care what "bad thing" you are counting, only that "at most" is monotone.',
          },
          {
            question: 'Number of subarrays with at most K distinct values',
            idea: 'This is the helper itself, not the subtraction. Adding r−l+1 is still required. Taking only the maximum length answers a different problem.',
          },
        ],
      },
    ],
  },

  'pattern-prefix-diff': {
    whatIsPattern: [
      'A prefix aggregate turns a range question into two point questions. If pref[i] stores the combination of A[1] through A[i] under an associative operation that has inverses, then the combination of A[l..r] is inverse(pref[l−1]) combined with pref[r]. For addition that is pref[r] − pref[l−1]. You pay O(N) once, and every later query is O(1).',
      'A difference array is the inverse transform. Instead of adding v to every index in [L, R], add v at L and subtract v at R+1. Those two writes record the start and the end of the update. One prefix-sum pass at the end replays every update and produces the final array. Q range updates that would have been O(QN) become O(Q + N), but only if you do not need the array in the middle of the update list. The moment a query is interleaved with updates, the offline difference array is no longer enough and you need a Fenwick tree or a segment tree.',
      'The same idea stacks. A 2D prefix answers a rectangle with four corner terms by inclusion-exclusion. A second-order difference array represents a range update that itself is an arithmetic progression, because an arithmetic progression has a constant first difference. Prefix minima, prefix XOR, and "prefix modulo K" are the same pattern with a different combine function. XOR is its own inverse. Minimum has no inverse, so you can build prefix minima, but you cannot recover a subarray minimum from two prefixes; that needs a sparse table or a segment tree.',
    ],
    subpatterns: [
      {
        title: 'One-dimensional prefix sums and difference arrays',
        whatItIs: [
          'Build pref[0] = 0 and pref[i] = pref[i−1] + A[i−1] for i = 1..N, using 64-bit integers whenever the values can sum past 2³¹. The sum from index L to R inclusive, in 0-based indexing, is pref[R+1] − pref[L]. Empty ranges and the left boundary are why the extra zero cell exists; without it every query needs a special case for L = 0.',
          'The difference array D starts as zeros (or as the difference of the original array if you must edit an existing array). Range add v on [L, R] is D[L] += v and, if R+1 is inside the array, D[R+1] −= v. After all updates, the prefix sums of D are the final values. This is offline: the order of updates does not matter because addition commutes, and you cannot answer "what is A[i] right now?" until the prefix pass.',
        ],
        bruteForce: {
          title: 'Loop across every index of every query or update',
          explanation: [
            'A range-sum query that walks i from L to R and adds A[i] is correct for any values, including negatives. Q such queries cost O(QN) additions. With Q and N both 2×10⁵, a query that spans the whole array does 4×10¹⁰ work. Nothing about the math is wrong. The repeated work is adding the same interior elements into many different answers.',
            'A range update that loops i from L to R and adds v has the same product QN. It is the right program when Q is tiny or when you need each version of the array immediately. It is the program that times out when the statement says "apply all updates, then print the array" and the limits are large.',
            'Extra memory is the array itself, O(N). The failure is time. Printing the array after the slow updates does not change the complexity.',
          ],
          timeComplexity: 'O(QN) for Q range queries or Q range updates',
          spaceComplexity: 'O(N)',
          pseudocode: `function rangeSum(L, R):
    s = 0
    for i = L to R:
        s += A[i]
    return s

function rangeAdd(L, R, v):
    for i = L to R:
        A[i] += v`,
          cpp: `long long rangeSumBrute(const vector<long long>& a, int L, int R) {
    long long s = 0;
    for (int i = L; i <= R; ++i) s += a[i];
    return s;
}

void rangeAddBrute(vector<long long>& a, int L, int R, long long v) {
    for (int i = L; i <= R; ++i) a[i] += v;
}`,
          python: `def range_sum_brute(a: list[int], L: int, R: int) -> int:
    return sum(a[L:R + 1])

def range_add_brute(a: list[int], L: int, R: int, v: int) -> None:
    for i in range(L, R + 1):
        a[i] += v`,
        },
        improved: {
          title: 'Two boundary writes, one prefix pass',
          explanation: [
            'For static sums, fill the prefix array in one left-to-right pass. Each cell is one addition, so construction is O(N) and O(N) memory. A query reads two cells. Subtraction is the inverse of addition, which is why this works for sums and XORs and fails for minima: min has no inverse operation that recovers the middle from the two ends.',
            'For offline range adds, allocate D of size N, initially 0. Each update touches at most two indices. After Q updates, let cur = 0 and walk i from 0 to N−1: cur += D[i]; answer[i] = cur. If the array already had values, start from those values by setting D to the first difference of the original array, or add the original A[i] during the final walk. Total time is O(N + Q), extra memory O(N).',
            'A subarray sum divisible by K is the same prefix with a hash map of remainders. sum(L..R) ≡ 0 (mod K) exactly when pref[R+1] and pref[L] leave the same remainder. Count, for each new prefix, how many earlier prefixes share its remainder, and normalize the remainder into 0..K−1 because a negative sum must not produce a negative index. That is O(N) expected time. It is still a prefix pattern; the map is only there because the query is "any subarray," not a caller-supplied [L, R].',
          ],
          timeComplexity: 'O(N + Q) to build and apply; O(1) per static range-sum query',
          spaceComplexity: 'O(N)',
          pseudocode: `pref[0] = 0
for i = 1 to N:
    pref[i] = pref[i - 1] + A[i - 1]
# sum of [L, R] inclusive, 0-based
return pref[R + 1] - pref[L]

D = array of N zeros
for each update (L, R, v):
    D[L] += v
    if R + 1 < N: D[R + 1] -= v
cur = 0
for i = 0 to N - 1:
    cur += D[i]
    A[i] = cur`,
          cpp: `vector<long long> buildPrefix(const vector<long long>& a) {
    vector<long long> pref(a.size() + 1, 0);
    for (int i = 0; i < (int)a.size(); ++i) pref[i + 1] = pref[i] + a[i];
    return pref;
}

long long rangeSum(const vector<long long>& pref, int L, int R) {
    return pref[R + 1] - pref[L];
}

vector<long long> applyRangeAdds(int n, const vector<tuple<int,int,long long>>& updates) {
    vector<long long> d(n, 0);
    for (auto [L, R, v] : updates) {
        d[L] += v;
        if (R + 1 < n) d[R + 1] -= v;
    }
    vector<long long> a(n);
    long long cur = 0;
    for (int i = 0; i < n; ++i) {
        cur += d[i];
        a[i] = cur;
    }
    return a;
}`,
          python: `def build_prefix(a: list[int]) -> list[int]:
    pref = [0]
    for x in a:
        pref.append(pref[-1] + x)
    return pref

def range_sum(pref: list[int], L: int, R: int) -> int:
    return pref[R + 1] - pref[L]

def apply_range_adds(n: int, updates: list[tuple[int, int, int]]) -> list[int]:
    d = [0] * n
    for L, R, v in updates:
        d[L] += v
        if R + 1 < n:
            d[R + 1] -= v
    cur = 0
    out = []
    for delta in d:
        cur += delta
        out.append(cur)
    return out`,
        },
        questions: [
          {
            question: 'Static range sum, range XOR, or "is this range sum divisible by K?"',
            idea: 'Build the prefix of the right operation. Sum and XOR recover a subarray from two prefixes. Divisibility by K is equality of two prefix remainders, counted with a map as you scan.',
          },
          {
            question: 'Add v on many ranges, then print the final array',
            idea: 'Difference array: +v at L, −v at R+1, one prefix pass. This is illegal as soon as a query asks for a value before all updates are known. Switch to a Fenwick tree at that point.',
          },
          {
            question: 'Equal number of 0s and 1s in a subarray, or longest such subarray',
            idea: 'Rewrite 0 as −1. Equal counts become subarray sum 0, which is two equal prefixes. The longest one is the maximum distance between the first and last occurrence of each prefix value.',
          },
        ],
      },
      {
        title: 'Two-dimensional prefix sums and difference arrays',
        whatItIs: [
          'A matrix prefix pref[r][c] stores the sum of the rectangle from the top-left corner through cell (r, c), in 1-based indexing so the borders stay zero. The sum of an arbitrary rectangle with inclusive corners (r1, c1) and (r2, c2) is pref[r2][c2] − pref[r1−1][c2] − pref[r2][c1−1] + pref[r1−1][c1−1]. The added term is the top-left rectangle, which was subtracted twice.',
          'A 2D difference array records a rectangle update with four corners: +v at the top-left, −v just outside the right edge, −v just outside the bottom edge, and +v just outside the opposite corner. Two prefix passes, first across each row and then down each column, or one combined 2D prefix, materialize every cell. Same offline restriction as 1D.',
        ],
        bruteForce: {
          title: 'Walk every cell of every rectangle',
          explanation: [
            'Summing a rectangle by visiting each of its cells is correct and uses O(1) extra memory. A rectangle can hold RC cells. Q of them cost O(QRC). Even a single sum over a 1000×1000 image is a million additions, and repeating it for every possible sub-rectangle is the classic O(R²C²) blow-up.',
            'Painting v onto a sub-rectangle by a double loop has the same cost. Image and grid problems hide this because the constant looks small until the limits say R, C ≤ 10³ and Q ≤ 10⁵.',
            'The brute force is still what you use to verify the four-corner formula on a 3×3 hand example. If the inclusion-exclusion is off by a sign, the slow loop is the specification.',
          ],
          timeComplexity: 'O(Q · R · C) per batch of rectangle queries or paints',
          spaceComplexity: 'O(RC)',
          pseudocode: `function rectSum(r1, c1, r2, c2):
    s = 0
    for r = r1 to r2:
        for c = c1 to c2:
            s += M[r][c]
    return s`,
          cpp: `long long rectSumBrute(const vector<vector<int>>& m, int r1, int c1, int r2, int c2) {
    long long s = 0;
    for (int r = r1; r <= r2; ++r)
        for (int c = c1; c <= c2; ++c)
            s += m[r][c];
    return s;
}`,
          python: `def rect_sum_brute(m: list[list[int]], r1: int, c1: int, r2: int, c2: int) -> int:
    return sum(m[r][c] for r in range(r1, r2 + 1) for c in range(c1, c2 + 1))`,
        },
        improved: {
          title: 'Four-corner inclusion-exclusion',
          explanation: [
            'Fill pref with a border of zeros. For r from 1 to R and c from 1 to C, set pref[r][c] = M[r−1][c−1] + pref[r−1][c] + pref[r][c−1] − pref[r−1][c−1]. The subtraction removes the double-counted top-left. Construction touches each cell once, so it is O(RC) time and O(RC) memory.',
            'A query then reads four already-built cells and combines them with the signs above. That is O(1). The formula is exactly the 1D formula applied to the row prefixes, then to the column of those prefixes. If you forget to add back the corner, every rectangle that is not anchored at the origin is wrong, while the full-matrix sum still looks fine. Test a rectangle that does not touch the border.',
            'For offline rectangle paints, write the four difference corners in O(1) per paint. Then run the same 2D prefix recurrence on the difference grid. Each cell ends up with the sum of every paint that covers it. Time is O(RC + Q). Interleaved point queries still force a 2D Fenwick tree.',
          ],
          timeComplexity: 'O(RC) to build, O(1) per rectangle sum, O(RC + Q) for offline rectangle paints',
          spaceComplexity: 'O(RC)',
          pseudocode: `pref = zeros of shape (R+1) by (C+1)
for r = 1 to R:
    for c = 1 to C:
        pref[r][c] = M[r-1][c-1] + pref[r-1][c] + pref[r][c-1] - pref[r-1][c-1]

function rectSum(r1, c1, r2, c2):   # convert to 1-based if M was 0-based
    return pref[r2][c2] - pref[r1-1][c2] - pref[r2][c1-1] + pref[r1-1][c1-1]`,
          cpp: `vector<vector<long long>> build2D(const vector<vector<int>>& m) {
    int R = (int)m.size(), C = (int)m[0].size();
    vector<vector<long long>> pref(R + 1, vector<long long>(C + 1, 0));
    for (int r = 1; r <= R; ++r)
        for (int c = 1; c <= C; ++c)
            pref[r][c] = m[r - 1][c - 1] + pref[r - 1][c] + pref[r][c - 1] - pref[r - 1][c - 1];
    return pref;
}

long long rectSum(const vector<vector<long long>>& pref, int r1, int c1, int r2, int c2) {
    ++r1; ++c1; ++r2; ++c2; // caller passed 0-based inclusive corners
    return pref[r2][c2] - pref[r1 - 1][c2] - pref[r2][c1 - 1] + pref[r1 - 1][c1 - 1];
}`,
          python: `def build_2d(m: list[list[int]]) -> list[list[int]]:
    R, C = len(m), len(m[0])
    pref = [[0] * (C + 1) for _ in range(R + 1)]
    for r in range(1, R + 1):
        for c in range(1, C + 1):
            pref[r][c] = m[r - 1][c - 1] + pref[r - 1][c] + pref[r][c - 1] - pref[r - 1][c - 1]
    return pref

def rect_sum(pref: list[list[int]], r1: int, c1: int, r2: int, c2: int) -> int:
    r1, c1, r2, c2 = r1 + 1, c1 + 1, r2 + 1, c2 + 1
    return pref[r2][c2] - pref[r1 - 1][c2] - pref[r2][c1 - 1] + pref[r1 - 1][c1 - 1]`,
        },
        questions: [
          {
            question: 'Sum of any sub-rectangle, or count of ones in a sub-rectangle of a binary image',
            idea: 'Build the 2D prefix once. Four lookups answer the rectangle. A count of ones is the sum of a 0/1 matrix, so it is the same code.',
          },
          {
            question: 'Paint many sub-rectangles, then read the final grid',
            idea: 'Four corner updates per paint on a difference grid, then one 2D prefix. Do this only when no query happens between paints.',
          },
          {
            question: 'Number of all-ones squares, or "maximum side of a square of ones" is a different DP',
            idea: 'The prefix answers "how many ones are in this square?" in O(1), so you can binary search the side or scan candidate squares. The classic maximal-square DP is shorter when you only need the largest side. Use the prefix when the question really is a sum.',
          },
        ],
      },
      {
        title: 'Prefix and suffix splits',
        whatItIs: [
          'Some answers are a cut. You choose an index and combine something computed entirely on the left with something computed entirely on the right: maximum of prefix-sum[i] + suffix-sum[i+1], a left maximum minus a right minimum, the best place to split an array into two non-empty parts, or a prefix XOR paired with a suffix XOR.',
          'Precompute the left aggregate for every cut in one pass and the right aggregate in a second pass from the end. The answer is the best cut, found in a third O(N) loop, or fused into the second pass if the left side is already known. This is still a prefix pattern. It is not a range query from a stranger; the "ranges" are the two sides of a cut you choose.',
        ],
        bruteForce: {
          title: 'Recompute both sides at every cut',
          explanation: [
            'Try every split index i. Sum the left part from scratch and the right part from scratch, then keep the split with the best score. There are O(N) cuts and each sum is O(N), so the total is O(N²). The answer is correct because every cut is scored exactly.',
            'This shows up disguised as "for each index, find the nearest smaller on the left by scanning backward." That scan is the brute force for a previous-smaller query. Prefix structures and monotonic stacks exist because those backward scans overlap.',
            'Extra memory can be O(1) if you only keep the best score. Time is the problem.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(1) extra if only the best cut is stored',
          pseudocode: `best = -infinity
for cut = 1 to N - 1:
    left = sum of A[0 .. cut-1]
    right = sum of A[cut .. N-1]
    best = max(best, score(left, right))
return best`,
          cpp: `long long bestSplitBrute(const vector<long long>& a) {
    int n = (int)a.size();
    long long best = LLONG_MIN;
    for (int cut = 1; cut < n; ++cut) {
        long long left = 0, right = 0;
        for (int i = 0; i < cut; ++i) left += a[i];
        for (int i = cut; i < n; ++i) right += a[i];
        best = max(best, left + right); // replace with the real score
    }
    return best;
}`,
          python: `def best_split_brute(a: list[int]) -> int:
    best = float("-inf")
    for cut in range(1, len(a)):
        left = sum(a[:cut])
        right = sum(a[cut:])
        best = max(best, left + right)
    return best`,
        },
        improved: {
          title: 'One left-to-right pass and one right-to-left pass',
          explanation: [
            'Let total be the sum of the whole array, built in O(N). As you scan the cut, maintain left as the sum of the prefix you have finished. The right sum is total − left. You no longer touch the right cells. Every cut is scored in O(1), so all cuts are O(N) after the O(N) total. Memory is a few integers.',
            'When the two sides are not complements of one sum, store arrays. prefixMax[i] is the best score of a prefix ending at i. suffixMax[i] is the best score of a suffix starting at i. Fill prefixMax left to right and suffixMax right to left. A cut after i scores prefixMax[i] combined with suffixMax[i+1]. Kadane on each side, the best non-empty prefix sum, and the best suffix sum are all this shape.',
            'Do not use a prefix minimum to answer a range minimum in the middle. prefixMin[r] − something is not the min of [l, r], because minimum throws information away. Range minimum is a sparse table. The split pattern is specifically for pieces that touch an end of the array, or for values that really are complements (sum, XOR).',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1) when one side is total minus the other; O(N) when both sides need their own table',
          pseudocode: `total = sum(A)
left = 0
best = -infinity
for cut = 0 to N - 2:
    left += A[cut]
    right = total - left
    best = max(best, score(left, right))
return best`,
          cpp: `long long bestComplementSplit(const vector<long long>& a) {
    long long total = 0;
    for (long long x : a) total += x;
    long long left = 0, best = LLONG_MIN;
    for (int i = 0; i + 1 < (int)a.size(); ++i) {
        left += a[i];
        long long right = total - left;
        best = max(best, llabs(left - right));
    }
    return best;
}`,
          python: `def best_complement_split(a: list[int]) -> int:
    total = sum(a)
    left = 0
    best = 10**30
    for i in range(len(a) - 1):
        left += a[i]
        right = total - left
        best = min(best, abs(left - right))
    return best`,
        },
        questions: [
          {
            question: 'Split the array into two non-empty parts with minimum absolute difference of sums',
            idea: 'The right sum is the total minus the left sum. Scan the cut once. Both parts must be non-empty, so the cut cannot sit at either end.',
          },
          {
            question: 'Maximum sum of two non-overlapping subarrays',
            idea: 'Run Kadane-style best subarray sums as a prefix table and as a suffix table. A cut between them combines a best left piece with a best right piece. The non-overlapping constraint is the cut; you do not search pairs of intervals.',
          },
          {
            question: 'For each index, the product of the prefix before it and the suffix after it',
            idea: 'Two passes, one excluding the current cell on the left and one on the right. This is the standard product-except-self construction and it stays O(N) even when a division-by-zero rule forbids dividing by A[i].',
          },
        ],
      },
    ],
  },

  'pattern-cyclic-sort-inplace': {
    whatIsPattern: [
      'Several array problems look like sorting or searching, but the values are a permutation of 1..N, or the decision for each cell depends only on a constant amount of neighboring state. Cyclic sort uses the permutation fact: value x belongs at index x (or x−1 if the values are 1-based). Following "place A[i] where it belongs, and pull the displaced value into the hole" traces cycles and finishes in linear time because every swap puts at least one element on its home index.',
      'Kadane and Boyer–Moore are the other half of this topic. They are not sorting. They are one-pass recurrences that throw away a prefix once you can prove it cannot be part of the optimal answer. Kadane throws away a prefix whose sum became negative. Boyer–Moore throws away a candidate majority once a counter of equal votes hits zero. Both are O(N) time and O(1) extra memory, and both are wrong if you apply them outside the proof. Kadane on a circular array needs two passes or a prefix-suffix trick. Boyer–Moore always needs a second pass to verify the candidate, because a majority is not guaranteed to exist.',
      'The shared interview signal is "the input is almost a permutation, or you may only use constant extra memory, or both." If you need the original order of arbitrary values, cyclic sort is the wrong tool and you should sort pairs of (value, index) instead.',
    ],
    subpatterns: [
      {
        title: 'Cyclic sort and permutation cycles',
        whatItIs: [
          'If the array is a permutation of 0..N−1, index i should hold i. While A[i] is not i, swap A[i] with A[A[i]]. Each swap places one value on its home index and that value never moves again. A cycle of length L is resolved in L swaps. Across the whole permutation the number of swaps is at most N, so the sort is O(N) rather than O(N log N).',
          'The same walk counts the cycles, finds the duplicate (the value that is already home when you try to place another copy), and finds the missing number (the index that never received its value). The duplicate/missing variant needs a careful swap condition: swap while the destination is not already equal to the value, otherwise you loop forever on the duplicate.',
        ],
        bruteForce: {
          title: 'Comparison sort, or a boolean array of seen values',
          explanation: [
            'Sorting the permutation with a comparison sort is correct and identifies duplicates and missing numbers after the sort by a linear scan. It costs O(N log N) time. That is acceptable at N = 10⁵ if the rest of the problem is heavy, and it is the brute force when a linear solution is expected or when extra logarithmic factors from many test cases overflow.',
            'A boolean array seen[x] = true as you scan, then a second scan for the missing mark, is O(N) time but O(N) extra memory. The problem statement that says "constant extra memory" or "do it in the array itself" is exactly a ban on this array. The boolean array is still the right first solution in an interview if the constraint was not stated, because it is harder to get wrong.',
            'Following cycles with a visited array is also O(N) time and O(N) memory. Floyd or the in-place swap removes that array. Use the visited array when the "array" is an arbitrary functional graph you are not allowed to mutate.',
          ],
          timeComplexity: 'O(N log N) for comparison sort, or O(N) time with O(N) extra memory',
          spaceComplexity: 'O(N) for the seen array; O(1) extra for the sort if it is in place, but the time is no longer linear',
          pseudocode: `seen = array of N false
for x in A:
    seen[x] = true
for v = 0 to N - 1:
    if not seen[v]: missing = v`,
          cpp: `int missingBySeen(const vector<int>& a) {
    int n = (int)a.size();
    vector<char> seen(n, 0);
    for (int x : a) seen[x] = 1;
    for (int v = 0; v < n; ++v) if (!seen[v]) return v;
    return -1;
}`,
          python: `def missing_by_seen(a: list[int]) -> int:
    seen = [False] * len(a)
    for x in a:
        seen[x] = True
    for v, flag in enumerate(seen):
        if not flag:
            return v
    return -1`,
        },
        improved: {
          title: 'Swap each value onto its home index',
          explanation: [
            'For a permutation of 0..N−1, walk i from 0 to N−1. While A[i] != i, swap A[i] with A[A[i]]. The while condition is safe because the swapped-in value is a different outsider, and the value placed at A[i] is now home. An element is swapped at most once onto its home, so the inner while across all i runs O(N) times in total, not O(N) per i.',
            'To count minimum swaps to sort the permutation, the same process counts how many swaps you perform, or equivalently N minus the number of cycles (including fixed points). A cycle of length L needs L−1 swaps. Summing that over cycles is N minus the number of cycles.',
            'For duplicate detection when the values lie in 1..N and one value is repeated, the home of value x is index x−1. Swap while A[i] != i+1 and the home does not already contain x. If the home already contains x and A[i] is also x, you have found the duplicate. Missing number is the index whose value never arrived. Guard the self-swap: swapping an index with itself is an infinite loop if the condition is written as a bare swap.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `for i = 0 to N - 1:
    while A[i] != i:
        swap(A[i], A[A[i]])
# A is now the identity permutation

swaps = 0
for i = 0 to N - 1:
    while A[i] != i:
        swap(A[i], A[A[i]])
        swaps += 1
return swaps`,
          cpp: `void cyclicSort(vector<int>& a) {
    int n = (int)a.size();
    for (int i = 0; i < n; ++i)
        while (a[i] != i) swap(a[i], a[a[i]]);
}

int minSwapsToSort(vector<int> a) {
    int n = (int)a.size(), swaps = 0;
    for (int i = 0; i < n; ++i) {
        while (a[i] != i) {
            swap(a[i], a[a[i]]);
            ++swaps;
        }
    }
    return swaps;
}`,
          python: `def cyclic_sort(a: list[int]) -> None:
    i, n = 0, len(a)
    while i < n:
        dest = a[i]
        if dest != i:
            a[i], a[dest] = a[dest], a[i]
        else:
            i += 1

def min_swaps_to_sort(a: list[int]) -> int:
    swaps = i = 0
    while i < len(a):
        dest = a[i]
        if dest != i:
            a[i], a[dest] = a[dest], a[i]
            swaps += 1
        else:
            i += 1
    return swaps`,
        },
        questions: [
          {
            question: 'Missing number and duplicate in an array of N values from 1..N',
            idea: 'Place each value at index value−1 by swaps. The index that does not hold index+1 is the missing number; the value you refused to swap because the home was occupied is the duplicate.',
          },
          {
            question: 'Minimum swaps to sort a permutation, or the length of the cycle you land in',
            idea: 'Each cycle of length L costs L−1 swaps. Following next[i] is the same graph. Do not revisit a cycle; mark it by the swaps themselves or by a sign bit if mutation is allowed.',
          },
          {
            question: 'First missing positive',
            idea: 'Ignore values outside 1..N. Cyclic-place the values that do belong. The first index i with A[i] != i+1 is the answer. This keeps the O(1) extra memory the problem is famous for.',
          },
        ],
      },
      {
        title: "Kadane's maximum subarray",
        whatItIs: [
          'The maximum subarray sum ending at index i either extends the best subarray ending at i−1, or starts fresh at i. Extending is worth it only when the best ending at i−1 is positive. If that best sum is negative, it can only hurt A[i], so you drop it. That recurrence is bestEnding[i] = A[i] + max(0, bestEnding[i−1]), and the answer is the maximum bestEnding over i.',
          'The recurrence assumes the subarray must be contiguous and non-empty. An empty subarray, whose sum is 0, is a different problem: if every element is negative and empty is allowed, the answer is 0 rather than the largest negative element. A circular array is also a different problem, because the optimal piece can wrap around the end.',
        ],
        bruteForce: {
          title: 'Sum every subarray [i, j]',
          explanation: [
            'For every left index i and every right index j ≥ i, add A[i] + … + A[j] and keep the maximum. Doing the addition from scratch is O(N³). Reusing the sum as j grows, sum = sum + A[j], brings it to O(N²) and is the brute force you should actually write. It handles negatives, and it is the specification of "contiguous subarray."',
            'At N = 10⁴, O(N²) may pass. At N = 10⁵ it does not. Extra memory is O(1).',
            'The quadratic program also makes the circular case obvious and slow: either the best subarray does not wrap, which this program finds, or it wraps, which means a prefix plus a suffix, which this program does not see as one [i, j]. You have to add that case by hand.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(1)',
          pseudocode: `best = -infinity
for i = 0 to N - 1:
    sum = 0
    for j = i to N - 1:
        sum += A[j]
        best = max(best, sum)
return best`,
          cpp: `long long maxSubBrute(const vector<long long>& a) {
    long long best = LLONG_MIN;
    int n = (int)a.size();
    for (int i = 0; i < n; ++i) {
        long long sum = 0;
        for (int j = i; j < n; ++j) {
            sum += a[j];
            best = max(best, sum);
        }
    }
    return best;
}`,
          python: `def max_sub_brute(a: list[int]) -> int:
    best = float("-inf")
    for i in range(len(a)):
        s = 0
        for j in range(i, len(a)):
            s += a[j]
            best = max(best, s)
    return best`,
        },
        improved: {
          title: 'Keep only the best sum that ends at the current index',
          explanation: [
            'Walk once. Let cur be the best sum of a subarray that ends at the previous index. Set cur = A[i] + max(cur, 0), then answer = max(answer, cur). Initializing answer to the first element, and cur to 0 before the loop if you instead write cur = max(A[i], cur + A[i]), both work. The second form makes the "start over" choice obvious. If the array can be all negative, do not initialize answer to 0.',
            'Time is O(N), extra memory O(1). The proof that you may drop a negative cur: any future extension that included that prefix could drop the prefix and become larger, because the prefix contributes a negative number and the middle elements would still be available. Contiguity is preserved because you only extend the previous ending, you never jump.',
            'Circular maximum: the non-wrapping answer is ordinary Kadane. The wrapping answer is (total sum) − (minimum non-wrapping subarray sum), because the piece you exclude is a contiguous middle. Compute both in one pass and take the max. If the minimum subarray is the entire array, every element is negative or the exclusion would be empty; in that case the wrapping candidate is illegal and you keep the ordinary Kadane result, which is the largest element.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1)',
          pseudocode: `best = -infinity
cur = 0
for x in A:
    cur = max(x, cur + x)
    best = max(best, cur)
return best`,
          cpp: `long long kadane(const vector<long long>& a) {
    long long best = LLONG_MIN, cur = 0;
    for (long long x : a) {
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    return best;
}

long long kadaneCircular(const vector<long long>& a) {
    long long best = LLONG_MIN, cur = 0, worst = LLONG_MAX, curMin = 0, total = 0;
    for (long long x : a) {
        total += x;
        cur = max(x, cur + x);
        best = max(best, cur);
        curMin = min(x, curMin + x);
        worst = min(worst, curMin);
    }
    if (best < 0) return best;          // all negative: cannot wrap by deleting everything
    return max(best, total - worst);
}`,
          python: `def kadane(a: list[int]) -> int:
    best = cur = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

def kadane_circular(a: list[int]) -> int:
    best = worst = cur = cur_min = a[0]
    total = a[0]
    for x in a[1:]:
        total += x
        cur = max(x, cur + x)
        best = max(best, cur)
        cur_min = min(x, cur_min + x)
        worst = min(worst, cur_min)
    if best < 0:
        return best
    return max(best, total - worst)`,
        },
        questions: [
          {
            question: 'Maximum sum of a non-empty contiguous subarray',
            idea: 'Kadane as written. Initialize from the first element so an all-negative array returns the largest element rather than 0.',
          },
          {
            question: 'Maximum circular subarray sum',
            idea: 'Max of ordinary Kadane and total minus the minimum subarray. If the minimum subarray is the whole array, reject the wrap.',
          },
          {
            question: 'Maximum subarray sum with length at least K, or the best subarray ending at each position',
            idea: 'The ending-at-i values are exactly the cur sequence. A length constraint means you cannot drop the prefix for free; combine Kadane with a deque on prefix sums so the window you subtract respects the length.',
          },
        ],
      },
      {
        title: 'Boyer–Moore majority vote',
        whatItIs: [
          'If a value occupies more than N/2 positions, it survives the following tournament. Hold a candidate and a counter. When the counter is zero, take the current value as the candidate and set the counter to 1. Otherwise increment the counter on a match and decrement it on a mismatch. Each decrement throws away one copy of the candidate and one copy of something else. A true majority cannot be completely cancelled by the non-majority elements.',
          'The algorithm returns a candidate even when no majority exists. A second linear pass that counts the candidate is mandatory unless the problem promises a majority. The same idea with two candidates and two counters finds a value that appears more than N/3 times, and you still verify both candidates.',
        ],
        bruteForce: {
          title: 'Count every value with a map, or sort and scan runs',
          explanation: [
            'A hash map from value to count, filled in one pass, then a scan of the map for a count greater than N/2, is correct and expected O(N) time. It uses O(N) extra memory in the worst case, when every value is unique and the answer is "no majority." Sorting a copy and checking the element at position N/2, or measuring the longest run, is O(N log N) time and O(N) memory if you must not destroy the input.',
            'Either program is the one you want when memory is free. Boyer–Moore is the improvement under an O(1) memory constraint, not a faster algorithm in the hash-map case.',
            'Comparing A[i] with every other cell to count it is the real quadratic brute force. It is correct and uses O(1) extra memory, and it is what Boyer–Moore replaces when you want both linear time and constant memory.',
          ],
          timeComplexity: 'O(N²) for pairwise counts; O(N) expected with a map; O(N log N) if you sort',
          spaceComplexity: 'O(1) for pairwise counts, O(N) for the map or the sorted copy',
          pseudocode: `for i = 0 to N - 1:
    count = 0
    for j = 0 to N - 1:
        if A[j] == A[i]: count += 1
    if count > N / 2: return A[i]
return "none"`,
          cpp: `int majorityBrute(const vector<int>& a) {
    int n = (int)a.size();
    for (int i = 0; i < n; ++i) {
        int cnt = 0;
        for (int x : a) if (x == a[i]) ++cnt;
        if (cnt > n / 2) return a[i];
    }
    return INT_MIN;
}`,
          python: `def majority_brute(a: list[int]):
    n = len(a)
    for x in a:
        if sum(1 for y in a if y == x) > n // 2:
            return x
    return None`,
        },
        improved: {
          title: 'One candidate counter, then a verification pass',
          explanation: [
            'The first pass maintains the invariant that the discarded prefix contains an equal number of candidate occurrences and non-candidate occurrences, paired off against each other. Whatever remains in the suffix, if a majority of the whole array exists, it is still a majority of what has not been paired off, so it is the surviving candidate. This argument does not say the survivor is a majority. It says a majority, if one exists, must be the survivor.',
            'The second pass counts the candidate. If the count is at most N/2, return "none." Time is two linear passes, O(N). Memory is the candidate and two integers, O(1).',
            'For more than N/3, keep two candidates. On a third distinct value, decrement both counters, which throws away one of each of three values. Verify both survivors. Do not skip verification because both counters look large; the pairing can leave a frequent-but-not-enough value in the seat.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1)',
          pseudocode: `cand = none, cnt = 0
for x in A:
    if cnt == 0: cand = x
    if x == cand: cnt += 1
    else: cnt -= 1
if count of cand in A is > N / 2: return cand
return "none"`,
          cpp: `int majority(const vector<int>& a) {
    int cand = 0, cnt = 0;
    for (int x : a) {
        if (cnt == 0) cand = x;
        cnt += (x == cand ? 1 : -1);
    }
    int occ = 0;
    for (int x : a) if (x == cand) ++occ;
    return (occ > (int)a.size() / 2) ? cand : INT_MIN;
}`,
          python: `def majority(a: list[int]):
    cand, cnt = None, 0
    for x in a:
        if cnt == 0:
            cand = x
        cnt += 1 if x == cand else -1
    return cand if a.count(cand) > len(a) // 2 else None`,
        },
        questions: [
          {
            question: 'Majority element promised to exist, and majority element that might not exist',
            idea: 'The first pass is identical. The promise only lets you skip the counting pass. If the promise is absent, the second pass is part of the algorithm, not a nicety.',
          },
          {
            question: 'Elements that appear more than N/3 times',
            idea: 'Two candidates. A value above N/3 cannot be fully cancelled by the pairing of triples. Verify both, and remember there are at most two such values.',
          },
          {
            question: 'Check whether a given value is a majority without a full extra structure',
            idea: 'If the value is given, just count it. Boyer–Moore is for the unknown value. Do not run the tournament when a direct count is O(N) and simpler.',
          },
        ],
      },
    ],
  },

  'pattern-binary-search-answer': {
    whatIsPattern: [
      'Binary search on the answer is what you do when you cannot binary-search the input, but you can binary-search the output. You are looking for the smallest value X such that a predicate can(X) is true, or the largest X such that can(X) is true. The predicate must be monotone: once it becomes true, every larger candidate stays true (for a minimize-the-threshold search), or once it becomes false, every larger candidate stays false.',
      'The search itself is the easy half. The work is writing can(X) so that it returns a boolean and does not try to optimize. "Can I split this array into at most K subarrays whose sums are all ≤ X?" is a greedy left-to-right pack, not another search. "Can I place M cows into stalls so that consecutive cows are at least X apart?" is a greedy left-to-right placement. If can(X) is O(N) and the answer lies in a range of size A, the complexity is O(N log A).',
      'Integer searches and real searches differ in the stop rule. On integers, low and high are inclusive bounds and you move to mid−1 or mid+1 after testing mid, until low and high meet. On reals, you iterate a fixed number of times, about 60 to 100, because there is no adjacent pair of doubles you can trust. Never compare floating mid values for equality.',
    ],
    subpatterns: [
      {
        title: 'Minimize the maximum: the smallest threshold that is feasible',
        whatItIs: [
          'The answer is a maximum you are allowed to push down: the smallest possible largest subarray sum, the smallest possible capacity, the smallest possible day-budget. Define can(X) as "there exists a plan whose every piece is ≤ X" or "a plan that finishes within X." If can(X) is true, every Y > X is also true, because a looser budget still accepts the same plan. The search wants the leftmost true.',
          'The lower bound is the maximum single element, or 0, whatever the tightest obvious limit is. The upper bound is the sum of everything, or another safe feasible value. If the lower bound is not feasible and the upper bound is not feasible, the search is not the bug; the bounds are.',
        ],
        bruteForce: {
          title: 'Try every candidate threshold from small to large',
          explanation: [
            'Let the answer lie between lo and hi. For X from lo upward, run the feasibility check. Return the first X that succeeds. Monotonicity says you will not miss an earlier answer, and correctness of can(X) says you will not accept an impossible budget.',
            'The number of candidates can be 10¹⁸. Even when it is only the sum of the array, 10¹⁴ times an O(N) check is impossible. This loop is how you debug can(X) on a toy bound. It is not the algorithm you submit.',
            'Extra memory is whatever can(X) allocates. A careful check uses O(1) or O(N) scratch and should not allocate inside the binary search more than once if you can reuse buffers.',
          ],
          timeComplexity: 'O((hi − lo) · T), where T is the cost of can(X)',
          spaceComplexity: 'Same as one call of can(X)',
          pseudocode: `for X = lo to hi:
    if can(X): return X
return "impossible"`,
          cpp: `long long firstTrueLinear(long long lo, long long hi, const function<bool(long long)>& can) {
    for (long long x = lo; x <= hi; ++x)
        if (can(x)) return x;
    return -1;
}`,
          python: `def first_true_linear(lo: int, hi: int, can) -> int:
    x = lo
    while x <= hi:
        if can(x):
            return x
        x += 1
    return -1`,
        },
        improved: {
          title: 'Binary search the threshold, greedy-check the middle',
          explanation: [
            'Keep an inclusive range [lo, hi] where the answer is known to lie, lo might be infeasible, and hi is feasible. Set mid = lo + (hi − lo) / 2, using this form so the sum cannot overflow. If can(mid), a smaller threshold may still work, so pull hi down to mid. If can(mid) is false, every smaller threshold is also false, so push lo up to mid+1. When lo == hi, that value is the leftmost true. This visits O(log (hi−lo)) candidates.',
            'For "split array into K subarrays minimizing the largest sum," can(X) walks the array and starts a new piece whenever adding the next element would exceed X. If an element itself exceeds X, return false immediately. If the number of pieces is ≤ K, return true. The walk is O(N), the search is O(log sum), total O(N log sum).',
            'Off-by-one lives in the update, not in the midpoint. If you set hi = mid − 1 when can(mid) is true, you can throw away the only feasible answer. If you set lo = mid when can(mid) is false, lo never moves when lo+1 == hi and the loop never ends. Write the predicate on paper for a two-element range before coding.',
          ],
          timeComplexity: 'O(N log A), A = search range, for a linear feasibility check',
          spaceComplexity: 'O(1) extra for the split-array check',
          pseudocode: `function canSplit(X):
    pieces = 1
    cur = 0
    for v in A:
        if v > X: return false
        if cur + v > X:
            pieces += 1
            cur = 0
        cur += v
    return pieces <= K

lo = max(A), hi = sum(A)
while lo < hi:
    mid = lo + (hi - lo) / 2
    if canSplit(mid): hi = mid
    else: lo = mid + 1
return lo`,
          cpp: `bool canSplit(const vector<int>& a, int k, long long X) {
    int pieces = 1;
    long long cur = 0;
    for (int v : a) {
        if (v > X) return false;
        if (cur + v > X) { ++pieces; cur = 0; }
        cur += v;
    }
    return pieces <= k;
}

long long minLargestSum(const vector<int>& a, int k) {
    long long lo = 0, hi = 0;
    for (int v : a) { lo = max(lo, (long long)v); hi += v; }
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canSplit(a, k, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
          python: `def can_split(a: list[int], k: int, X: int) -> bool:
    pieces, cur = 1, 0
    for v in a:
        if v > X:
            return False
        if cur + v > X:
            pieces += 1
            cur = 0
        cur += v
    return pieces <= k

def min_largest_sum(a: list[int], k: int) -> int:
    lo, hi = max(a), sum(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_split(a, k, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
        },
        questions: [
          {
            question: 'Split array largest sum, capacity to ship packages in D days, koko eating bananas',
            idea: 'All three are "smallest X such that a greedy pack into the budget finishes in time." Write can(X) as a single left-to-right scan. Binary search X.',
          },
          {
            question: 'Minimum maximum pages allocated to a student, or minimum time to process jobs with K workers',
            idea: 'Same predicate family. The greedy scan is correct only when the pieces must be contiguous. If pieces may be any subset, this is partition / bin packing and binary search plus a linear scan is not enough.',
          },
          {
            question: 'Smallest speed, smallest radius, or smallest integer day that completes a task',
            idea: 'Monotone feasibility, integer answer. Compute lo and hi from the statement instead of using 0 and 10¹⁸ blindly: a wrong hi that is still infeasible makes the search return hi as if it were confirmed.',
          },
        ],
      },
      {
        title: 'Maximize the minimum: the largest separation that is still feasible',
        whatItIs: [
          'Aggressive cows, magnetic balls, and "place K routers so the minimum gap is as large as possible" flip the direction. can(X) means "I can place the required number of objects so that every consecutive pair is at least X apart." If a separation of X is possible, every smaller separation is possible. The search wants the rightmost true.',
          'The check sorts the positions if they are not sorted, then places the first object at the first position and the next object at the first later position that is at least X away. That greedy placement is optimal for a minimum-gap constraint on a line: delaying a placement cannot help the later gaps.',
        ],
        bruteForce: {
          title: 'Try every separation from large down to small',
          explanation: [
            'Sort the stalls. For X from the maximum possible gap downward, run the greedy placement and return the first X that fits K objects. The maximum possible gap is position[N−1] − position[0]. Trying each integer gap is O(gap · N) after the sort, and the gap can be 10⁹.',
            'The placement itself is the right can(X). Only the enumeration of X is wasteful. This split is useful: if a binary search fails, test can(X) on this linear version for a small gap before you touch the binary bounds.',
            'Extra memory is O(1) after sorting.',
          ],
          timeComplexity: 'O(N log N + N · G) where G is the maximum gap',
          spaceComplexity: 'O(1) extra after the sort',
          pseudocode: `sort(pos)
for X = pos[N-1] - pos[0] down to 0:
    if place(X) >= K: return X`,
          cpp: `int placeCount(const vector<int>& pos, int X) {
    int placed = 1, last = pos[0];
    for (int i = 1; i < (int)pos.size(); ++i)
        if (pos[i] - last >= X) { ++placed; last = pos[i]; }
    return placed;
}`,
          python: `def place_count(pos: list[int], X: int) -> int:
    placed, last = 1, pos[0]
    for p in pos[1:]:
        if p - last >= X:
            placed += 1
            last = p
    return placed`,
        },
        improved: {
          title: 'Binary search the gap, greedy-place the objects',
          explanation: [
            'Sort positions, O(N log N). Search X in [0, pos[N−1] − pos[0]]. This time a true answer wants to grow. While lo < hi, let mid be the upper midpoint, lo + (hi − lo + 1) / 2, so the range still shrinks when you set lo = mid. If can(mid), keep it and search higher: lo = mid. If not, hi = mid − 1. The +1 midpoint is what prevents an infinite loop. Using the lower midpoint together with lo = mid sticks forever when hi = lo + 1.',
            'can(X) is the placement above and compares the count with K. Each check is O(N), so the search adds O(N log G). Total time O(N log N + N log G). Memory O(1) extra if you sort in place.',
            'If the objects also have a maximum gap, or cannot sit on forbidden stalls, the predicate changes and you must re-prove the greedy placement. The binary search shell stays. Do not keep the greedy placement out of habit when the constraint is no longer a single minimum gap on a line.',
          ],
          timeComplexity: 'O(N log N + N log G)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `sort(pos)
lo = 0, hi = pos[N-1] - pos[0]
while lo < hi:
    mid = lo + (hi - lo + 1) / 2
    if place(mid) >= K: lo = mid
    else: hi = mid - 1
return lo`,
          cpp: `int maxMinGap(vector<int> pos, int k) {
    sort(pos.begin(), pos.end());
    auto can = [&](int X) {
        int placed = 1, last = pos[0];
        for (int i = 1; i < (int)pos.size(); ++i)
            if (pos[i] - last >= X) { ++placed; last = pos[i]; }
        return placed >= k;
    };
    int lo = 0, hi = pos.back() - pos.front();
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (can(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}`,
          python: `def max_min_gap(pos: list[int], k: int) -> int:
    pos = sorted(pos)
    def can(X: int) -> bool:
        placed, last = 1, pos[0]
        for p in pos[1:]:
            if p - last >= X:
                placed += 1
                last = p
        return placed >= k
    lo, hi = 0, pos[-1] - pos[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`,
        },
        questions: [
          {
            question: 'Aggressive cows, or place K points on a line with maximum minimum distance',
            idea: 'Sort, binary search the distance with the upper-midpoint loop, and place greedily. The answer is the last feasible distance, which is lo when the loop ends.',
          },
          {
            question: 'Maximum minimum sweetness of a piece when you make K cuts on a chocolate bar',
            idea: 'Same shape as maximize-the-minimum on a line of partial sums. can(X) counts how many pieces of sum ≥ X you can cut. You need at least K+1 pieces.',
          },
          {
            question: 'Smallest maximum is the previous sub-pattern; do not reuse this loop by accident',
            idea: 'If feasibility becomes easier as X grows, you are minimizing a threshold and you use hi = mid. If feasibility becomes harder as X grows, you are maximizing a minimum and you use lo = mid with the upper midpoint.',
          },
        ],
      },
      {
        title: 'Real-valued binary search',
        whatItIs: [
          'Some answers are doubles: a speed, a ratio, a time, a root of a continuous function. Monotonicity is unchanged. What changes is that there is no last integer. You stop after a fixed iteration count. Sixty iterations reduce an initial range of 10¹⁸ down by 2⁶⁰, which is far past the 10⁻⁹ absolute or relative error contests usually demand.',
          'A ratio such as "maximize sum of chosen values over sum of chosen weights" can be transformed into "does there exist a subset with sum (value − X · weight) ≥ 0?" Searching X, the feasibility check becomes an ordinary comparison or a small DP. That transform is why real binary search shows up in optimization problems that did not look like search.',
        ],
        bruteForce: {
          title: 'Step through the real line on a fine grid',
          explanation: [
            'Pick a step ε such as 10⁻⁹ and test can(X) at lo, lo+ε, lo+2ε, and so on. The first success is within ε of the true boundary only if you started from the infeasible side and the predicate is monotone. The number of steps is the range divided by ε. A range of 10⁹ with ε = 10⁻⁶ is 10¹⁵ checks. This is the definition of "too slow," and it is also numerically noisy if ε is smaller than the double’s spacing at that magnitude.',
            'The grid is a reasonable unit test on a range of length 1 with ε = 10⁻³. It is not a solution.',
            'Memory is O(1).',
          ],
          timeComplexity: 'O(range / ε · T)',
          spaceComplexity: 'O(1)',
          pseudocode: `X = lo
while X <= hi:
    if can(X): return X
    X += epsilon`,
          cpp: `double scanReal(double lo, double hi, double eps, const function<bool(double)>& can) {
    for (double x = lo; x <= hi; x += eps)
        if (can(x)) return x;
    return hi;
}`,
          python: `def scan_real(lo: float, hi: float, eps: float, can) -> float:
    x = lo
    while x <= hi:
        if can(x):
            return x
        x += eps
    return hi`,
        },
        improved: {
          title: 'Iterate the midpoint a fixed number of times',
          explanation: [
            'Set lo and hi to a known infeasible and feasible pair, as doubles. Repeat 80 times: mid = (lo + hi) / 2. If can(mid), move the feasible side to mid; otherwise move the infeasible side to mid. Do not test mid == lo as a stopping condition. After 80 iterations lo and hi agree far beyond typical output precision. Print the feasible side.',
            'For a root of an increasing continuous function, can(mid) is f(mid) ≥ 0, and you pull the bound that still brackets the sign change. This is bisection, which is binary search with a different story. It needs a bracket: f(lo) and f(hi) must have opposite signs, or the two sides must be labeled infeasible and feasible. Without a bracket you are guessing.',
            'Time is O(iterations · T). With a linear check that is O(80 N). Memory is O(1). When the output requires absolute or relative error of 10⁻⁶, 60 iterations on a range up to 10¹⁸ is enough; 80 is a safe default that costs nothing next to the check.',
          ],
          timeComplexity: 'O(T) with a constant near 80',
          spaceComplexity: 'O(1)',
          pseudocode: `repeat 80 times:
    mid = (lo + hi) / 2
    if can(mid): hi = mid       # smallest feasible real
    else: lo = mid
return hi`,
          cpp: `double minFeasibleReal(double lo, double hi, const function<bool(double)>& can) {
    for (int it = 0; it < 80; ++it) {
        double mid = (lo + hi) / 2;
        if (can(mid)) hi = mid;
        else lo = mid;
    }
    return hi;
}`,
          python: `def min_feasible_real(lo: float, hi: float, can) -> float:
    for _ in range(80):
        mid = (lo + hi) / 2
        if can(mid):
            hi = mid
        else:
            lo = mid
    return hi`,
        },
        questions: [
          {
            question: 'Minimum real speed to arrive on time, or minimum radius covering points',
            idea: 'Build a monotone can(X). Run a fixed number of bisections. Format the output to the required precision; the search error should be tighter than the printed error.',
          },
          {
            question: 'Maximize a ratio of two linear sums',
            idea: 'Search the ratio X. For a fixed X, replace each item’s contribution by value − X·weight and test whether the best subset (or the greedy choice) is non-negative. That test is can(X).',
          },
          {
            question: 'Square root or any monotone numeric inverse, as a warm-up',
            idea: 'can(mid) is mid·mid ≤ n for an integer square root, and that version should use the integer loop, not doubles. Use the real loop only when the mathematical answer is not an integer.',
          },
        ],
      },
    ],
  },

  'pattern-merge-intervals': {
    whatIsPattern: [
      'Interval problems become simple once every endpoint is an event in time. Sort the intervals by start, or sort the endpoints themselves. A linear scan then merges overlaps, counts how many intervals cover the current point, or measures the length of the union. The sort is O(N log N) and the scan is O(N). The quadratic alternative is to compare every interval with every other interval.',
      'Merging and sweeping answer different questions. Merging collapses overlapping intervals into disjoint blocks and is what you want for "the resulting schedule" or "insert an interval into a disjoint list." A sweep line keeps a counter: +1 at each start, −1 at each end. The counter is the overlap. Summing the gaps where the counter is positive is the measure of the union. The maximum of the counter is the maximum number of rooms, meetings, or platforms you need at once.',
      'Ties decide bugs. If a meeting ends at time t and another starts at t, they do not overlap when the end is exclusive. Process ends before starts at the same timestamp, or store intervals as half-open [start, end). If the end is inclusive and touching should merge, process starts before ends, or merge when the next start is ≤ the current end rather than <. Write that choice down before sorting.',
    ],
    subpatterns: [
      {
        title: 'Merge overlapping intervals',
        whatItIs: [
          'Sort intervals by starting point. Walk left to right and keep the last merged block. If the next interval starts after that block ends, it is disjoint: emit the block and start a new one. If it starts earlier, extend the block’s end to the maximum of the two ends. Because of the sort, no future interval can reach back and overlap a block you have already emitted.',
          'The invariant is that the emitted blocks are disjoint, sorted, and maximal. Inserting one new interval into an already merged list is the same scan with three phases: copy the intervals that end before the new one starts, merge everything that overlaps the new one, then copy the rest.',
        ],
        bruteForce: {
          title: 'Repeatedly find any overlapping pair and merge it',
          explanation: [
            'While any two intervals overlap, replace them by their union and restart the search. A naive search looks at every pair, O(N²) per pass, and a pass can reduce the count by only one, so a chain of nested merges is O(N³) comparisons. Even "for each interval, scan all others and extend" without a restart is O(N²) and is easy to get wrong when one merge creates a new overlap with something you already passed.',
            'The answer is correct if you keep going until a full pass finds nothing. It is the specification of "transitive closure of the overlap relation," which on a line is exactly the merged blocks. The line structure is what the sort exploits; this brute force never uses the fact that overlap is an interval graph of a special kind beyond pairwise checks.',
            'Extra memory is a list of the current blocks, O(N).',
          ],
          timeComplexity: 'O(N²) to O(N³) depending on how many passes you restart',
          spaceComplexity: 'O(N)',
          pseudocode: `changed = true
while changed:
    changed = false
    for every pair (i, j):
        if they overlap:
            replace them by their union
            changed = true
            break`,
          cpp: `vector<pair<int,int>> mergeRestart(vector<pair<int,int>> a) {
    bool changed = true;
    while (changed) {
        changed = false;
        for (int i = 0; i < (int)a.size() && !changed; ++i)
            for (int j = i + 1; j < (int)a.size(); ++j)
                if (a[i].first <= a[j].second && a[j].first <= a[i].second) {
                    a[i].first = min(a[i].first, a[j].first);
                    a[i].second = max(a[i].second, a[j].second);
                    a.erase(a.begin() + j);
                    changed = true;
                    break;
                }
    }
    return a;
}`,
          python: `def merge_restart(a: list[tuple[int, int]]) -> list[tuple[int, int]]:
    changed = True
    while changed:
        changed = False
        for i in range(len(a)):
            for j in range(i + 1, len(a)):
                if a[i][0] <= a[j][1] and a[j][0] <= a[i][1]:
                    merged = (min(a[i][0], a[j][0]), max(a[i][1], a[j][1]))
                    a = [merged] + [a[k] for k in range(len(a)) if k != i and k != j]
                    changed = True
                    break
            if changed:
                break
    return a`,
        },
        improved: {
          title: 'Sort by start, then one left-to-right extension',
          explanation: [
            'Sort by start ascending. If two starts tie, the order of ends does not matter for merging. Initialize the current block as the first interval. For each later interval, if its start is ≤ the current end (use < if endpoints that touch should stay apart), set the current end to the max of the two ends. Otherwise append the current block and start a new one. Append the last block at the end.',
            'Time is O(N log N) from the sort and O(N) from the scan. Memory is O(N) for the output, which you have to produce anyway. The proof that an emitted block never grows again: every remaining interval starts at or after the one that failed to overlap, so it starts after the emitted end.',
            'Half-open intervals [start, end) merge when next.start < current.end. Closed intervals [start, end] merge when next.start ≤ current.end. Using the wrong comparison either glues meetings that only share an endpoint or splits a range that should be one block. Match the comparison to the problem’s definition of overlap, not to a memorized ≤.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N) for the output',
          pseudocode: `sort intervals by start
merged = empty
for [s, e] in intervals:
    if merged is empty or s > merged.back().end:
        merged.push([s, e])
    else:
        merged.back().end = max(merged.back().end, e)
return merged`,
          cpp: `vector<pair<int,int>> mergeIntervals(vector<pair<int,int>> a) {
    if (a.empty()) return {};
    sort(a.begin(), a.end());
    vector<pair<int,int>> out;
    for (auto [s, e] : a) {
        if (out.empty() || s > out.back().second) out.push_back({s, e});
        else out.back().second = max(out.back().second, e);
    }
    return out;
}`,
          python: `def merge_intervals(a: list[tuple[int, int]]) -> list[tuple[int, int]]:
    a = sorted(a)
    out: list[tuple[int, int]] = []
    for s, e in a:
        if not out or s > out[-1][1]:
            out.append((s, e))
        else:
            out[-1] = (out[-1][0], max(out[-1][1], e))
    return out`,
        },
        questions: [
          {
            question: 'Merge all overlapping intervals, and insert a new interval into a sorted disjoint list',
            idea: 'Sort (the disjoint list is already sorted) and extend the active block. Insertion is the same loop with a "not yet inserted" flag so the new interval is considered in start order.',
          },
          {
            question: 'Can this person attend every meeting?',
            idea: 'Sort by start and check that each meeting starts at or after the previous one ends. You do not need the merged list if the only question is whether any overlap exists.',
          },
          {
            question: 'Minimum number of intervals to remove so the rest do not overlap',
            idea: 'This is interval scheduling, not merging. Sort by end and always keep the interval that finishes first. Merging would destroy the identities you are counting.',
          },
        ],
      },
      {
        title: 'Sweep line for maximum overlap',
        whatItIs: [
          'Each interval contributes two events: a start with delta +1 and an end with delta −1. Sort events by time. Sweep a counter from left to right. The maximum counter is the maximum number of intervals open at the same moment, which is the number of meeting rooms or platforms required.',
          'At a tied time, process every −1 before every +1 if an interval ending at t does not overlap an interval starting at t. Process +1 first if they do conflict. Getting this backwards reports one extra room.',
        ],
        bruteForce: {
          title: 'For each interval, count how many others contain its start',
          explanation: [
            'The maximum overlap on a set of intervals is attained at some start point, because between events the count is constant and it only increases at starts. So for each interval i, count how many intervals cover start[i], and take the max count. Each count is a scan of all intervals, O(N²).',
            'This is correct for closed or half-open intervals as long as "cover" uses the same inequality you mean by overlap. It is the check you compare against the sweep on random small instances.',
            'Memory is O(1) extra besides the input.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(1)',
          pseudocode: `best = 0
for i = 0 to N - 1:
    cover = 0
    for j = 0 to N - 1:
        if start[j] <= start[i] < end[j]:   # half-open
            cover += 1
    best = max(best, cover)
return best`,
          cpp: `int maxOverlapBrute(const vector<pair<int,int>>& a) {
    int best = 0;
    for (auto [s, e] : a) {
        int cover = 0;
        for (auto [s2, e2] : a)
            if (s2 <= s && s < e2) ++cover;
        best = max(best, cover);
    }
    return best;
}`,
          python: `def max_overlap_brute(a: list[tuple[int, int]]) -> int:
    best = 0
    for s, _e in a:
        cover = sum(1 for s2, e2 in a if s2 <= s < e2)
        best = max(best, cover)
    return best`,
        },
        improved: {
          title: 'Sort 2N endpoints and track a counter',
          explanation: [
            'Create a vector of pairs (time, delta). Push (start, +1) and (end, −1) for each half-open interval. Sort by time, and for equal times put −1 before +1 so a departure frees the room before the next arrival takes it. Walk the events, add delta to a counter, and track the maximum counter.',
            'There are 2N events. Sorting is O(N log N) and the walk is O(N). Memory is O(N) for the event list. The counter never needs the identities of the intervals, which is why this is cheaper than keeping an active set. If you need which rooms are active, the sweep still works but each event updates a set and the cost picks up a log factor.',
            'If times are huge and you only summed something over compressed coordinates, you would coordinate-compress the endpoints. For a pure maximum, compression is unnecessary because the sort already visits events in order.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N)',
          pseudocode: `events = empty
for [s, e] in intervals:
    events.push(s, +1)
    events.push(e, -1)
sort events by time, and on ties put -1 before +1
cur = 0, best = 0
for (time, delta) in events:
    cur += delta
    best = max(best, cur)
return best`,
          cpp: `int maxOverlap(const vector<pair<int,int>>& a) {
    vector<pair<int,int>> ev;
    ev.reserve(a.size() * 2);
    for (auto [s, e] : a) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end(), [](auto x, auto y) {
        if (x.first != y.first) return x.first < y.first;
        return x.second < y.second; // -1 before +1
    });
    int cur = 0, best = 0;
    for (auto [t, d] : ev) {
        cur += d;
        best = max(best, cur);
    }
    return best;
}`,
          python: `def max_overlap(a: list[tuple[int, int]]) -> int:
    ev = []
    for s, e in a:
        ev.append((s, 1))
        ev.append((e, -1))
    ev.sort()  # time, then delta: -1 before +1
    cur = best = 0
    for _t, d in ev:
        cur += d
        best = max(best, cur)
    return best`,
        },
        questions: [
          {
            question: 'Meeting rooms II: minimum number of rooms so no two meetings in a room overlap',
            idea: 'The minimum number of rooms is the maximum overlap. Sweep starts and ends. Process an end before a start at the same time if the room frees up for the next meeting.',
          },
          {
            question: 'Maximum number of intervals covering any point, or the busiest platform',
            idea: 'Same sweep. The answer is the max counter, not the counter at the end (that should be zero if every start has an end).',
          },
          {
            question: 'How many intervals contain a query point, offline, for many points',
            idea: 'Add the query points as events with delta 0, or sort queries and walk the sweep without letting queries change the counter. Online queries want a Fenwick tree of compressed starts and ends instead.',
          },
        ],
      },
      {
        title: 'Length of the union of intervals',
        whatItIs: [
          'The union’s total length is not the sum of lengths, because overlaps would be counted twice, and not the maximum overlap. Sweep the same events, but whenever the counter is positive between time t and the next event, add (next − t) to the answer. Gaps where the counter is zero contribute nothing.',
          'If coordinates are sparse up to 10⁹ and events are few, you never allocate an array of that size. The sweep jumps from event to event. Coordinate compression is only required when something else, such as a difference array indexed by position, needs dense indices.',
        ],
        bruteForce: {
          title: 'Paint a boolean array, or merge then sum',
          explanation: [
            'If every coordinate lies in a small range U, allocate a boolean array of size U and mark every covered point. The number of true cells is the union length for integer points. Marking costs O(N · U) in the worst case and the array costs O(U) memory. At U = 10⁹ this is impossible.',
            'Merging the intervals with the O(N log N) merge and then summing (end − start) over the merged blocks is actually already optimal. Calling it brute force only fits the paint-the-number-line version. I am including the paint version because that is the solution people write first when the coordinates look small in the sample.',
            'Summing raw lengths and subtracting pairwise overlaps fails as soon as three intervals share a point: the pairwise correction subtracts the triple region too many times. Inclusion-exclusion over all subsets is exponential. Do not go that way.',
          ],
          timeComplexity: 'O(N · U) to paint a discrete line of span U',
          spaceComplexity: 'O(U)',
          pseudocode: `covered = boolean array over the coordinate span
for [s, e] in intervals:
    for x = s to e - 1:
        covered[x] = true
return count of true cells`,
          cpp: `long long unionPaint(const vector<pair<int,int>>& a, int U) {
    vector<char> covered(U, 0);
    for (auto [s, e] : a)
        for (int x = max(0, s); x < min(U, e); ++x) covered[x] = 1;
    long long ans = 0;
    for (char c : covered) ans += c;
    return ans;
}`,
          python: `def union_paint(a: list[tuple[int, int]], U: int) -> int:
    covered = [False] * U
    for s, e in a:
        for x in range(max(0, s), min(U, e)):
            covered[x] = True
    return sum(covered)`,
        },
        improved: {
          title: 'Add the gap length only while the sweep counter is positive',
          explanation: [
            'Build the same (time, delta) events as the overlap sweep and sort them. Walk with an index. Let cur start at 0. When you are about to move from events[i].time to events[i+1].time, if cur > 0 add the difference to the answer, then apply events[i+1] — actually apply the whole group carefully. The clean implementation adds the gap before processing the next event, using the counter from the previous events.',
            'A standard loop: process events in order, and before adding the next delta, if you stored the previous time and the counter is positive, add nextTime − prevTime. Then add the delta. Multiple events at the same time add a zero gap, so their order does not change the length; it can still change a maximum-overlap side computation. Time O(N log N), memory O(N).',
            'Half-open length is end − start. If the problem asks how many integer points are covered by closed intervals, the length contribution of a covered segment from L to R inclusive is R − L + 1, and the sweep should jump between integer coordinates with that formula. Mixing end − start with closed intervals drops one point per block.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N)',
          pseudocode: `sort events by time
cur = 0, ans = 0, prev = events[0].time
for (time, delta) in events:
    if cur > 0: ans += (time - prev)
    cur += delta
    prev = time
return ans`,
          cpp: `long long unionLength(const vector<pair<int,int>>& a) {
    vector<pair<int,int>> ev;
    for (auto [s, e] : a) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end());
    long long ans = 0, cur = 0, prev = ev[0].first;
    for (auto [t, d] : ev) {
        if (cur > 0) ans += (t - prev);
        cur += d;
        prev = t;
    }
    return ans;
}`,
          python: `def union_length(a: list[tuple[int, int]]) -> int:
    ev = []
    for s, e in a:
        ev.append((s, 1))
        ev.append((e, -1))
    ev.sort()
    ans = cur = 0
    prev = ev[0][0]
    for t, d in ev:
        if cur > 0:
            ans += t - prev
        cur += d
        prev = t
    return ans`,
        },
        questions: [
          {
            question: 'Total length covered by at least one interval',
            idea: 'Sweep and add gaps where the counter is positive. Merge-then-sum is equally good. Paint-the-line is only for tiny coordinates.',
          },
          {
            question: 'Total length covered by at least K intervals',
            idea: 'Same sweep, but add the gap when the counter is ≥ K rather than > 0. One event list answers every threshold.',
          },
          {
            question: 'Area of the union of rectangles, as the step beyond this pattern',
            idea: 'A line sweep in x, with a segment tree storing the covered length in y, is the 2D version. Do not expect the 1D counter to compute rectangle area.',
          },
        ],
      },
    ],
  },

  'pattern-monotonic-stack-queue': {
    whatIsPattern: [
      'A monotonic stack stores indices in the order of their values, increasing or decreasing, and throws an index away the moment a new element makes it useless forever. For "nearest greater element to the right," a smaller index sitting under a larger newcomer can never be the nearest greater for anyone still to the left: the newcomer is greater and closer. Popping it is safe. Each index is pushed once and popped once, so a full pass is O(N) even though a nearby-greater search looks quadratic.',
      'A monotonic deque is the same idea on a sliding window. The deque holds indices of candidates for the window minimum or maximum, sorted by both position and value. You pop the back while it is worse than the new element, pop the front when it slides out of the window, and the front is the answer. That is how every window of length K gets its maximum in amortized O(1).',
      'The contribution view is the other reason this pattern exists. If you know, for each index i, the largest range (L, R) on which A[i] is the strict minimum, then A[i] is the minimum of (i−L)·(R−i) subarrays. Summing A[i] times that count is the sum of subarray minimums. The bounds L and R are exactly what two monotonic stacks compute.',
    ],
    subpatterns: [
      {
        title: 'Nearest greater or smaller element',
        whatItIs: [
          'For each index i you want the closest index j > i with A[j] > A[i], or the closest j < i, or the same questions with a smaller element. The stack stores indices whose values are still waiting for that neighbor. You process the array in the direction opposite the direction you are looking: left to right if you want the next element to the right.',
          'Store indices, not values. The value can be recovered as A[stack.top()], and the index is what the answer array needs. Decide what equal values do before coding. A non-strict stack (≥ versus >) changes which of two equal elements owns a subarray in contribution problems.',
        ],
        bruteForce: {
          title: 'From each index, scan until the first greater element',
          explanation: [
            'For each i, walk j = i+1, i+2, … until A[j] > A[i], and record j. If the walk falls off the array, the answer is "none," often stored as N or −1. This is correct by definition.',
            'On a strictly decreasing array the inner walk always runs to the end. Total work is Θ(N²). At N = 2×10⁵ that is a time limit. Extra memory is the answer array, O(N), which the linear algorithm also needs.',
            'The scan is still the right way to test the stack on a random array of size 1000. If the stack disagrees, the bug is almost always the strictness of the comparison or the order of pop versus read.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(N) for the answers',
          pseudocode: `for i = 0 to N - 1:
    ans[i] = -1
    for j = i + 1 to N - 1:
        if A[j] > A[i]:
            ans[i] = j
            break`,
          cpp: `vector<int> nextGreaterBrute(const vector<int>& a) {
    int n = (int)a.size();
    vector<int> ans(n, -1);
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (a[j] > a[i]) { ans[i] = j; break; }
    return ans;
}`,
          python: `def next_greater_brute(a: list[int]) -> list[int]:
    n = len(a)
    ans = [-1] * n
    for i in range(n):
        for j in range(i + 1, n):
            if a[j] > a[i]:
                ans[i] = j
                break
    return ans`,
        },
        improved: {
          title: 'Monotonic stack of indices, each pushed and popped once',
          explanation: [
            'Walk i from 0 to N−1, with a stack of indices whose values are decreasing. Before pushing i, pop every index whose value is < A[i] (use ≤ if you want the nearest greater-or-equal, and be consistent). Each popped index has just found its next greater element: it is i. Then push i. Indices left on the stack at the end have no greater element to the right.',
            'Why a popped index is useless to everyone else still on the stack: those indices are to the left and their values are ≥ the popped value, so they were not waiting on the popped one. Anyone to the right will see i, which is closer than the popped index and at least as large. So the pop loses no future answer. Each index is pushed once and popped at most once, hence O(N) time. Memory is O(N) for the stack and the answer.',
            'Run the mirror image from the right if you need previous greater. For circular arrays, scan i from 0 to 2N−1 and read A[i % N], pushing the index modulo N only on the first copy, while still allowing the second lap to resolve next-greater across the wrap. Do not push the same index twice.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(N)',
          pseudocode: `stack = empty
ans = array of N copies of -1
for i = 0 to N - 1:
    while stack not empty and A[stack.top()] < A[i]:
        ans[stack.top()] = i
        stack.pop()
    stack.push(i)
return ans`,
          cpp: `vector<int> nextGreater(const vector<int>& a) {
    int n = (int)a.size();
    vector<int> ans(n, -1);
    vector<int> st;
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && a[st.back()] < a[i]) {
            ans[st.back()] = i;
            st.pop_back();
        }
        st.push_back(i);
    }
    return ans;
}`,
          python: `def next_greater(a: list[int]) -> list[int]:
    ans = [-1] * len(a)
    st: list[int] = []
    for i, x in enumerate(a):
        while st and a[st[-1]] < x:
            ans[st.pop()] = i
        st.append(i)
    return ans`,
        },
        questions: [
          {
            question: 'Next greater element, previous smaller element, daily temperatures',
            idea: 'Temperatures are next greater, and the published answer is the distance j−i rather than the index j. The stack is unchanged.',
          },
          {
            question: 'Sum of subarray minimums',
            idea: 'For each i compute the nearest strictly smaller on the left and the nearest smaller-or-equal on the right, so each subarray is charged to exactly one minimum. Multiply A[i] by the number of choices of the two ends.',
          },
          {
            question: 'Largest rectangle in a histogram',
            idea: 'The nearest strictly shorter bar on each side bounds the widest rectangle that uses this bar as the shortest. Area is height[i] · (right − left − 1). One increasing stack computes both bounds.',
          },
        ],
      },
      {
        title: 'Sliding-window minimum and maximum with a deque',
        whatItIs: [
          'You need the minimum or the maximum of every contiguous window of length K. A multiset of the window works in O(N log K). The deque removes the log factor by storing only indices that can still become the answer. For a maximum, the deque is decreasing in value: the front is the largest, and it is inside the window.',
          'Two operations keep that shape. When A[r] arrives, pop the back while it is ≤ A[r], because those values are smaller and older, so they leave the window no later than r and can never beat r. When the front index is ≤ r−K, it has fallen out of the window; pop it. The front is then the maximum of [r−K+1, r].',
        ],
        bruteForce: {
          title: 'Scan all K elements of every window',
          explanation: [
            'For each right end r ≥ K−1, loop from r−K+1 to r and take the max. There are N−K+1 windows and each scan is K long, so the cost is O(NK). It is correct, including on negative numbers, because nothing is incremental.',
            'A multiset or heap that inserts A[r] and deletes A[r−K] is the usual "improved brute force": O(N log K), easy to write, and acceptable when K is small or N is 10⁵ and the log fits. The deque is the linear version. Use the multiset if you also need the second maximum or order statistics the deque does not keep.',
            'Memory of the scan is O(1) extra. The multiset is O(K).',
          ],
          timeComplexity: 'O(NK), or O(N log K) with a multiset',
          spaceComplexity: 'O(1) for the scan, O(K) for the multiset',
          pseudocode: `for r = K - 1 to N - 1:
    m = -infinity
    for i = r - K + 1 to r:
        m = max(m, A[i])
    answer.push(m)`,
          cpp: `vector<int> windowMaxBrute(const vector<int>& a, int k) {
    vector<int> out;
    for (int r = k - 1; r < (int)a.size(); ++r) {
        int m = a[r - k + 1];
        for (int i = r - k + 2; i <= r; ++i) m = max(m, a[i]);
        out.push_back(m);
    }
    return out;
}`,
          python: `def window_max_brute(a: list[int], k: int) -> list[int]:
    return [max(a[r - k + 1:r + 1]) for r in range(k - 1, len(a))]`,
        },
        improved: {
          title: 'Decreasing deque of indices',
          explanation: [
            'Use a deque of indices. For r from 0 to N−1: pop the back while the deque is not empty and A[back] ≤ A[r]; push r; pop the front while front ≤ r−K; if r ≥ K−1, emit A[front]. The ≤ in the back pop means a later equal value replaces an earlier one, which is fine for the maximum because they are equal and the later one survives longer.',
            'Amortized time is O(N): every index enters the deque once and leaves once, either from the back or from the front. Memory is O(K) because the deque never holds more than the live window’s candidates, and in fact at most K indices.',
            'The minimum is the mirror: pop the back while A[back] ≥ A[r], so the deque stays increasing and the front is the smallest. Do not sort the window. Do not use a stack; the element that falls out of the window is the oldest, which is at the front, while new candidates are rejected at the back. A stack only has one end.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(K)',
          pseudocode: `dq = empty deque of indices
for r = 0 to N - 1:
    while dq not empty and A[dq.back()] <= A[r]:
        dq.pop_back()
    dq.push_back(r)
    while dq.front() <= r - K:
        dq.pop_front()
    if r >= K - 1:
        emit A[dq.front()]`,
          cpp: `vector<int> windowMax(const vector<int>& a, int k) {
    deque<int> dq;
    vector<int> out;
    for (int r = 0; r < (int)a.size(); ++r) {
        while (!dq.empty() && a[dq.back()] <= a[r]) dq.pop_back();
        dq.push_back(r);
        while (dq.front() <= r - k) dq.pop_front();
        if (r >= k - 1) out.push_back(a[dq.front()]);
    }
    return out;
}`,
          python: `from collections import deque

def window_max(a: list[int], k: int) -> list[int]:
    dq = deque()
    out = []
    for r, x in enumerate(a):
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(r)
        while dq[0] <= r - k:
            dq.popleft()
        if r >= k - 1:
            out.append(a[dq[0]])
    return out`,
        },
        questions: [
          {
            question: 'Sliding window maximum, sliding window minimum',
            idea: 'Decreasing deque for the max, increasing deque for the min. Emit only once the first full window exists, at r = K−1.',
          },
          {
            question: 'Shortest subarray with sum at least K, when negatives are allowed',
            idea: 'Build prefix sums. You want the smallest r−l with pref[r]−pref[l] ≥ K. An increasing deque of prefix indices discards prefixes that are worse and older. A plain sliding window is invalid because sums are not monotone.',
          },
          {
            question: 'Constrained DP where the transition is the max over the last K positions',
            idea: 'The deque maintains that max as the DP index moves. Each state is O(1) amortized instead of O(K). This is the same structure as the window maximum, with A[i] replaced by dp[i] plus a possible offset.',
          },
        ],
      },
      {
        title: 'Histogram rectangle and contribution ranges',
        whatItIs: [
          'Each bar i can be the shortest bar of a rectangle that extends left until a strictly shorter bar and right until a shorter bar. The width is the number of bars strictly between those sentinels. Height is A[i]. The largest rectangle is the maximum of those areas. A bar taller than both neighbors only forms a width-1 rectangle; a short bar in the middle forms a wide one. Taking the max covers both.',
          'The same left and right bounds answer contribution sums. If you assign every subarray to its leftmost minimum, use a strict comparison on one side and a non-strict comparison on the other, so equal minima are not given to two bars and are not given to none.',
        ],
        bruteForce: {
          title: 'For each bar, expand left and right until a shorter bar',
          explanation: [
            'For each i, walk left while the neighbor is ≥ A[i], walk right the same way, and compute width · A[i]. This matches the definition and handles duplicates in whatever way the inequality says. On a flat histogram every expansion walks the whole array, so the time is Θ(N²).',
            'Trying every [l, r], computing the minimum inside, and multiplying by width is O(N²) minimum-queries if you use a sparse table, or O(N³) if you recompute the minimum. It is another correct specification. The stack is faster because the expansions of different bars share work.',
            'Memory of the expansion method is O(1) extra plus the answer.',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(1) extra',
          pseudocode: `best = 0
for i = 0 to N - 1:
    l = i
    while l > 0 and A[l - 1] >= A[i]: l -= 1
    r = i
    while r + 1 < N and A[r + 1] >= A[i]: r += 1
    best = max(best, A[i] * (r - l + 1))
return best`,
          cpp: `long long largestRectBrute(const vector<int>& a) {
    int n = (int)a.size();
    long long best = 0;
    for (int i = 0; i < n; ++i) {
        int l = i, r = i;
        while (l > 0 && a[l - 1] >= a[i]) --l;
        while (r + 1 < n && a[r + 1] >= a[i]) ++r;
        best = max(best, 1LL * a[i] * (r - l + 1));
    }
    return best;
}`,
          python: `def largest_rect_brute(a: list[int]) -> int:
    best, n = 0, len(a)
    for i in range(n):
        l = r = i
        while l > 0 and a[l - 1] >= a[i]:
            l -= 1
        while r + 1 < n and a[r + 1] >= a[i]:
            r += 1
        best = max(best, a[i] * (r - l + 1))
    return best`,
        },
        improved: {
          title: 'One increasing stack that closes a bar when a shorter bar arrives',
          explanation: [
            'Append a sentinel 0 at the end so every bar gets closed. Keep a stack of indices with increasing height. When the new height is shorter than the top, pop the top as the shortest bar of a rectangle. Its right boundary is the new index. Its left boundary is the new top of the stack after the pop (or the sentinel −1 if the stack is empty). Width is right − left − 1. Height is the popped bar.',
            'Each index is pushed and popped once, so the pass is O(N). The sentinel avoids a second loop to flush the stack, though flushing by hand with a right boundary of N is equivalent. Memory is O(N).',
            'Equal heights: the ≥ versus > in the pop condition decides which equal bar owns the width. For the maximum area it does not matter, because two equal adjacent bars produce the same best rectangle either way. For sum-of-minimums it matters, and you should switch to explicit previous-strict and next-non-strict arrays instead of reusing this area code blindly.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(N)',
          pseudocode: `A.push(0)                 # sentinel
stack = [-1]
best = 0
for i = 0 to A.size() - 1:
    while stack.top() != -1 and A[stack.top()] > A[i]:  # pop taller bars; sentinel 0 flushes
        h = A[stack.pop()]
        width = i - stack.top() - 1
        best = max(best, h * width)
    stack.push(i)
return best`,
          cpp: `long long largestRectangle(vector<int> a) {
    a.push_back(0);
    vector<int> st = {-1};
    long long best = 0;
    for (int i = 0; i < (int)a.size(); ++i) {
        while (st.back() != -1 && a[st.back()] >= a[i]) {
            int h = a[st.back()];
            st.pop_back();
            long long width = i - st.back() - 1;
            best = max(best, width * h);
        }
        st.push_back(i);
    }
    return best;
}`,
          python: `def largest_rectangle(a: list[int]) -> int:
    a = a + [0]
    st = [-1]
    best = 0
    for i, h in enumerate(a):
        while st[-1] != -1 and a[st[-1]] >= h:
            height = a[st.pop()]
            best = max(best, height * (i - st[-1] - 1))
        st.append(i)
    return best`,
        },
        questions: [
          {
            question: 'Largest rectangle in a histogram',
            idea: 'Increasing stack plus a zero sentinel. Area uses the popped height and the gap between the new index and the index now on top.',
          },
          {
            question: 'Maximal rectangle of ones in a binary matrix',
            idea: 'Treat each row as the base of a histogram whose height is the number of consecutive ones ending at that row. Run the histogram algorithm per row. Total time is O(RC).',
          },
          {
            question: 'Sum of subarray minimums, or sum of subarray ranges',
            idea: 'Ranges are sum of maximums minus sum of minimums. Each uses its own pair of bounds. Assign ties to one side only, and take the answer modulo the requested prime if the sum is huge.',
          },
        ],
      },
    ],
  },

  'pattern-top-k-two-heaps': {
    whatIsPattern: [
      'Top-K problems ask for the K largest, the K smallest, or the K-th, and they do not ask you to sort the rest. A heap of size K keeps only the interesting side. A min-heap of the K largest values lets you reject a new value in O(1) when it is smaller than the smallest of those K, and otherwise insert it and pop the old smallest in O(log K). The total is O(N log K), which beats O(N log N) when K is much smaller than N.',
      'Quickselect finds the K-th by partitioning like quicksort and recurring into only one side. Average time is linear, worst-case quadratic unless you randomize the pivot or use median-of-medians. It rearranges the array. After it returns, the first K positions are the K smallest in unknown order. If you need them sorted, sort those K only.',
      'Two heaps maintain an online median or any running order statistic. The left heap is a max-heap of the smaller half, the right heap is a min-heap of the larger half, and their sizes differ by at most one. The median is the top of the larger side, or the average of the two tops. Rebalancing is a constant number of pushes and pops per insertion, so each new element costs O(log N).',
    ],
    subpatterns: [
      {
        title: 'Heap of size K for the K largest or K smallest',
        whatItIs: [
          'To keep the K largest elements while streaming N elements, store them in a min-heap. The top is the smallest of the survivors, which is the first one you would evict. A new value smaller than or equal to that top cannot enter the top K. A larger value is pushed and then the heap is popped back down to size K.',
          'The mirror for the K smallest is a max-heap: the top is the largest of the survivors and the first to be evicted when a smaller value arrives. If you need the K-th largest only, it is exactly the top of that min-heap after the scan, and you never materialize a full sort.',
        ],
        bruteForce: {
          title: 'Sort the whole array and slice',
          explanation: [
            'Sort descending and take the first K elements. This is correct, stable to explain, and O(N log N) time. It is the right answer when you need the elements in order anyway, or when N is small. It is wasteful when N is 10⁷ and K is 10, because you ordered the 10⁷−10 elements nobody asked about.',
            'A full max-heap of all N elements, followed by K pops, is O(N + K log N) if you build the heap in linear time. That is better than sorting when K is tiny, and worse than a size-K heap when you also care about memory: the full heap stores every element.',
            'Extra memory of the sort is O(N) if you copy, or O(1) extra if you sort in place and may destroy the input. The size-K heap always uses O(K) extra and can run on a stream.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N) for a copy, or O(1) extra if sorting in place',
          pseudocode: `sort A descending
return A[0 .. K-1]`,
          cpp: `vector<int> topKBySort(vector<int> a, int k) {
    sort(a.begin(), a.end(), greater<int>());
    if (k > (int)a.size()) k = (int)a.size();
    return vector<int>(a.begin(), a.begin() + k);
}`,
          python: `def top_k_by_sort(a: list[int], k: int) -> list[int]:
    return sorted(a, reverse=True)[:k]`,
        },
        improved: {
          title: 'Min-heap bounded to K elements',
          explanation: [
            'Push the first K elements into a min-heap. For each later element x, if x is greater than the top, pop the top and push x. At the end the heap contains the K largest, and the top is the K-th largest. Each of the N−K candidates does O(1) work to compare and O(log K) work only when it enters. Worst-case time is O(N log K), which is also the typical case when the input is random and many elements enter.',
            'Memory is O(K). The algorithm is online: you can discard the raw array as you go. It does not give you the K elements in sorted order. If the caller wants them sorted, pop the heap K times, an extra O(K log K), which is dominated by the scan when K ≤ N.',
            'Ties: using ≥ or > decides whether an equal value replaces an older one. For "the K largest values" with duplicates, either is fine if you only need values. If the elements are (value, index) and you need a stable set of indices, compare the pair, not the value alone.',
          ],
          timeComplexity: 'O(N log K)',
          spaceComplexity: 'O(K)',
          pseudocode: `h = empty min-heap
for x in A:
    h.push(x)
    if h.size() > K: h.pop()
return h          # top is the K-th largest`,
          cpp: `vector<int> topK(const vector<int>& a, int k) {
    priority_queue<int, vector<int>, greater<int>> h;
    for (int x : a) {
        h.push(x);
        if ((int)h.size() > k) h.pop();
    }
    vector<int> out;
    while (!h.empty()) { out.push_back(h.top()); h.pop(); }
    return out;
}`,
          python: `import heapq

def top_k(a: list[int], k: int) -> list[int]:
    h: list[int] = []
    for x in a:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)
    return h`,
        },
        questions: [
          {
            question: 'Kth largest element in an unsorted array, or the K largest elements',
            idea: 'Size-K min-heap. The top after the scan is the Kth largest. Sorting is simpler and fine when N log N fits; say so, then switch if the interviewer asks for the stream or for log K.',
          },
          {
            question: 'K closest points to the origin',
            idea: 'The heap key is the squared distance, so you never take a square root. A max-heap of size K evicts the farthest of the survivors when a closer point arrives.',
          },
          {
            question: 'Merge K sorted lists',
            idea: 'This is a heap of size K too, but each node is the current head of one list. Pop the smallest head and push that list’s successor. Time is O(N log K) for N total elements. It is not "sort everything."',
          },
        ],
      },
      {
        title: 'Quickselect for the K-th element',
        whatItIs: [
          'Partition the array around a pivot so everything left of the pivot is ≤ it and everything right is ≥ it. If the pivot lands on index K, it is the answer (0-based K-th smallest). If it lands to the right of K, the answer is entirely in the left part. If it lands to the left, the answer is in the right part. You do not sort the other part.',
          'Random pivots make the expected depth O(log N) and the expected cost O(N), because the work shrinks geometrically. A fixed pivot on a sorted array is Θ(N²). Shuffle the array, or pick a random index each time. Worst-case linear time exists via median of medians and is rarely worth implementing in a contest.',
        ],
        bruteForce: {
          title: 'Sort and index',
          explanation: [
            'Sort ascending and return A[K]. Correct, O(N log N), and it fully orders elements you will never read. This is the brute force relative to selection, and it is also what you should ship if you need the whole order later anyway.',
            'A size-K heap also finds the K-th and is O(N log K). Quickselect’s advantage is expected linear time and worse constants, plus a worst case you must randomize away. For K near N/2 the heap is O(N log N) and quickselect is expected O(N). For K = 10 the heap is often faster in practice.',
            'Memory of the sort is whatever the sort uses. Quickselect is in place aside from recursion depth O(log N) expected.',
          ],
          timeComplexity: 'O(N log N)',
          spaceComplexity: 'O(N) or the sort’s extra memory',
          pseudocode: `sort(A)
return A[K]`,
          cpp: `int kthBySort(vector<int> a, int k) {
    sort(a.begin(), a.end());
    return a[k];
}`,
          python: `def kth_by_sort(a: list[int], k: int) -> int:
    return sorted(a)[k]`,
        },
        improved: {
          title: 'Partition once and recur on one side',
          explanation: [
            'Use the Lomuto partition: pivot = A[hi], walk i, swap every value ≤ pivot to the front, and finally swap the pivot into its slot p. If p == K, return A[p]. If p > K, repeat on [lo, p−1]. If p < K, repeat on [p+1, hi]. The other side is never touched again.',
            'Shuffle the array before the first call so a sorted input does not pick the extreme element every time. Expected time is O(N): each partition is linear in the current length, and the expected length shrinks by a constant factor. Worst case without the shuffle is O(N²). Extra memory is the recursion stack, expected O(log N). An explicit loop with lo and hi avoids recursion entirely.',
            'After the function returns, it is not true that the whole array is sorted. It is true that A[K] is the K-th smallest and that every index < K holds something ≤ A[K]. If you need those K elements in order, sort only [0, K).',
          ],
          timeComplexity: 'Expected O(N), worst O(N²) if the pivot is not randomized',
          spaceComplexity: 'O(1) extra with an explicit loop, plus the in-place rearrangement',
          pseudocode: `shuffle(A)
lo = 0, hi = N - 1
while lo <= hi:
    p = partition(A, lo, hi)      # Lomuto, pivot A[hi]
    if p == K: return A[p]
    if p > K: hi = p - 1
    else: lo = p + 1`,
          cpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; ++j)
        if (a[j] <= pivot) swap(a[i++], a[j]);
    swap(a[i], a[hi]);
    return i;
}

int quickselect(vector<int> a, int k) {
    mt19937 rng(1);
    shuffle(a.begin(), a.end(), rng);
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int p = partition(a, lo, hi);
        if (p == k) return a[p];
        if (p > k) hi = p - 1;
        else lo = p + 1;
    }
    return -1;
}`,
          python: `import random

def quickselect(a: list[int], k: int) -> int:
    a = a[:]
    random.shuffle(a)
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        pivot, i = a[hi], lo
        for j in range(lo, hi):
            if a[j] <= pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        if i == k:
            return a[i]
        if i > k:
            hi = i - 1
        else:
            lo = i + 1
    raise ValueError("k out of range")`,
        },
        questions: [
          {
            question: 'Kth largest, rewritten as the (N−K)-th smallest',
            idea: 'Quickselect is usually written for the K-th smallest. Convert the index before calling it. Remember the array is rearranged.',
          },
          {
            question: 'K closest points when you need expected linear time',
            idea: 'Partition on squared distance until the pivot sits at index K. Then the first K points are the closest, unsorted. A heap is simpler and often fast enough.',
          },
          {
            question: 'Median of an unsorted array',
            idea: 'Select index N/2. For an even count, select both middle indices. This is expected linear, against the O(N log N) sort.',
          },
        ],
      },
      {
        title: 'Two heaps for a running median',
        whatItIs: [
          'Split the stream into a lower half and an upper half. The lower half lives in a max-heap, so its largest value is on top. The upper half lives in a min-heap, so its smallest value is on top. Every value in the lower half is ≤ every value in the upper half, and the sizes differ by at most one.',
          'Insert into the side that preserves the order, then if one side has two more elements than the other, move its top across. The median is the top of the bigger heap, or the average of the two tops when the sizes are equal and the problem asks for an average. Each insertion is O(log N).',
        ],
        bruteForce: {
          title: 'Keep every value and sort on each query',
          explanation: [
            'Append the new value to a vector. When a median is requested, sort a copy and read the middle. After N insertions and a query each time, the cost is O(N² log N). Even inserting into a sorted vector with binary search is O(N) per insertion because of the shift, which is O(N²) overall.',
            'A policy-based indexed set, or a Fenwick tree of frequencies when the value domain is small, also maintains order statistics. Those are legitimate solutions. The two-heap method is the one that uses only the standard library and matches the "online median" interview prompt.',
            'Memory of the sorting approach is O(N), same as the heaps. The waste is time.',
          ],
          timeComplexity: 'O(N² log N) if you sort on every query',
          spaceComplexity: 'O(N)',
          pseudocode: `vals = empty
function add(x):
    vals.push(x)
function median():
    b = sorted(vals)
    return b[(len(b) - 1) / 2]`,
          cpp: `struct SlowMedian {
    vector<int> v;
    void add(int x) { v.push_back(x); }
    int median() {
        auto b = v;
        sort(b.begin(), b.end());
        return b[(b.size() - 1) / 2];
    }
};`,
          python: `class SlowMedian:
    def __init__(self):
        self.v = []
    def add(self, x: int) -> None:
        self.v.append(x)
    def median(self) -> int:
        b = sorted(self.v)
        return b[(len(b) - 1) // 2]`,
        },
        improved: {
          title: 'Max-heap for the low half, min-heap for the high half',
          explanation: [
            'Push the new value onto the low max-heap, then move the low top onto the high min-heap. If the high side is now larger, move its top back. This two-step rebalance is easier to prove than a branchy "which side do I insert into": after it, the low side holds the smaller half, the high side the larger half, and low.size() is equal to high.size() or one greater. The median of an odd count is the low top. For an even count the problem usually wants both tops.',
            'In C++ the max-heap is a priority_queue with less<int>, and the min-heap uses greater<int>. In Python heapq is a min-heap, so store negated values in the low heap. Remember to negate on the way in and on the way out.',
            'Each add moves an element a constant number of times and each move is O(log N). N adds are O(N log N), each median query is O(1). Memory is O(N). This does not support deletion of an arbitrary past element. A sliding-window median needs lazy deletion or an indexed tree on top of the same two-half idea.',
          ],
          timeComplexity: 'O(log N) per insertion, O(1) per median read',
          spaceComplexity: 'O(N)',
          pseudocode: `low = max-heap, high = min-heap
function add(x):
    low.push(x)
    high.push(low.pop())
    if high.size() > low.size():
        low.push(high.pop())
function median():
    return low.top()`,
          cpp: `struct RunningMedian {
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    void add(int x) {
        low.push(x);
        high.push(low.top());
        low.pop();
        if (high.size() > low.size()) {
            low.push(high.top());
            high.pop();
        }
    }
    int median() const { return low.top(); }
};`,
          python: `import heapq

class RunningMedian:
    def __init__(self):
        self.low = []   # max-heap via negation
        self.high = []  # min-heap
    def add(self, x: int) -> None:
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))
    def median(self) -> int:
        return -self.low[0]`,
        },
        questions: [
          {
            question: 'Find median from a data stream',
            idea: 'Two heaps with the rebalance above. Decide in advance whether an even count returns the lower middle, the upper middle, or the average. The average may need floating point.',
          },
          {
            question: 'Sliding window median',
            idea: 'The same two halves, but you must delete the element that leaves the window. Lazy deletion (mark it, and pop it only when it reaches a top) keeps the log factor. A plain two-heap cannot delete from the middle.',
          },
          {
            question: 'Running K-th largest in a stream',
            idea: 'Go back to a single heap of size K if K is fixed. Two heaps are for a middle that moves as N grows. Using two heaps for a fixed K is unnecessary machinery.',
          },
        ],
      },
    ],
  },

  'pattern-tree-dfs-rerooting': {
    whatIsPattern: [
      'A tree has no cycles, so a DFS from a root decomposes the problem into independent subtrees. The first DP computes, for every node, an answer that depends only on its descendants: subtree size, subtree sum, height, number of ways to paint the subtree. That is one pass down the tree, or one pass that returns values on the way back up. Time is O(N) when each node combines its children in time proportional to the number of children.',
      'Rerooting is the second pass, used when the answer is required at every node as if that node were the root. You already know the "down" answer. The "up" answer is what the rest of the tree looks like through the parent. If the contribution of a child can be inverted, you subtract that child from the parent total and push the result down. If it cannot be inverted, you precompute prefix and suffix combinations of the children so each child is excluded in O(1). Two passes, still O(N) or O(N log N) depending on the combine step.',
      'The brute force this replaces is "run a DFS from every node." That is correct and O(N²) on a line, which is the worst tree shape for repeated full traversals. Rerooting exists exactly so you do not restart from each node.',
    ],
    subpatterns: [
      {
        title: 'Subtree aggregation with one DFS',
        whatItIs: [
          'Root the tree anywhere, often at 1. dfs(u, parent) computes a value for u from the values of its children and returns it. Examples: size[u] = 1 + sum of size[child]; sumDistDown[u] = sum over children of (sumDistDown[child] + size[child]), because every node in the child subtree is one edge further from u than from the child.',
          'The parent pointer blocks the walk back up the edge you came from. On an undirected edge list this is mandatory, otherwise the DFS recurses forever. The values are well-defined because a tree has no cross edges: a child’s subtree really is disjoint from its siblings.',
        ],
        bruteForce: {
          title: 'For every node, scan its subtree with a fresh DFS',
          explanation: [
            'If you only need the subtree size of every node, you can DFS from each node and count reachable nodes without crossing the parent. Doing that independently is correct. On a star it is cheap. On a path of length N, the subtree sizes from the endpoint’s side sum to about N²/2 node visits. So the worst case is O(N²).',
            'People write this by accident when they call a recursive counter inside a loop over all roots instead of returning the size to the caller. The single DFS is the same recursion with the return value kept.',
            'Memory of the fresh searches is the recursion stack, O(N), plus any per-search arrays you forgot to clear.',
          ],
          timeComplexity: 'O(N²) on a path',
          spaceComplexity: 'O(N) for the stack and the answer array',
          pseudocode: `for each node root:
    size[root] = count of nodes reached by DFS that does not climb above root`,
          cpp: `int countSub(int u, int p, const vector<vector<int>>& g) {
    int s = 1;
    for (int v : g[u]) if (v != p) s += countSub(v, u, g);
    return s;
}
// Calling countSub(root, parentOfRoot, g) separately for every root is the brute force.`,
          python: `def count_sub(u: int, p: int, g: list[list[int]]) -> int:
    s = 1
    for v in g[u]:
        if v != p:
            s += count_sub(v, u, g)
    return s`,
        },
        improved: {
          title: 'Return the subtree value to the parent and store it',
          explanation: [
            'One DFS fills size[u] for every u. The recursive call returns the size, the parent adds it, and you also store it in an array if later rerooting needs it. Each edge is crossed twice (down and back), so the time is Θ(N). Memory is the size array plus the recursion stack. On a skewed tree the stack is N frames; if N can be 10⁵, rewrite the DFS as an explicit stack or add a note that the judge’s stack is large enough. In Python, set the recursion limit or use an iterative traversal.',
            'The same skeleton computes height, subtree XOR, number of even nodes, or DP states that are a constant-size tuple. If the state at a node is a map of colors, merging children naively is quadratic; that case wants small-to-large, which is a different pattern.',
            'Do not try to answer "distance from u to every node" with this one array. Subtree sums are downward. Distances that climb toward the parent are the rerooting pass.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(N)',
          pseudocode: `function dfs(u, p):
    size[u] = 1
    for v in adj[u]:
        if v == p: continue
        dfs(v, u)
        size[u] += size[v]
dfs(root, -1)`,
          cpp: `void dfsSize(int u, int p, const vector<vector<int>>& g, vector<int>& sz) {
    sz[u] = 1;
    for (int v : g[u]) if (v != p) {
        dfsSize(v, u, g, sz);
        sz[u] += sz[v];
    }
}`,
          python: `def dfs_size(u: int, p: int, g: list[list[int]], sz: list[int]) -> None:
    sz[u] = 1
    for v in g[u]:
        if v != p:
            dfs_size(v, u, g, sz)
            sz[u] += sz[v]`,
        },
        questions: [
          {
            question: 'Subtree sizes, subtree sums, and height of every subtree',
            idea: 'One postorder DFS. Height is 1 + max over children, with a leaf at 0 or 1 according to the statement. Store the parent so the second pass can walk up.',
          },
          {
            question: 'Count nodes at distance K inside the subtree, or a small DP on subtrees',
            idea: 'If K is small, each node returns a vector of size K+1. Merging is O(K) per edge if you only extend by one level, or O(K²) per node if you convolve children. Watch the K² case on a star.',
          },
          {
            question: 'Sum of distances from the root only',
            idea: 'You do not need rerooting. size and a downward sum of distances from the root are one DFS. Rerooting starts when every node wants that sum.',
          },
        ],
      },
      {
        title: 'Invertible rerooting (sum of distances)',
        whatItIs: [
          'Let down[u] be the sum of distances from u to nodes in its subtree, and size[u] the subtree size. Both come from the first DFS. Let total[root] = down[root], since the root’s subtree is the whole tree. When the root moves from parent u to child v, every node in v’s subtree gets one edge closer and every node outside gets one edge farther. So total[v] = total[u] − size[v] + (N − size[v]). The first term removes one from each node in the subtree; the second adds one to each node outside it.',
          'That formula is invertible: the child’s contribution can be subtracted and the outside contribution added, with no need to revisit the child’s siblings one by one. Any DP with that kind of closed form reroots in a second O(N) DFS.',
        ],
        bruteForce: {
          title: 'DFS from every possible root',
          explanation: [
            'For each candidate root r, run a DFS that sums depths of all nodes. N roots times Θ(N) work is Θ(N²). The answers are correct and are the ground truth for testing the reroot formula on trees up to a few thousand nodes.',
            'There is no hidden log here. The quadratic is structural: each pair of nodes contributes 1 to the distance sum of every root on the path, but the fresh DFS does not share those pairs across roots.',
            'Memory per DFS is the stack, O(N).',
          ],
          timeComplexity: 'O(N²)',
          spaceComplexity: 'O(N)',
          pseudocode: `for each root r:
    total[r] = sum of depths of all nodes in a DFS rooted at r`,
          cpp: `long long sumDepth(int u, int p, int d, const vector<vector<int>>& g) {
    long long s = d;
    for (int v : g[u]) if (v != p) s += sumDepth(v, u, d + 1, g);
    return s;
}`,
          python: `def sum_depth(u: int, p: int, d: int, g: list[list[int]]) -> int:
    s = d
    for v in g[u]:
        if v != p:
            s += sum_depth(v, u, d + 1, g)
    return s`,
        },
        improved: {
          title: 'Two DFS passes and the move-the-root formula',
          explanation: [
            'First DFS, rooted at 1: compute size[u] and down[u] = sum over children v of (down[v] + size[v]). down[u] is the sum of distances from u to nodes in its subtree, not to the rest of the tree. Set ans[1] = down[1].',
            'Second DFS: when moving from u to child v, ans[v] = ans[u] + N − 2·size[v]. Then recurse to v. The algebra is the sentence above: minus size[v] for moving closer to the subtree, plus N − size[v] for moving farther from everyone else, which simplifies to +N − 2·size[v]. Each edge is processed once in this pass.',
            'Time O(N), memory O(N). The formula assumes every edge has length 1. For edge weights, size[v] is replaced by the sum of weights into the subtree, and the "one edge" change becomes the weight of the edge (u, v) multiplied by the two side sizes. If the value you are rerooting is a minimum rather than a sum, it is not invertible this way; use prefix-suffix rerooting.',
          ],
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(N)',
          pseudocode: `function dfs1(u, p):
    size[u] = 1
    down[u] = 0
    for v in adj[u]:
        if v == p: continue
        dfs1(v, u)
        size[u] += size[v]
        down[u] += down[v] + size[v]

function dfs2(u, p):
    for v in adj[u]:
        if v == p: continue
        ans[v] = ans[u] + N - 2 * size[v]
        dfs2(v, u)

dfs1(1, -1)
ans[1] = down[1]
dfs2(1, -1)`,
          cpp: `void rerootDistances(const vector<vector<int>>& g, vector<long long>& ans) {
    int n = (int)g.size();
    vector<int> sz(n, 0);
    vector<long long> down(n, 0);
    function<void(int,int)> dfs1 = [&](int u, int p) {
        sz[u] = 1;
        for (int v : g[u]) if (v != p) {
            dfs1(v, u);
            sz[u] += sz[v];
            down[u] += down[v] + sz[v];
        }
    };
    function<void(int,int)> dfs2 = [&](int u, int p) {
        for (int v : g[u]) if (v != p) {
            ans[v] = ans[u] + n - 2LL * sz[v];
            dfs2(v, u);
        }
    };
    dfs1(0, -1);          // 0-based tree
    ans[0] = down[0];
    dfs2(0, -1);
}`,
          python: `def reroot_distances(g: list[list[int]]) -> list[int]:
    n = len(g)
    sz = [0] * n
    down = [0] * n
    ans = [0] * n
    def dfs1(u: int, p: int) -> None:
        sz[u] = 1
        for v in g[u]:
            if v != p:
                dfs1(v, u)
                sz[u] += sz[v]
                down[u] += down[v] + sz[v]
    def dfs2(u: int, p: int) -> None:
        for v in g[u]:
            if v != p:
                ans[v] = ans[u] + n - 2 * sz[v]
                dfs2(v, u)
    dfs1(0, -1)
    ans[0] = down[0]
    dfs2(0, -1)
    return ans`,
        },
        questions: [
          {
            question: 'Sum of distances from every node to all others',
            idea: 'The two-pass formula ans[v] = ans[u] + N − 2·size[v]. Edge weights multiply the two side sizes by the edge weight instead of by 1.',
          },
          {
            question: 'Reroot a subtree-sum or a count that adds cleanly across children',
            idea: 'If removing a child is subtraction, reroot by subtraction plus the outside contribution. Write the one-edge move in words before coding it.',
          },
          {
            question: 'Maximum height of the tree when rooted at every node',
            idea: 'Height is a max, which is not invertible by subtraction if several children share the same height. Switch to the prefix-suffix version.',
          },
        ],
      },
      {
        title: 'Non-invertible rerooting with prefix and suffix combines',
        whatItIs: [
          'Suppose the value at a node is the maximum of (edge contribution + value of child) over children, or a product modulo a prime, or any combine that you cannot undo from the total. You can still exclude one child. For each node, compute prefix[i] as the combine of children 0..i−1 and suffix[i] as the combine of children i+1..end. The combine of everyone except child i is combine(prefix[i], suffix[i]). That excluded value, combined with what came from the parent, is what you pass down to child i.',
          'Building prefix and suffix is linear in the number of children. Summed over the tree that is O(N). The second DFS passes the "all except this child, plus the parent side" value into the child. This is the general reroot template; invertible formulas are just the special case where the exclude step is a subtraction.',
        ],
        bruteForce: {
          title: 'Recompute the combine while skipping one child',
          explanation: [
            'From each node, for each child, loop over all other children and recompute the max or the product. A node with d children spends O(d²). Sum of d² over the tree is O(N²) on a star, where one node has N−1 children. The answers are correct. The prefix-suffix tables exist to turn that d² into d.',
            'Running a full DFS from every root is the other brute force and is also O(N²). Use it as a checker on random trees of size ≤ 2000.',
            'Memory is O(N) if you only store answers.',
          ],
          timeComplexity: 'O(N²) on a star if every exclusion rescans the sibling list',
          spaceComplexity: 'O(N)',
          pseudocode: `for each node u:
    for each child v:
        val = identity
        for each child w of u:
            if w != v: val = combine(val, contrib(w))
        pass val down to v`,
          cpp: `// Conceptual brute force at one node: O(d^2) exclusions.
int excludeRescan(const vector<int>& childVal, int skip) {
    int acc = 0; // identity for max-of-nonnegative; change for the real combine
    for (int i = 0; i < (int)childVal.size(); ++i)
        if (i != skip) acc = max(acc, childVal[i]);
    return acc;
}`,
          python: `def exclude_rescan(child_val: list[int], skip: int) -> int:
    acc = 0
    for i, v in enumerate(child_val):
        if i != skip:
            acc = max(acc, v)
    return acc`,
        },
        improved: {
          title: 'Prefix and suffix arrays at each node',
          explanation: [
            'At node u, list the children in a vector. Let contrib[i] be the value child i sends upward (for height, 1 + height[child]). Build pref[0] = identity and pref[i+1] = combine(pref[i], contrib[i]). Build suff from the right the same way. Excluding child i costs combine(pref[i], suff[i+1]), which is O(1) for max, sum, XOR, or product.',
            'The downward value sent to child i is combine(excluded siblings, value coming from the parent side). The child then treats that as one extra "virtual child" when it builds its own answer. Implement this either by a second DFS that receives up[v], or by writing the answer at v as combine(downWithoutParent, up). Both are O(N) if combine is O(1).',
            'Identity matters. For max height, the identity is −infinity or 0 depending on whether a missing child contributes. For product modulo MOD, the identity is 1, and exclusion uses modular inverses only if you insisted on dividing; prefix and suffix avoid the inverse, which matters when values can be 0. Memory is O(N) if you compute prefix and suffix on the fly per node and discard them, not O(N²).',
          ],
          timeComplexity: 'O(N) when combine is O(1)',
          spaceComplexity: 'O(N)',
          pseudocode: `function dfs(u, p, up):
    kids = children of u except p
    m = number of kids
    pref[0] = identity
    for i = 0 to m - 1:
        pref[i + 1] = combine(pref[i], contrib(kids[i]))
    suff[m] = identity
    for i = m - 1 down to 0:
        suff[i] = combine(contrib(kids[i]), suff[i + 1])
    ans[u] = combine(pref[m], up)
    for i = 0 to m - 1:
        without = combine(pref[i], suff[i + 1])
        dfs(kids[i], u, combine(without, up) shifted by the edge)`,
          cpp: `int excludeChild(const vector<int>& contrib, int skip) {
    int pref = 0, suff = 0; // identity for max(0, ...)
    for (int i = 0; i < skip; ++i) pref = max(pref, contrib[i]);
    for (int i = skip + 1; i < (int)contrib.size(); ++i) suff = max(suff, contrib[i]);
    return max(pref, suff);
}
// Call this once per node after contrib[] is known. Sum of lengths over nodes is O(N).`,
          python: `def exclude_child(contrib: list[int], skip: int) -> int:
    pref = 0
    for v in contrib[:skip]:
        pref = max(pref, v)
    suff = 0
    for v in contrib[skip + 1:]:
        suff = max(suff, v)
    return max(pref, suff)`,
        },
        questions: [
          {
            question: 'For every root, the height of the tree, or the maximum downward path',
            idea: 'Max is not invertible. Prefix and suffix maxima of (1 + child height) give each child the best of the other children. Combine that with the upward height from the parent.',
          },
          {
            question: 'Ways to paint a tree modulo a prime, rerooted at every node',
            idea: 'Product of children is invertible only when no factor is zero. Prefix and suffix products still work when a factor is zero, and they avoid modular inverses.',
          },
          {
            question: 'DP on trees where each node’s state is a small constant',
            idea: 'If the state is a pair or a triple of numbers and combine is O(1), rerooting stays linear. If the state is a knapsack of size N, combining children is the O(N²) tree knapsack, and rerooting needs a separate argument.',
          },
        ],
      },
    ],
  },

  'pattern-bfs-shortest-state': {
    whatIsPattern: [
      'Breadth-first search computes distances in an unweighted graph, or in a graph whose edges all have the same positive cost. The queue processes nodes in order of increasing distance from the source. The first time you reach a node, that path is a shortest path. Later arrivals are worse or equal and, in the standard 0-cost-free version, can be ignored.',
      '0-1 BFS is the same idea when every edge costs 0 or 1. A normal queue would process a later 0-cost edge too late or a 1-cost edge too early. A deque fixes the order: push a 0-cost step to the front and a 1-cost step to the back. The deque stays sorted by distance, and each node is settled once if you skip a node that was already popped with a finalized distance. Time stays O(V + E).',
      'Multi-source BFS and state-space BFS are modeling, not new queues. Multi-source pushes every source with distance 0 before the loop, which is "distance to the nearest source." State-space builds a graph whose vertex is (cell, keys) or (node, parity) and runs ordinary BFS on that graph. If you cannot name the state and the edges between states, you are not ready to code the queue.',
    ],
    subpatterns: [
      {
        title: 'Ordinary BFS for unweighted shortest paths',
        whatItIs: [
          'Push the source with distance 0 and mark it visited when you push, not when you pop. Pop a node, and for each neighbor that has not been pushed, set its distance to dist[u] + 1 and push it. Marking on push prevents the same node from entering the queue many times. Because every edge has length 1, the queue is non-decreasing in distance, so the first visit is final.',
          'On a grid the neighbors are the four (or eight) cells inside the bounds. On a general graph they are the adjacency list. Reconstruct the path by storing parent[v] = u when you first push v, then walk parents back to the source and reverse.',
        ],
        bruteForce: {
          title: 'DFS with backtracking, or try every path',
          explanation: [
            'A DFS that tracks the current depth, updates a best distance when it reaches the target, and unmarks the node on the way back will eventually consider every simple path. The shortest one is among them, so the answer is correct. The number of simple paths can be exponential. Even on a grid with open cells, backtracking is far slower than BFS and can overflow the stack.',
            'Running Dijkstra with a heap on an unweighted graph is also correct and O((V + E) log V). It is a fine brute force relative to BFS: same answers, an unnecessary log. Use it if the graph might later gain weights. Do not use it as a reason to skip learning the queue invariant.',
            'Memory of backtracking is the recursion and the visited marks. Memory of BFS is the queue, which can hold O(V) nodes, plus the distance array.',
          ],
          timeComplexity: 'Exponential for backtracking over simple paths; O((V + E) log V) for Dijkstra used as a substitute',
          spaceComplexity: 'O(V)',
          pseudocode: `best = infinity
function dfs(u, depth):
    if u == target: best = min(best, depth)
    for v in adj[u]:
        if not used[v]:
            used[v] = true
            dfs(v, depth + 1)
            used[v] = false`,
          cpp: `void dfsPaths(int u, int target, int depth, const vector<vector<int>>& g,
               vector<char>& used, int& best) {
    if (u == target) best = min(best, depth);
    for (int v : g[u]) if (!used[v]) {
        used[v] = 1;
        dfsPaths(v, target, depth + 1, g, used, best);
        used[v] = 0;
    }
}`,
          python: `def dfs_paths(u, target, depth, g, used, best):
    if u == target:
        best[0] = min(best[0], depth)
    for v in g[u]:
        if not used[v]:
            used[v] = True
            dfs_paths(v, target, depth + 1, g, used, best)
            used[v] = False`,
        },
        improved: {
          title: 'Queue, mark on push, first visit wins',
          explanation: [
            'Initialize dist to −1. Set dist[source] = 0, push source. While the queue is not empty, pop u. For each neighbor v with dist[v] == −1, set dist[v] = dist[u] + 1 and push v. −1 both means "unvisited" and "distance unknown," so you do not need a separate visited array. The invariant: when u is popped, every node closer to the source has already been popped, so dist[u] is final.',
            'Each node is pushed at most once and each edge is examined at most once (or twice in an undirected graph if you scan both directions). Time is O(V + E). Memory is O(V) for dist and the queue. On a grid, V is R·C and E is about 4RC.',
            'If you mark visited on pop instead of on push, a node can sit in the queue many times. The distances can still be correct if you ignore worse ones, but the complexity becomes O(E) only in the careful version; the sloppy version degrades toward the number of walks. Mark on push for unit weights.',
          ],
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          pseudocode: `dist = array of -1
dist[source] = 0
q = queue containing source
while q not empty:
    u = q.pop()
    for v in adj[u]:
        if dist[v] != -1: continue
        dist[v] = dist[u] + 1
        q.push(v)`,
          cpp: `vector<int> bfs(const vector<vector<int>>& g, int source) {
    int n = (int)g.size();
    vector<int> dist(n, -1);
    queue<int> q;
    dist[source] = 0;
    q.push(source);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
    return dist;
}`,
          python: `from collections import deque

def bfs(g: list[list[int]], source: int) -> list[int]:
    dist = [-1] * len(g)
    dist[source] = 0
    q = deque([source])
    while q:
        u = q.popleft()
        for v in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
        },
        questions: [
          {
            question: 'Shortest path in an unweighted graph or a maze with four directions',
            idea: 'BFS, mark on push. If you also need one shortest path, store parents and stop when you first reach the target; that distance is already optimal.',
          },
          {
            question: 'Minimum knight moves, or minimum dice rolls on a snake-and-ladder board',
            idea: 'The graph is implicit. A state is a cell, and the edges are the legal jumps. Build them as you pop, or prebuild the adjacency. Do not BFS the geometric coordinates if the rules are board rules.',
          },
          {
            question: 'Connected components, as the degenerate case',
            idea: 'BFS or DFS both label a component. Distance is irrelevant. Do not reach for 0-1 BFS or Dijkstra to paint components.',
          },
        ],
      },
      {
        title: '0-1 BFS',
        whatItIs: [
          'Every edge weight is 0 or 1. Distances are still integers, and a shortest-path order can be maintained with a deque. When you relax an edge of weight w to a neighbor whose distance improves, push the neighbor to the front if w is 0 and to the back if w is 1. A 0-cost edge stays in the current distance layer. A 1-cost edge starts the next layer.',
          'This is Dijkstra specialized to two weights, and it is linear. The moment a weight of 2 or more appears, the deque invariant dies and you need a real heap. Do not "scale" arbitrary weights into this structure.',
        ],
        bruteForce: {
          title: 'Dijkstra with a binary heap',
          explanation: [
            'Put (distance, node) in a min-heap. Pop the smallest distance, skip it if you have already settled the node, and relax edges. With non-negative weights this computes shortest paths. On 0-1 weights it is correct and O((V + E) log V) because every relaxation may push the heap.',
            'The log is the only thing 0-1 BFS removes. If the graph has a million edges and the limit is tight, the difference matters. If the graph is small, Dijkstra is an acceptable solution and is harder to bug.',
            'A deque used incorrectly, pushing every edge to the back, is ordinary BFS and is wrong when a 0-edge should be explored before pending 1-edges. That bug produces distances that are too large.',
          ],
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V + E)',
          pseudocode: `heap = {(0, source)}
dist[source] = 0
while heap not empty:
    d, u = pop minimum
    if d != dist[u]: continue
    for (v, w) in adj[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            push (dist[v], v)`,
          cpp: `vector<int> dijkstra01(const vector<vector<pair<int,int>>>& g, int source) {
    int n = (int)g.size();
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[source] = 0;
    pq.push({0, source});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != dist[u]) continue;
        for (auto [v, w] : g[u]) if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            pq.push({dist[v], v});
        }
    }
    return dist;
}`,
          python: `import heapq

def dijkstra_01(g: list[list[tuple[int, int]]], source: int) -> list[int]:
    dist = [10**18] * len(g)
    dist[source] = 0
    pq = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d != dist[u]:
            continue
        for v, w in g[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
        },
        improved: {
          title: 'Deque: weight 0 to the front, weight 1 to the back',
          explanation: [
            'dist starts at infinity, dist[source] = 0, deque holds source. Pop u from the front. If you record a settled flag, skip u when it was already settled; otherwise allow a later improvement only if you re-push, which is safe but easier to get wrong. The simple correct version: when relaxing v, if dist[u] + w < dist[v], update dist[v] and push_front if w == 0 else push_back.',
            'Why the order holds: every node currently in the deque has distance d or d+1, the front block is distance d, and a 0-edge from a distance-d node produces another distance-d node which belongs at the front. A 1-edge produces d+1, which belongs behind the remaining d nodes. No distance d+2 is created until the d+1 layer starts emitting.',
            'Each successful relaxation pushes once if you also skip non-improving edges and settle on first pop after the invariant is in place. In the implementation below a node may be pushed more than once if a better distance is found, but with 0-1 weights a node is improved at most a couple of times when written carefully. The usual contest bound people rely on is O(V + E) with the "push only if improved, and weights are only 0 and 1" deque. Memory O(V).',
          ],
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          pseudocode: `dist[source] = 0
dq = deque containing source
while dq not empty:
    u = dq.pop_front()
    for (v, w) in adj[u]:          # w is 0 or 1
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            if w == 0: dq.push_front(v)
            else: dq.push_back(v)`,
          cpp: `vector<int> zeroOneBfs(const vector<vector<pair<int,int>>>& g, int source) {
    int n = (int)g.size();
    vector<int> dist(n, INT_MAX);
    deque<int> dq;
    dist[source] = 0;
    dq.push_back(source);
    while (!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for (auto [v, w] : g[u]) if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            if (w == 0) dq.push_front(v);
            else dq.push_back(v);
        }
    }
    return dist;
}`,
          python: `from collections import deque

def zero_one_bfs(g: list[list[tuple[int, int]]], source: int) -> list[int]:
    dist = [10**18] * len(g)
    dist[source] = 0
    dq = deque([source])
    while dq:
        u = dq.popleft()
        for v, w in g[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist`,
        },
        questions: [
          {
            question: 'Minimum cost path where each move costs 0 or 1, such as flipping a cell or walking a free edge',
            idea: 'Model the costly action as weight 1 and the free action as weight 0. Deque BFS. If any action costs 2 or more, stop and use Dijkstra.',
          },
          {
            question: 'Minimum edges to reverse so a path from s to t exists',
            idea: 'An original edge has weight 0 if you keep its direction, and you add the reverse edge with weight 1. Shortest path in that 0-1 graph is the minimum reversals.',
          },
          {
            question: '0-1 knapsack is not 0-1 BFS',
            idea: 'The name collision traps people. 0-1 BFS is a graph distance. Knapsack is DP. Do not put DP states in a deque unless you have actually built a 0-1 graph.',
          },
        ],
      },
      {
        title: 'Multi-source BFS and extra state',
        whatItIs: [
          'Multi-source: push every source into the queue with distance 0 before the loop. The BFS then computes, for every cell, the distance to the nearest source. It is one BFS, not one BFS per source. The sources compete in the same queue, and the first one to reach a cell is the nearest because of the unit-weight order.',
          'Extra state: the thing you are searching is not the cell alone. "Shortest path that may visit each cell, collecting up to K keys" has vertices (r, c, mask). "Alternating edge colors" has vertices (node, lastColor). The queue holds the full state. The graph is never built explicitly if you generate the outgoing states when you pop. Visited must be keyed by the full state, or a 0-cost loop in the state graph will spin forever.',
        ],
        bruteForce: {
          title: 'One BFS per source, or one BFS per subset you forgot to encode',
          explanation: [
            'For nearest-source distances, running BFS from each source and taking the min over sources is correct. S sources cost O(S(V + E)). When every cell can be a source, that is quadratic in the grid size. Multi-source BFS does the same min in one O(V + E) pass because the min is exactly what the shared queue computes.',
            'For a problem with keys, searching only the cells and keeping the keys in a side variable that is not part of visited is the bug-shaped brute force: you either re-expand the same cell forever or you mark the cell visited too early and refuse to come back with a better key set. The exponential correct brute force is BFS on the explicit state graph. It is exponential in the number of keys because the mask has 2^K values, and that is often acceptable for K ≤ 10. The unacceptable version is to enumerate paths.',
            'Memory of per-source BFS is O(V). Memory of the state BFS is O(V · number of states per cell).',
          ],
          timeComplexity: 'O(S(V + E)) for a BFS per source',
          spaceComplexity: 'O(V)',
          pseudocode: `for each source s:
    run BFS from s
    for each node u:
        best[u] = min(best[u], dist_s[u])`,
          cpp: `vector<int> nearestByRepeating(const vector<vector<int>>& g, const vector<int>& sources) {
    int n = (int)g.size();
    vector<int> best(n, INT_MAX);
    for (int s : sources) {
        auto dist = bfs(g, s); // ordinary BFS from the previous sub-pattern
        for (int u = 0; u < n; ++u) if (dist[u] != -1) best[u] = min(best[u], dist[u]);
    }
    return best;
}`,
          python: `def nearest_by_repeating(g, sources):
    best = [10**18] * len(g)
    for s in sources:
        dist = bfs(g, s)
        for u, d in enumerate(dist):
            if d != -1:
                best[u] = min(best[u], d)
    return best`,
        },
        improved: {
          title: 'One queue seeded with every source, or one queue of states',
          explanation: [
            'Nearest source: set dist[s] = 0 and push every source, then run the normal BFS loop. Do not reset dist between sources. A cell claimed by the first source that reaches it is optimal. Time O(V + E), memory O(V). If a source is blocked or duplicated, pushing it twice is harmless if dist is already 0.',
            'State BFS: dist is a map, or a vector sized N shifted by the mask bits: index = node | (mask << logN) only when N is a power of two; the safer layout is vector of size N * (1<<K). Push (startNode, 0, distance 0). From a popped state, generate neighbors, update the mask if this node grants a key, and push when the new (node, mask) is unseen. The first time you pop the target with any mask that satisfies the goal, the distance is shortest.',
            'Time and memory are proportional to the number of reachable states times the branching. For a grid with K keys that is O(RC · 2^K). If that product exceeds about 10⁷, the model is too big for BFS and you need a smaller state or a different algorithm. Naming the state out loud is the design step that prevents that surprise.',
          ],
          timeComplexity: 'O(V + E) multi-source; O(V · S · B) for S states per vertex and branching B',
          spaceComplexity: 'O(V · S)',
          pseudocode: `dist = array of -1
q = empty
for s in sources:
    dist[s] = 0
    q.push(s)
while q not empty:
    u = q.pop()
    for v in adj[u]:
        if dist[v] != -1: continue
        dist[v] = dist[u] + 1
        q.push(v)

# state version
q.push(start, mask=0)
seen[start][0] = true
while q not empty:
    u, mask = q.pop()
    for v in moves(u, mask):
        mask2 = mask or keyAt(v)
        if not seen[v][mask2]:
            seen[v][mask2] = true
            q.push(v, mask2)`,
          cpp: `vector<int> multiSource(const vector<vector<int>>& g, const vector<int>& sources) {
    int n = (int)g.size();
    vector<int> dist(n, -1);
    queue<int> q;
    for (int s : sources) if (dist[s] == -1) {
        dist[s] = 0;
        q.push(s);
    }
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
    return dist;
}`,
          python: `from collections import deque

def multi_source(g: list[list[int]], sources: list[int]) -> list[int]:
    dist = [-1] * len(g)
    q = deque()
    for s in sources:
        if dist[s] == -1:
            dist[s] = 0
            q.append(s)
    while q:
        u = q.popleft()
        for v in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
        },
        questions: [
          {
            question: 'Distance to the nearest 0 in a binary matrix, or nearest exit',
            idea: 'Every 0 (or every exit) is a source with distance 0. One BFS fills the grid. A BFS from each 0 is the quadratic version.',
          },
          {
            question: 'Shortest path collecting keys, or visiting a cell with a bitmask of picked items',
            idea: 'State is (position, mask). Visited is a matrix of masks, not a matrix of cells. The first time the target is dequeued with a satisfying mask, stop.',
          },
          {
            question: 'Shortest path in a graph with a parity or fuel constraint',
            idea: 'Add the constraint to the state: (node, steps mod 2) or (node, fuel left). If fuel is large, this state is too big and the problem is probably Dijkstra on a smaller model.',
          },
        ],
      },
    ],
  },
};
