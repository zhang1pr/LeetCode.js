/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isCompleteTree = function(root) {
  const q = [root];
  let i = 0;

  while (i < q.length && q[i]) {
    q.push(q[i].left);
    q.push(q[i].right);
    i++;
  }

  while (i < q.length && !q[i]) {
    i++;
  }

  return i == q.length;
};

// time:  O(1)
// space: O(1)

// [1, 2, 3, 4, 5, 6]
// [1, 2, 3, 4, 5, null, 7]