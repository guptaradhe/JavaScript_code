let arr=[2,-3,-2,5,2,8,-1]

function moveNegEle(arr){
    let j=0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i]>0){
            [arr[i],arr[j]]=[arr[j],arr[i]]
            j++
        }
        
    }
    return arr
}

console.log(moveNegEle(arr));
