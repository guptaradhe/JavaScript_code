function step1(callback) {
    console.log("step 1 is called");
    callback(null,"message from step 1")
}

function step2(message,callback) {
    console.log("Step 2 is called");
    console.log("Recived: ",message);
    callback(null,'message from sterp 2');
}

function step3(message,callback) {
    console.log("step 3 is called");
    console.log("Recived: ",message);
    callback(null,"All step has been completed")
}

step1((err,mess1)=>{
    if(err){
        console.log(err);
    } else{
        step2(mess1,(err,mess2)=>{
            if(err){
                console.log(err);   
            } else{
                step3(mess2,(err,finalMess)=>{
                    if(err){
                        console.log(err)
                    } else {
                        console.log(finalMess);  
                    }
                })
            }
        })
    }
})
