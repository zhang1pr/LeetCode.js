class DisjointSetUnion {
  constructor(N) {
    this.par = [...Array(N)].map((_, idx) => idx);
    this.rank = Array(N).fill(0);
    this.sz = Array(N).fill(1);
  }

  find(x) {
    if (this.par[x] != x) {
      this.par[x] = this.find(this.par[x]);
    }

    return this.par[x];
  }

  union(x, y) {
    let xr = this.find(x), yr = this.find(y);

    if (xr == yr) return false;
    if (this.rank[xr] < this.rank[yr]) [xr, yr] = [yr, xr];
    if (this.rank[xr] == this.rank[yr]) this.rank[xr]++;

    this.par[yr] = xr;
    this.sz[xr] += this.sz[yr];

    return true;
  }

  size(x) {
    return this.sz[this.find(x)];
  }

  areInSameSet(x, y) {
    return this.find(x) == this.find(y);
  }
}

/**
 * @param {number[][]} stones
 * @return {number}
 */
var removeStones = function(stones) {
  const rowMap = new Map();
  const colMap = new Map();
  let nextId = 0;

  for (const [r, c] of stones) {
    if (!rowMap.has(r)) {
      rowMap.set(r, nextId++);
    }
    
    if (!colMap.has(c)) {
      colMap.set(c, nextId++);
    }
  }

  const dsu = new DisjointSetUnion(nextId);

  for (const [r, c] of stones) {
    dsu.union(rowMap.get(r), colMap.get(c));
  }

  const roots = new Set();
  for (let id = 0; id < nextId; id++) {
    roots.add(dsu.find(id));
  }

  return stones.length - roots.size;
};

// time:  O(nlogn)
// space: O(n)

// [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]
// [[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]