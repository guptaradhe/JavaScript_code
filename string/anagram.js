let str1 = "listen";
let str2 = "silent23";

function anagram(str1, str2) {
  if (str1.length != str2.length) {
    return false;
  }
  let obj = {};

  for (let i = 0; i < str1.length; i++) {
    obj[str1[i]] = (obj[str1[i]] || 0) + 1;
  }
  for(let j=0;j<str2.length;j++){
    if(!obj[str2[j]]) return false
    obj[str2[j]]--;
  }
  return true
}

console.log(anagram(str1, str2));
