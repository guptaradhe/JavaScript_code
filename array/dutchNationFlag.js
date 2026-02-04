let arr = [0, 1, 1, 2, 0, 2, 1];
function dutchNationFlag(arr) {
  let start = 0;
  let mid = 0;
  let high = arr.length - 1;
  while (mid <= high) {
    if(arr[mid]==0){
        [arr[mid],arr[start]]=[arr[start],arr[mid]];
        start++;
        mid++;
    } else if(arr[mid]==1){
        mid++;
    } else {
        [arr[mid],arr[high]]=[arr[high],arr[mid]]
        high--;
    }
  }
  return arr;
}

console.log(dutchNationFlag(arr));
