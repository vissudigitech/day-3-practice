//Write a program to create dynamic strings using template literals.
// console.log("program to create dynamic strings using template literals.")
// const prompt = require('prompt-sync')();
// let b = Number(prompt("enter the a value"));
// let a = Number(prompt("entern the b value"));
// console.log(`the sum of ${a} and ${b} is ${a + b}`);
// console.log("\n")

// program to interpolate variables and expressions inside template literals.
console.log(" program to interpolate variables and expressions inside template literals.");

let c = 433;
let d = 4;
let sum = `sum of given numbers${c} and ${d} is ${c + d}`;
console.log(sum);
console.log("\n");

//Create examples demonstrating global scope, function scope, and block scope.
console.log("Create examples demonstrating global scope, function scope, and block scope.");
console.log("\n");
let currency = "₹";
let GST_rate = 0.80;
let totalorders = 0;

function checkout(itemprrice, quantity) {
    let subtotal = itemprrice * quantity;
    let discount = 0;
    
    if (subtotal >= 1000){

    const discountrate = 0.10;
    discount = subtotal * discountrate;
    console.log(`coupen applide (${discountrate * 100}%off): -${currency}${discount}`);
    }
    let tax = (subtotal - discount) * GST_rate;
    let finalAmount = subtotal - discount * tax;
    
    totalorders++;
    console.log(`orders ${totalorders} Total : ${currency}${finalAmount.toFixed(2)}`);
}
checkout(500, 4);
checkout(385, 55);

console.log(`\nTotal orders processed today: ${totalorders}`);
console.log("\n");

//programs to demonstrate the scope differences between var, let, and const.
console.log("programs to demonstrate the scope differences between var, let, and const.");
function blockScope() {
    if (true){
        let x = "hi vissu";
        var z = "i am from vijayawada";
        const y = "nice meeting you";
    }
    console.log(z);
}
blockScope();

function functionscope() {
    if (true){
        let x = "hi vissu";
        var z = "i am from vijayawada";
        const y = "nice meeting you";
    }
}

functionscope();
console.log("\n");

//function inside another function and demonstrate how the inner function accesses outer function variables.
console.log("function inside another function and demonstrate how the inner function accesses outer function variables.");
function outer(){
    console.log("i am from outer verable");
    function inner(){
        console.log("i am from inner verable");
    }return inner();
}outer();
console.log("\n");

//program to check invalid numeric values using Number.isNaN().
console.log("program to check invalid numeric values using Number.isNaN().");
// let input = prompt("input");
// let num = Number(input);
// if (Number.isNaN(num)){
//     console.log(`${input} it is invalid number`);
// }else{
//     console.log(`${num} it is a valid number`);
// }
// console.log("\n");

//Create a JavaScript object and convert it into a JSON string using JSON.stringify().
console.log("JavaScript object and convert it into a JSON string using JSON.stringify().");
let h = {
    name: "vissu",
    id : 24504,
    age : 20,
    department : "cse"
};

let jsonstring = JSON.stringify(h);
console.log(`the object is convert to ${jsonstring}`);
//Convert a JSON string back into a JavaScript object using JSON.parse().
let givenstr = JSON.parse(jsonstring);
console.log("the string is convert into",givenstr);
console.log("\n");

//private variable using closures and access it through inner functions
console.log("private variable using closures and access it through inner functions");
function createCounter() {
    let variable = 5;

    return {
        increment : function(){
            variable++;
            return variable;
        },
        decriment : function() {
            variable--;
            return variable;
        },
        getCount : function(){
            return variable;
        }
    };
}let counter = createCounter();

console.log(counter.getCount());
console.log(counter.increment());
console.log(counter.decriment());

console.log("\n");

// Create two JavaScript files and export and import functions using CommonJS (require and module.exports).
console.log("Create two JavaScript files and export and import functions using CommonJS (require and module.exports)");

import {addi} from "./day-12.js";
console.log(addi());
console.log("\n");

