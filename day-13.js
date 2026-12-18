// program to create a function that accepts another function as an argument and executes it as a callback.
console.log(" program to create a function that accepts another function as an argument and executes it as a callback");
function oneFun() {
    console.log("Thanking you, for visiting");
}
function twofun(name, callback){
    console.log(name);
    setTimeout(()=>{
        callback();
    }, 1000)
}twofun("vissu", oneFun);

//calculator that performs addition, subtraction, multiplication, and division using callback functions.
console.log(" calculator that performs addition, subtraction, multiplication, and division using callback functions")
class Calculator{
    constructor(a, b){
         this.a = a;
        this.b = b;
    }
    add(){
        return this.a + this.b;
    }
    sub(){
        return this.a -this.b;
    }
    mul(){
        return this.a * this.b;
    }
    div(){
        if(this.b != 0){
            return this.a / this.b;
        }else{
            return "number is divided by 0!!!!! "
        }
    }
}
let calc = new Calculator(5, 5);
console.log(calc.add());
console.log(calc.sub());
console.log(calc.mul());
console.log(calc.div());

console.log("\n");

//program to display multiple messages using different setTimeout() delays and observe their execution order.
console.log("program to display multiple messages using different setTimeout() delays and observe their execution order.");
console.log("program to display multiple messages");
setTimeout(()=> {
    console.log("hi, i a, viswanatha, from CSE");
},2000)
setTimeout(()=> {
    console.log("hi, i a, vamsi, from CSE");
},4000)
setTimeout(()=> {
    console.log("hi, i a, kamal, from CSE");
},6000)
console.log("timer is finesh..........");

console.log("\n");

//Learn how to use setInterval() to execute code repeatedly at specified intervals.
console.log("Create a program using setInterval() to display a counter every second");
let m = 12;
let timmer = setInterval(() => {
    console.log(m);
    m--;
    if (m <= 0) {
        clearInterval(timmer);
        console.log("time is up");
    }
}, 7000);

