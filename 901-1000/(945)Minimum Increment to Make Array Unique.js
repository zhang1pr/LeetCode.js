/**
 * @param {number[]} nums
 * @return {number}
 */
var minIncrementForUnique = function(nums) {
  nums.sort((a, b) => a - b);
  let res = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i - 1] >= nums[i]) {
      let increment = nums[i - 1] - nums[i] + 1;
      nums[i] += increment;
      res += increment;
    }
  }

  return res;
};

// time:  O(n)
// space: O(1)

// [1, 2, 2]
// [3, 2, 1, 2, 1, 7]