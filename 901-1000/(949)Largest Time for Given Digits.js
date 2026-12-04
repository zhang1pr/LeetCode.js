/**
 * @param {number[]} arr
 * @return {string}
 */
var largestTimeFromDigits = function(arr) {
  let res = '';
  
  function permute(arr, str) {
    if (str.length == 4) {
      if (Number(str) >= Number(res)) {
        res = str;
      }
      
      return;
    }
    
    for (let i = 0; i < arr.length; i++) {
      if (!str.length && arr[i] > 2) {
         continue;
      }
      
      if (str.length == 1 && str[0] == '2' && arr[i] > 3) {
        continue;
      }
      
      if (str.length == 2 && arr[i] > 5) {
        continue;
      }
      
      permute([...arr.slice(0, i), ...arr.slice(i + 1)], str + arr[i]);
    }
  }

  permute(arr, '');
  return res.slice(0, 2) + (res.length ? ':' : '') + res.slice(2);
};

// time:  O(1)
// space: O(1)

// [1, 2, 3, 4]
// [5, 5, 5, 5]