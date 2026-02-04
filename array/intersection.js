let arr1 = [1, 2, 3, 4, 5, 6, 7];
let arr2 = [2, 3, 4, 5, 7];
function intersec(arr1, arr2) {
  let i = 0,
    j = 0,
    result = [];
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] == arr2[j]) {
      if (result[result.length - 1] != arr1[i]) {
        result.push(arr1[i]);
      }
      i++;
      j++;
    } else if (arr1[i] > arr2[j]) {
      j++;
    } else {
      i++;
    }
  }
  return result
}

console.log(intersec(arr1, arr2));
