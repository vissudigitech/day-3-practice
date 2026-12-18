//adding two numbers with using arrow function
let add = (a, b) => a + b;
console.log(add(55, 798));

//adding two numbers using Anonymous Function and display the function

let greet = function(a, b){
    return a + b;
};
console.log(greet(58, 2));

//sum of two numbers using IIFE to calculate

let sum = (function(a, b){
    return a + b;

})(5, 5);
console.log(sum);

//or same code using arrow function

let sum1 = ((a, b) => a+b)(5, 8);
console.log(sum1);

//program to demonstrate Lexical Scope by accessing an outer function variable inside an inner function.
function outerfunction(){
    let outermessage = "hello i am, vissu";

    function innerfunction(){
        console.log(outermessage);
    }
    innerfunction();
}
outerfunction();

// (()=>{
//     console.log(5+6)
// })()

//create a string and display it length
let s = "viswanath";
let len = s.length;
console.log(len);

//convert the string into uppercase to lower case
let a = "VISWANATH";
let str = a.toLowerCase();
let str1 = a.toUpperCase();
console.log(str);
console.log(str1);

//program to remove extra spaces from a string using trim().
let b = "            hi this is viswanath             from junction          ";
let str2 = b.trim();
let str3 = b.trimStart();
let str4 = b.trimEnd();
console.log(str2);
console.log(str3);
console.log(str4);
console.log(b.length);

//check whether a given string contains a specific word using includes()
let givensentence = "hi this is viswanath,, from B.tech final year cse department";
let tofiend = "from";

let result = givensentence.includes(tofiend);
console.log(result);

//program to reverse a string.

let str5 = "Viswanath";
let reverse = "";
for (i = str5.length - 1; i >= 0; i--){
    reverse += str5[i];
}console.log(reverse);

