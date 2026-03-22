// The map() method creates an array by calling a specific function on 
// each element present in the parent array.
//  It is a non-mutating method.
let arr=[4,9,16,25]
let sub=arr.map((data)=>{
    return Math.sqrt(data)
})
console.log(sub);
console.log(arr);

// The filter() method in JavaScript creates a new array 
// with all elements that pass the test implemented by the provided function.
//  It does not modify the original array.

let array=[12,3,4,5,6,78,9,10]
let result=array.filter((data)=>{
    if(data>5){
        return data
    }
})
console.log(result);


