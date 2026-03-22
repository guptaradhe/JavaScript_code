function findDuplicate(str){
    let obj = {};
    let duplicate = {};

    for(let char of str.toLowerCase()){
        obj[char] = (obj[char] || 0) + 1;

        if(obj[char] === 2){
            duplicate[char] = true;
        }
    }

    return Object.keys(duplicate).join('');
}

console.log(findDuplicate("radheshyammmr"));

// let str = "radheshyammm";
// function findDuplicate(str) {
//   let obj = {};
//   let duplicateword = "";
//   for (const char of str) {
//     obj[char] = (obj[char] || 0) + 1;
  
//   }
//   for (const key in obj) {
//     if (obj[key] > 1) {
//       duplicateword += key;
//     }
//   }
//   console.log(obj);
//   return duplicateword;
// }

// console.log(findDuplicate(str));
