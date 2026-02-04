// function twoSum(nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         return [i, j];
//       }
//     }
//   }
// }


function twoSum(arr,target){
    let map={};
    for(let i=0;i<arr.length;i++){
        let remaining=target-arr[i]
       
        if(map[remaining]!=undefined){
            return [map[remaining],i]
        }
        map[arr[i]]=i
       
    }
}

console.log(twoSum([2,7,11,15],22))
