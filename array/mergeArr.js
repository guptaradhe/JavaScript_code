let arr = [2, 5, 7, 4, 9];

function subArrSum(arr, target) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum+= arr[j];
      if (sum === target) {
        count++;
      }
    }
  }
  return count;
}

console.log(subArrSum(arr, 9));
