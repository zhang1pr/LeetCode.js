/**
 * @param {string[]} strs
 * @return {number}
 */
var minDeletionSize = function(strs) {
  if (strs.length == 0) {
    return 0;
  }

  const len = strs[0].length;
  const dp = Array(len).fill(1);

  for (let i = len - 2; i >= 0; i--) {
    for (let j = i + 1; j < len; j++) {
      let isValid = true;

      for (const row of strs) {
        if (row[i] > row[j]) {
          isValid = false;
          break;
        }
      }

      if (isValid) {
        dp[i] = Math.max(dp[i], 1 + dp[j]);
      }
    }
  }

  let kept = 0;
  for (const x of dp) {
    kept = Math.max(kept, x);
  }

  return len - kept;
};

// time:  O(n*m^2)
// space: O(m)

// ['edcba']
// ['babca', 'bbazb'];
// ['ghi', 'def', 'abc']