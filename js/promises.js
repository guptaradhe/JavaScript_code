function step1() {
  return new Promise((resolve, reject) => {
    let success = true;
    if (success) {
      console.log("step 1 is called");
      resolve("message from step 1");
    } else {
      reject("problem from step 1");
    }
  });
}

function step2(message) {
  return new Promise((resolve, reject) => {
    let success = true;
    if (success) {
      console.log("Step 2 is called");
      console.log("Recived: ", message);
      resolve("message from sterp 2");
    } else {
      reject("problems is step2");
    }
  });
}

function step3(message) {
  return new Promise((resolve, reject) => {
    let success = true;
    if (success) {
      console.log("step 3 is called");
      console.log("Recived: ", message);
      resolve("All step has been completed");
    } else {
      reject("problems is step3");
    }
  });
}

step1()
  .then((mess1) => {
    return step2(mess1);
  })
  .then((mess2) => {
    return step3(mess2);
  })
  .then((finalMess) => {
    console.log(finalMess);
  })
  .catch((err) => {
    console.log(err);
  });
