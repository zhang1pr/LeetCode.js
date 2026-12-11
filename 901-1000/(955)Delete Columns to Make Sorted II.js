/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function(strs) {
  let res = 0;
  const n = strs.length;
  const m = strs[0].length;
  const sorted = Array(n).fill(false);

  for (let j = 0; j < m; j++) {
    let i;
    
    for (i = 0; i < n - 1; i++) {
      if (!sorted[i] && strs[i][j] > strs[i + 1][j]) {
        res++;
        break;
      }
    }
    
    if (i < n - 1) {
      continue;
    }

    for (i = 0; i < n - 1; i++) {
      if (strs[i][j] < strs[i + 1][j]) {
        sorted[i] = true;
      }
    }
  }

  return res;  
};

// time:  O(mn)
// space: O(n)

// ['ca', 'bb', 'ac']
// ['xc', 'yb', 'za']
// ['zyx', 'wvu', 'tsr']