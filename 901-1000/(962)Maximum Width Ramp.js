/**
 * @param {number[]} nums
 * @return {number}
 */
var maxWidthRamp = function(nums) {
  const N = nums.length;
  const stack = [];

  for (let i = 0; i < N; i++) {
    if (stack.length == 0 || nums[stack[stack.length - 1]] > nums[i]) {
      stack.push(i);
    }
  }

  let maxWidth = 0;

  for (let j = N - 1; j >= 0; j--) {
    while (stack.length > 0 && nums[stack[stack.length - 1]] <= nums[j]) {
      const topIndex = stack[stack.length - 1];
      maxWidth = Math.max(maxWidth, j - topIndex);
      stack.pop();
    }
  }

  return maxWidth;
};

// time:  O(n)
// space: O(n)

// [6, 0, 8, 2, 1, 5]
// [9, 8, 1, 0, 1, 9, 4, 0, 4, 1]
