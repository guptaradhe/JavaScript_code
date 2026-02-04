let arr = [4, 1, 6, 8, 12, 44, 1];
let max = arr[0];
let min = arr[0];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  } else {
    min = arr[i];
  }
}
console.log(max, min);
