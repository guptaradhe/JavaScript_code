let str = '({[]})'

function validParinthesis(str){
let stack=[];
for(let i=0;i<str.length;i++){
    if(str[i]=='('||str[i]=="{"||str[i]=="["){
        stack.push(str[i])
    } else {
        if(stack.length==0){
            return false
        }
        let pop=stack.pop();
 
        if((pop=='(' && str[i]!=')') || 
        (pop=='{' && str[i]!='}') ||
        (pop=="[" && str[i]!="]")
        ){
            return false
        }

    }
}
        return stack.length === 0;
}

console.log(validParinthesis(str))