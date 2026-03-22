function greed(name,callback){
    console.log("name is: ",name)
    callback(name)
}

function goodBy(name){
    console.log("good by : ",name);
    
}

greed("Radhe",goodBy)