/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canReorderDoubled = function(arr) {
  const count = new Map();
  for (const x of arr) {
    count.set(x, (count.get(x) || 0) + 1);
  }

  arr.sort((a, b) => Math.abs(a) - Math.abs(b));

  for (const x of arr) {
    if (count.get(x) === 0) continue;
    if ((count.get(2 * x) || 0) <= 0) return false;

    count.set(x, count.get(x) - 1);
    count.set(2 * x, count.get(2 * x) - 1);
  }

  return true;
};

// time:  O(nlogn)
// space: O(n)

// [3, 1, 3, 6]
// [2, 1, 2, 6]
// [4, -2, 2, -4]