/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function(strs) {
  let res = 0;

  for (let col = 0; col < strs.length; col++) {
    for (let row = 1; row < strs[0].length; row++) {
      if (strs[row][col] < strs[row - 1][col]) {
        res++;
        break;
      }
    }
  }

  return res;
};

// time:  O(mn)
// space: O(1)

// ['a', 'b']
// ['cba', 'daf', 'ghi']
// ['zyx', 'wvu', 'tsr']