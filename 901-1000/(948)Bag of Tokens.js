/**
 * @param {number[]} tokens
 * @param {number} power
 * @return {number}
 */
var bagOfTokensScore = function(tokens, power) {
  tokens.sort((a, b) => a - b);
  let res = 0, points = 0, left = 0, right = tokens.length - 1;
  
  while (left <= right) {
    if (power >= tokens[left]) {
      power -= tokens[left];
      points++;
      res = Math.max(res, points);
      left++;
    } else if (points > 0) {
      points--;
      power += tokens[right];
      right--;
    } else {
      break;
    }
  }
  
  return res;
};

// time:  O(nlogn)
// space: O(n)

// [100], 50
// [200, 100], 150
// [100, 200, 300, 400], 200