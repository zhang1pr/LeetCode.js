/**
 * @param {number[]} cells
 * @param {number} n
 * @return {number[]}
 */
var prisonAfterNDays = function(cells, n) {
  for (n = ((n - 1) % 14) + 1; n > 0; n--) {
    const nextCells = Array(8).fill(0);
    for (let i = 1; i < 7; i++) {
      nextCells[i] = cells[i - 1] === cells[i + 1] ? 1 : 0;
    }

    cells = nextCells;
  }
  
  return cells;
};

// time:  O(1)
// space: O(1)

// [0, 1, 0, 1, 1, 0, 0, 1], 7
// [1, 0, 0, 1, 0, 0, 1, 0], 1000000000