/**
 * @param {number[]} rods
 * @return {number}
 */
var tallestBillboard = function(rods) {
  const dp = new Map();
  dp.set(0, 0);

  for (const x of rods) {
    const cur = new Map(dp);

    for (const [d, val] of cur) {
      dp.set(d + x, Math.max(dp.get(d + x) ?? 0, val));

      const diff = Math.abs(d - x);
      dp.set(diff, Math.max(dp.get(diff) ?? 0, val + Math.min(d, x)));
    }
  }

  return dp.get(0) ?? 0;
};

// time:  O(min(sn/2), n*(3^n/2)))
// space: O(min(s/2), 3^n/2))

// [1, 2]
// [1, 2, 3, 6]
// [1, 2, 3, 4, 5, 6]