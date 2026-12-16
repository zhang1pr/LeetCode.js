/**
 * @param {number[]} nums
 * @return {number}
 */
var repeatedNTimes = function(nums) {
  const set = new Set();

  for (const x of nums) {
    if (set.has(x)) {
      return x;
    }
    
    set.add(x);
  }

  return -1;
};

// time:  O(n)
// space: O(n)

// [1, 2, 3, 3]
// [2, 1, 2, 5, 3, 2]
// [5, 1, 5, 2, 5, 3, 5, 4]