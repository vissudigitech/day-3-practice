const { i } = require("framer-motion/client");

////////// array of five numbers and display all elements using a loop.
let a = [10, 20, 30, 40, 50];
for (let i = 0; i<a.length; i++){
    console.log(a[i]);
}
console.log("\n");

/////program to add and remove elements from an array using push(), pop(), shift(), and unshift().
let originalstg = ["visssu", "pavan", "kalyan", "vamsi", "shanmuk"];
console.log(originalstg);

//push()-> add element to array
originalstg.push("yeshwanth");
console.log(originalstg);

//pop()-> remove element from the last index
let last = originalstg.pop();
console.log(originalstg);

//shift()-> remove element from the first index
let first = originalstg.shift();
console.log(originalstg);

//unshift-> add element to array
originalstg.unshift("yeshwanth");
console.log(originalstg);
console.log("\n");

/////////////program to find the sum of all numbers in an array
let sum = [20, 40, 10, 30];
let total = 0;
for (let j = 0; j < sum.length; j++){
    total += sum[j];
}console.log(total);
console.log("\n");

/////////////program to find all even numbers from an array using filter()
let b = [2, 3, 4, 5, 6, 8, 9, 10];
let c = "";
for (let d = 0; d <= b.length; d++){
    if (b[d] % 2 === 0){
        c += b[d];
    }
}console.log(c);
console.log("\n");

/////////////program to create a new array containing the squares of numbers using map().
let arr = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
let res = arr.map((val) =>{
    return {value : val * val};
})
console.log(res);

let res1 = arr.map(function (val) {
    return {value : val * val};
})
console.log(res1);
console.log("\n");

///////////program to find a specific element in an array using find().
let given = [545, "vissu", 855, 5486];
let fin = given.find((num) => num > 550
);
console.log(fin);
console.log("\n");

//////program to find largest and smallest numbers in the array
let e = [4, 5, 8, 9, 2, 7, 6];
let largest = Math.max(...e);
let smallest = Math.min(...e);
console.log("largest no :", largest);
console.log("smallest no :", smallest);
console.log("\n");

////////////////////////////////////////////javascript operaters and objects///////////////////////////////
//// program to increment and decrement a variable using ++ and -- operators
let f = 6536;
console.log(++f);
let f1 = 65;
console.log(--f1);
console.log("\n");

//// program to check whether a number is even or odd using the ternary operator
let g = 655;
let result = g % 2 === 0 ? "Even" : "odd"
console.log(result);
console.log("\n");

//// program to find the greater of two numbers using the ternary operator.
let h = [5765, 5448124];
let result1 = h[0] > h[1] ? h[0] : h[1] 
console.log("biggest number", result1);
console.log("\n");

//// simple programs to demonstrate bitwise AND (&), OR (|), XOR (^), and NOT (~) operators.
const res2 = [5, 1, 4, 6, 8]
let pjm = [
  res2[0] & res2[1],
  res2[1] | res2[4],
  res2[2] ^ res2[0],
  ~res2[1],
];
console.log(pjm);
console.log("\n");

////program to demonstrate left shift (<<) and right shift (>>).
let k = [1, 2, 5];
let jpm = [
    k[1] >> k[0],
    k[1] << k[2],
    k[0] >>> k[2]
];
console.log(jpm);
console.log("\n");

////program using the nullish coalescing (??) operator to assign a default value when a variable is null or undefined.
let l ={
    foo : 0
};

let value = l.foo ?? 100;
let value1 = l.fol ?? 553;

console.log(value);
console.log(value1);


