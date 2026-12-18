//accept another function as a arugunent
function executetask(callback){
    console.log("preparing the task to run");

    callback();
}
function sayhai(){
    console.log("hello, vissu!");
}
executetask(sayhai);

console.log("\n");

//practice function

function add(a, b) {
// returns the sum
  if (a + b !== a - b){
    return a * b;
}else{
    return a / b;
}
}
let result = add(5, 10);
console.log(result);

console.log("\n");

//calculate the factorial of a number factorial 
function factorialnumber(f){
    if (f < 0) return "nagitive numbers are not define";
    let result1 = 1;
    for (i = 1; i <= f; i++){
        result1 = result1 * i;
    }
    console.log(result1);

}factorialnumber(5);
factorialnumber(2); 


// function add(sum){

// console.log("44");
// sum()
// }

// function sum(){
//     console.log("49")
//     function inner(){
//         console.log("50")
//     }
//     return inner;
// }

// const myfun = sum()

// console.log(myfun())

// function div(fun){
//     console.log("heht");
//    return fun;
// }

// function smartDiv(a, b){
//     console.log(a/b)
// }

// const result = div(smartDiv)

// console.log(result(12, 4))



// const myfun  =  () => {
// console.log("76")
// console.log("77")
// }

// // myfun()

// function sum(fun){
    
//     console.log("83")
//     fun()

// }

// sum(() => {
// console.log("76")
// console.log("77")
// })

// // Create a calculator using Higher-Order Functions to perform addition, subtraction, multiplication, and division.

// // function myFun(fun){
// //     fun()
// // }

// // function addition(){
// //     console.log(1+2)

// // }

// // myFun(addition)

// // myFun(()=>{
// //     console.log(1-2)
// // })

// // myFun(()=>{
// //     console.log(1*2)
// // })

// ()=>{
//     console
// }

//calculater using higher order functions
const prompt = require("prompt-sync")();



let num1 = Number(prompt("Enter the first number: "));
let num2 = Number(prompt("Enter the second number: "));
let operater = prompt("Enter the operater: ");

const addition = (a, b) => a + b;
const sub = (a, b) => a - b;
const mult = (a, b) => a * b;
const divison = (a, b) => (b === 0 ? "can't devisible by 0": a/b);

const operations= {
    "+": addition,
    "-": sub,
    "*": mult,
    "/": divison

};

function calculater (num1, num2, operater){
    return operater(num1, num2);

}
let selectedoperation = operations[operater];
console.log(calculater(num1, num2, selectedoperation));
console.log("\n");


//function to check the weather the string is palindrome
function isPalandrome(str){
    let isPalandrome = true;
    for (let i = 0; i < str.length / 2; i++){
        if (str[i] !== str[str.length - 1 - i]){
            isPalandrome = false;
            break;
        }
    }
    console.log(isPalandrome ? "its a palandrom": " not a palandrome");


}isPalandrome("rcrr");
console.log("\n");

// function to check the largest and smallest of three numbers
function largest(ab, bc, bb){
    let largest, smallest;

    if (ab >= bc && ab >= bb) {
        largest = ab;
    }else if (bc >= ab && bc >= bb) {
        largest = bc;
    }else{
        largest = bb;
    }

    if (ab <= bc && ab <= bb) {
        smallest = ab;
    }else if (bc <= ab && bc <= bb) {
        smallest = bc;
    }else{
        smallest = bb;
    }

    console.log("largest number:", largest);
    console.log("smallest number:", smallest);

}largest(400, 4465, 4554);
largest(4989, 45464, 5464);

//