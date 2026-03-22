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

async function executeSteps() {
  try {
    const mess1 = await step1();
    const mess2 = await step2(mess1);
    const finalMess = await step3(mess2);

    console.log(finalMess);
  } catch (error) {
    console.log("Error:", error);
  }
}

executeSteps();
