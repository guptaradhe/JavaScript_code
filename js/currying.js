// Function currying is a technique that transforms a function with multiple arguments into a
//  sequence of functions that each take one argument at a time, using closures 
// to remember previously passed values.

// Breaks a multi-argument function into unary functions.
// Uses closures to retain earlier arguments.
// Enables partial application of functions.
// Helps create reusable and specialized functions.

// normal func

// function add(a,b) {
//     return a+b
// }

// console.log(add(3,2)); //5

function add(a) {
   return function (b) {
        return a+b
    }
    
}
let addTwo=add(2)
console.log(addTwo(3));
console.log(addTwo(44));
