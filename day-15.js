//asynchronous function using async and await that waits for 3 seconds and then prints "Task Completed"
console.log("an asynchronous function using async and await that waits for 3 seconds and then prints Task Completed");
const getData = async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Task Completed");
}
getData();
console.log("hello world");
console.log("\n");

// function that returns a Promise with a user name. Use async/await to retrieve and display the name.
console.log(" Create a function that returns a Promise with a user name. Use async/await to retrieve and display the name");
function returnUser(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve ("viswanath");
        }, 1000);
    });
}
async function displayUser() {
    try{
        let name = await returnUser();
        console.log(`username: ${name}`);
    }catch (error){
        console.log("failed to fetch username", error);
    }
}
displayUser();
console.log("\n");

//program to execute two asynchronous tasks sequentially using async/await
console.log("program to execute two asynchronous tasks sequentially using async/await");
function firstTask(){
    return new Promise((resolve) => {
        console.log("Start Task-1");
        setTimeout (() => {
            console.log("...Task 1 completed...");
            resolve("resolve from Task 1");
        }, 1500);
    });
}

function secondTask(lastResult){
    return new Promise((resolve) => {
        console.log(`Starting task 2: ${lastResult}`);
        setTimeout(() => {
            console.log("...Task 2 completed...");
            resolve("result from Task 2");
        }, 2000);
    });
}

async function runSequentailly() {
    let result1 = await firstTask();
    let result2 = await secondTask(result1);
    console.log(`Final Output: ${result2}`);
}
runSequentailly();
console.log("\n");

//two asynchronous functions and execute them in parallel. Display their results after both tasks are completed
console.log("two asynchronous functions and execute them in parallel. Display their results after both tasks are completed");
let task1 = () => new Promise((r) => setTimeout(() => r("task 1 done"), 3000));
let task2 = () => new Promise((r) => setTimeout(() => r("task 2 done"), 2500));

async function run() {
    let [rest1, rest2] = await Promise.all([task1(), task2()]);
    console.log(rest1, "$", rest2);
}
run();
console.log("\n");

// async function that returns a value and handle the returned Promise using .then().
console.log(" async function that returns a value and handle the returned Promise using .then()");
async function fetchData(){
    return new Promise ((resolve, reject) =>{
        setTimeout(() => {
            let s = "return the reponce using Promise";
            resolve(s);
        }, 3500);
    });
}
fetchData()
    .then((responce) =>{
        console.log(responce);
    });
console.log("\n");

// async function that throws an error and handle it using try...catch
console.log(" async function that throws an error and handle it using try...catch.");
async function fetchNewData() {
    throw new Error("............Something went wrong");
}
async function run1() {
    try{
    let data = await fetchNewData();
    console.log(data);
    }catch(error){
        console.error(`.........caugh error:`, error.message);
    }
}
run1();
console.log("\n");

//program that performs an asynchronous operation and displays "Operation Finished" using the finally block, regardless of success or failure
console.log("program that performs an asynchronous operation and displays Operation Finished using the finally block, regardless of success or failure");
function profAsyncTask(shouldSucessed){
    return Promise((resolve, reject) => {
        setTimeout(() => {
            if(taskSucceed){
                resolve("data load Sucessfully");
                }else{
                    reject(new error("loading faild"));
            }
        }, 4000);
    })
}

async function runOperation(taskSucceed) {
    try{
        console.log("operation starting...");
        let result = await profAsyncTask(taskSucceed);
        console.log("succeed :", result);
    }catch(error){
        console.error("...catch error", error.message);
    }finally{
        console.log("Operation fineshed");
    }
}
runOperation(true);
setTimeout(() => runOperation(false), 4500);
console.log("\n");

// async function that calls another async function and returns its result.
console.log(" async function that calls another async function and returns its result");
async function fetchUserdata() {
    return{id:504, name: "vissu"};
}
async function getUser() {
    try{
        let data = await fetchUserdata();
        return data;
    }catch(error){
        console.error("!fetching data...", error.message);
    }
}
getUser().then(user => console.log(user));
console.log("\n");

//demonstrate the difference between sequential and parallel execution of asynchronous tasks
console.log("emonstrate the difference between sequential and parallel execution of asynchronous tasks");
function seqAndpara(name, delay){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`the ${name} start in ${delay}`);
        }, delay);
    });
}

async function sequentialExu() {
    let start = Date.now();
    let a = await seqAndpara("task 1", 5000);
    let b = await seqAndpara("task 2", 5500);
    console.log(".....Sequential.....");
    console.log([a,b], `in ${Date.now() - start}ms`);
}

async function parallelExu() {
    let start = Date.now();
    let [a, b] = await Promise.all([
        seqAndpara("task 1", 5000),
        seqAndpara("task ", 5500),
    ]);
    console.log(".....Paeallel....");
    console.log([a,b], `in ${Date.now() - start}ms`);
}
(async () => {
    await sequentialExu();
    await parallelExu();
})(); 
console.log("\n");

// async function that performs three asynchronous operations and handles errors if any operation fails
console.log(" async function that performs three asynchronous operations and handles errors if any operation fails");
function runStep(name, delayMs, shouldFail = true){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(shouldFail){
                reject(new Error(`${name} :Failed`));
            }else{
                resolve(`${name} : succeeded`);
            }
        }, delayMs);
    })
}

async function threeOperations(failStep = null) {
    try{
        let step_1 = await runStep("step-1", 400, failStep === 1);
        let step_2 = await runStep("step-2", 400, failStep === 2);
        let step_3 = await runStep("step-3", 400, failStep === 3);
        return [step_1, step_2, step_3];
    }catch(error){
        console.error("Operation Failed", error.message);
        return null;
    }finally{
        console.log("operation Fineshed");
    }
}threeOperations(5);
console.log("\n");