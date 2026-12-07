/**
 * @param {string[]} words
 * @param {string} order
 * @return {boolean}
 */
var isAlienSorted = function(words, order) {
  let map = new Map();
  let index = 0;

  for (let ch of order) {
    map.set(ch, index);
    index++;
  }

  for (let i = 0; i < words.length - 1; i++) {
    if (compare(words[i], words[i + 1], map) !== 1) {
      continue;
    }
    
    return false;
  }
  
  return true;
};

function compare(a, b, map) {
  const aLen = a.length;
  const bLen = b.length;
  const minLength = Math.min(aLen, bLen);
  
  for (let i = 0; i < minLength; i++) {
    const aOrder = map.get(a[i]);
    const bOrder = map.get(b[i]);
    
    if (aOrder == bOrder) {
      continue;
    }
    
    if (aOrder < bOrder) {
      return -1;
    }
    
    return 1;
  }
  
  if (aLen == bLen) {
    return 0;
  }
  
  return aLen < bLen ? -1 : 1;
}

// time:  O(n)
// space: O(1)

// ['apple', 'app'], 'abcdefghijklmnopqrstuvwxyz'
// ['hello', 'leetcode'], 'hlabcdefgijkmnopqrstuvwxyz'
// ['word', 'world', 'row'], 'worldabcefghijkmnpqstuvxyz'