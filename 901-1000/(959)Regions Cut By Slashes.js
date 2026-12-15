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

var regionsBySlashes = function(grid) {
  const N = grid.length;
  const dsu = new DisjointSetUnion(4 * N * N);
  let res = 4 * N * N;

  const merge = (a, b) => {
    if (dsu.union(a, b)) {
      res--;
    }
  };

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const root = (4 * N * i) + (4 * j);
      const char = grid[i][j];

      if (char === '/') {
        merge(root + 0, root + 1);
        merge(root + 2, root + 3);
      } else if (char === '\\') {
        merge(root + 0, root + 2);
        merge(root + 1, root + 3);
      } else {
        merge(root + 0, root + 1);
        merge(root + 1, root + 2);
        merge(root + 2, root + 3);
      }

      if (i - 1 >= 0) {
        merge(root + 0, root - (4 * N) + 3);
      }

      if (i + 1 < N) {
        merge(root + 3, root + (4 * N) + 0);
      }

      if (j - 1 >= 0) {
        merge(root + 1, root - 4 + 2);
      }

      if (j + 1 < N) {
        merge(root + 2, root + 4 + 1);
      }
    }
  }

  return res;
};

// time:  O(n^2logn)
// space: O(n^2)

// [' /', '/ ']
// [' /', '  ']
// ['/\\', '\\/']