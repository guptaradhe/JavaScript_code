// let arr = [1, 4, 7, 3, 2, 9, 10];
// function seperateEvenOdd(arr) {
//    let odd=[];
//    let even=[] 
//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i]%2==0){
//         even.push(arr[i])
//     } else {
//        odd.push(arr[i])
//     }
//   }
//   return [...even,...odd]
// }
// console.log(seperateEvenOdd(arr));

let arr = [1, 4, 7, 3, 2, 9, 10];

function separateEvenOddInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    // move left forward if even
    if (arr[left] % 2 === 0) {
      left++;
    }else if (arr[right] % 2 !== 0) {// move right backward if odd
      right--;
    } else {// swap odd on left with even on right
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }
  return arr;
}

console.log(separateEvenOddInPlace(arr));

