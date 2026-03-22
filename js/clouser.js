// a clouser is a function that remembers and accesses a variable from its outer scope 
//even after the outer function has finised executing 

// Retains access to outer function variables.
// Preserves the lexical scope.
// Allows data encapsulation and privacy.
// Commonly used in callbacks and asynchronous code.

function outer(){
   let outer="I am in outer scope";
   function inner(){
    console.log(outer);
    outer='update'
   }
   return inner
}

let clouser=outer();
clouser()
clouser()
clouser()

