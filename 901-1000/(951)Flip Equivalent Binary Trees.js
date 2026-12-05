/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
var flipEquiv = function(root1, root2) {
  if (root1 == null && root2 == null) {
    return true;
  }
  
  if (root1 == null || root2 == null) {
    return false;
  }
  
  if (root1.val != root2.val) {
    return false;
  }
  
  const regular = flipEquiv(root1.left, root2.left) && flipEquiv(root1.right, root2.right);
  const flipped = flipEquiv(root1.left, root2.right) && flipEquiv(root1.right, root2.left);

  return regular || flipped;
};

// time:  O(n)
// space: O(n)

// [], []
// [], [1]
// [1, 2, 3, 4, 5, 6, null, null, null, 7, 8], [1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]