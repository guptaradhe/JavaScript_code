// Shallow copy

// A shallow copy copies only the first level of an object.

// If the object has another object inside it (nested object), it does not create a new copy of that inside object.
// Instead, it copies the reference (same memory location).

// 👉 So if you change the nested object in the copied version, the original will also change.
let obj1={
    name:"Radhe",
    address:{
        city:"Siddharth nage"
    }
}

let obj2={...obj1}
obj1.name="shyam"
console.log(obj2.name);

obj2.address.city="Gurugav"
console.log(obj1.address.city);
console.log(obj2.address.city);

// deep copy
// A deep copy copies everything — including nested objects.

// It creates a completely separate copy in memory.

// 👉 So if you change the copied object, the original will NOT change.
let dObj1={
    name:"Radhe",
    address:{
        city :"siddharth Nagar"
    }
}

let dObj2=JSON.parse(JSON.stringify(dObj1))
dObj2.address.city="Noida"
console.log(dObj1.address.city);
console.log(dObj2.address.city);


// Shallow Copy → Copies outer layer only.

// Deep Copy → Copies everything inside as well.

// Shallow Copy → Can affect original.

// Deep Copy → Does NOT affect original.
