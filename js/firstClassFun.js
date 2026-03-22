function greed(name) {
    return function () {
        console.log("Hello my name is ",name); //return a fun
    }
}
function executeFun(params) {  // pass fun same as args
params()
}
let mess=greed("Radhe")  // store a fun same as variable
executeFun(mess)
