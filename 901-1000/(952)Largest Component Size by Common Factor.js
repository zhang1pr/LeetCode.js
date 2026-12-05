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
 * @param {number[]} nums
 * @return {number}
 */
var largestComponentSize = function(nums) {
  const N = nums.length;
  const maxVal = Math.max(...nums);
  const spf = sieve(maxVal + 1);
  const dsu = new DisjointSetUnion(N + 1);
  const mp = new Map();

  for (let i = 0; i < N; i++) {
    for (const p of getPrimes(nums[i], spf)) {
      if (mp.has(p)) {
        dsu.union(i, mp.get(p));
      } else {
        mp.set(p, i);
      }
    }
  }

  return Math.max(...dsu.sz);
};

function sieve(M) {
  const spf = Array.from({ length: M + 1 }, (_, idx) => idx);

  for (let i = 2; i * i < M; i++) {
    if (spf[i] == i) {
      for (let j = i * i; j < M; j += i) {
        if (spf[j] == j) {
          spf[j] = i;
        }
      }
    }
  }

  return spf;
}

function getPrimes(x, spf) {
  const primes = [];

  while (x != 1) {
    const p = spf[x];
    primes.push(p);

    while (x % p == 0) {
      x = Math.floor(x / p);
    }
  }

  return primes;
}

// time:  O(m*log(log(m)) + n*log(m))
// space: O(n)

// [4, 6, 15, 35]
// [20, 50, 9, 63]
// [2, 3, 6, 7, 4, 12, 21, 39]