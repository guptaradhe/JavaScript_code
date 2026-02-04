let arr=[2,66,8,0,1,12,5]
let pos=2;
function findnthmaxmins(arr,pos) {
   
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length;j++){
            if(arr[j]>arr[i]){
                [arr[i],arr[j]]=[arr[j],arr[i]]
            }
        }
    }
    let min=arr[pos-1]

   
    return `post min ${min} max ${arr[arr.length-pos]}`
}

console.log(findnthmaxmins(arr,pos))