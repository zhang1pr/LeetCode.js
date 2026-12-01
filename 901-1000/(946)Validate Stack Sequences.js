/**
 * @param {number[]} pushed
 * @param {number[]} popped
 * @return {boolean}
 */
var validateStackSequences = function(pushed, popped) {
  const stack = [];
  let pointer = 0;

  for (const val of pushed) {
    stack.push(val);

    while (stack.length > 0 && stack[stack.length - 1] == popped[pointer]) {
      stack.pop();
      pointer++;
    }
  }

  return stack.length == 0;  
};

// time:  O(n)
// space: O(1)

// [1, 2, 3, 4, 5], [4, 5, 3, 2, 1]
// [1, 2, 3, 4, 5], [4, 3, 5, 1, 2]