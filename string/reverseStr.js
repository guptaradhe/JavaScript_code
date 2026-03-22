let str='My Name is Radheshyam';
function revStr(str){
    let words='';
    let result='';
    for(let i=0;i<str.length;i++){
        if(str[i]!=' '){
            words=str[i]+words
  
        } else {
            result+=words+" ";
            words=''
        }
    }
     result += words;
    return result
}

console.log(revStr(str))