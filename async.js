
async function loginProcess() {

    console.log("Opening browser");

    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Website loaded");

    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log("Login completed");

}

// Call the async function
loginProcess();
