let str = "My name issddfdfdfsf Radheshyamsdsds";
function findLongestStr(str) {
  let words = "";
  let findLongestStr = "";
  for (let i = 0; i <= str.length; i++) {
    if (str[i]===" " || i===str.length) {
      if (words.length > findLongestStr.length) {
        findLongestStr = words;
      }
      words = "";
    } else {
      words += str[i];
    }
  }
 
  return findLongestStr;
}
console.log(findLongestStr(str));
