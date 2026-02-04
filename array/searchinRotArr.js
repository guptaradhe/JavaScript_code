let arr = [3,4,5,6,7,8,9,0,1,2];

function searchInRotArr(arr) {
  let start = 0;
  let end = arr.length - 1;
  let target = 1;

  while (start <= end) {
    let mid = Math.floor(start + (end - start) / 2);
    if (arr[mid] === target) {
      return mid;
    }

    // left part sorted
    if (arr[start] <= arr[mid]) {
      if (arr[start] <= target && target < arr[mid]) {
        end = mid - 1;
      } else {
        start = mid + 1;
      }
    } 
    // right part sorted
    else {
      if (arr[mid] < target && target <= arr[end]) {
        start = mid + 1;
      } else {
        end = mid - 1;
      }
    }
  }
  return -1;
}

console.log(searchInRotArr(arr));
