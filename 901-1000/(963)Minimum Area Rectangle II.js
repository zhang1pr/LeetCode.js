/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaFreeRect = function(points) {
  const N = points.length;
  const seen = new Map();

  for (let i = 0; i < N; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < N; j++) {
      const [x2, y2] = points[j];

      const cx = x1 + x2;
      const cy = y1 + y2;
      const dx = x1 - x2;
      const dy = y1 - y2;
      const d2 = dx * dx + dy * dy;

      const key = d2 + ',' + cx + ',' + cy;
      if (!seen.has(key)) {
        seen.set(key, []);
      }
      seen.get(key).push([x1, y1, cx, cy]);
    }
  }

  let ans = Infinity;

  for (const candidates of seen.values()) {
    const clen = candidates.length;
    
    for (let i = 0; i < clen; i++) {
      const [px, py, cx, cy] = candidates[i];

      for (let j = i + 1; j < clen; j++) {
        const [qx, qy] = candidates[j];
        const q2x = cx - qx;
        const q2y = cy - qy;

        const distPQ = Math.hypot(px - qx, py - qy);
        const distPQ2 = Math.hypot(px - q2x, py - q2y);
        const area = distPQ * distPQ2;

        if (area < ans) {
          ans = area;
        }
      }
    }
  }

  return ans < Infinity ? ans : 0;
};

// time:  O(n^2logn)
// space: O(n)

// [[0, 1], [2, 1], [1, 1], [1, 0], [2, 0]]
// [[0, 3], [1, 2], [3, 1], [1, 3], [2, 1]]