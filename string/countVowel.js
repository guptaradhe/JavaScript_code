let str = "Radheshyam";
function countVowel(str) {
  let vowel = ["a", "e", "i", "o", "u"];
  let count=0;
  let words=''
  for (let i = 0; i < str.length; i++) {
    // if (vowel.includes(str[i])) {
    //   count++;
    //   words+=str[i]
    // }
    for(let j=0;j<vowel.length;j++){
        if(vowel[j]==str[i]){
            count++
        }
    }
  }
  return count;
}

console.log(countVowel(str));
