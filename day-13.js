
// // program to create a function that accepts another function as an argument and executes it as a callback.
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
}, 700);
console.log("\n");

// program to demonstrate the difference between synchronous and asynchronous execution.
console.log(" program to demonstrate the difference between synchronous and asynchronous execution");
console.log("...........synchronous starts...........");
let fst = 5;
let snd = 6;
console.log(`${fst} and ${snd} is ${fst+snd} => ${8, 6}`);
console.log("....synchronous end....");

console.log(".........asynchronous starts.....");
//order food track
console.log("task 1: order food");
setTimeout(() => {
    console.log("food arrives in 5sec");
},500)
console.log(".....asynchronous ends.....");
console.log("\n");

// order processing system using callbacks to complete order placement, payment, and delivery confirmation.
console.log(" order processing system using callbacks to complete order placement, payment, and delivery confirmation");
function orderPlace(orderDetails, callback){
    console.log(`placingorder for ${orderDetails.item}....`);

    setTimeout(() => {
        let orderId = Math.floor(Math.random() * 9000);
        console.log(`order ${orderId} place Successfully`);

        callback(null, {...orderDetails, orderId});
    }, 1500);
}

//process payment
function paymentProcess(order, callback){
    console.log(`processig payment of ${order.amount} for order ${order.orderId}` );

    setTimeout(() => {
        const paymentSucess = true;

        if (!paymentSucess){
            return callback(new Error("payment declined!"), null);
        }console.log(`order confirmed ${order.orderId}`);
        callback(null, {order, paymentStatus:"paid"});
    }, 2000);
}

//confirm order
function confirmDelivry(order, callback){
    console.log(`Dispatching Order #${order.orderId} to ${order.address}...`);
  
  setTimeout(() => {
    console.log(`Delivery confirmed for Order #${order.orderId}!`);
    callback(null, { ...order, deliveryStatus: "Delivered" });
  }, 2500);
}

//execution part
const orderDetail = {
    item : "Wireless Earbuds",
    amount : 1200,
    address : "123 street, vijayawada",
    orderId : 504
};
orderPlace(orderDetail, (err, placeOrded) => {
    if (err) return console.error("order failed", err.message);

    paymentProcess(placeOrded, (err,paymentResult) => {
        if (err) return console.error("paymentfailed", err.message);

        confirmDelivry(paymentResult.order, (err, completeOrder) => {
            if(err) return console.error("Delivary failed", err.message);
        });
    });
});
console.log("\n");

//program to demonstrate nested callbacks by retrieving user details, orders, and payment information.
console.log("program to demonstrate nested callbacks by retrieving user details, orders, and payment information");

function getUser(userId, callback){
    console.log(`fetching user details ${userId}`);

    setTimeout(() => {
        const user={id: userId, name: "viswanath"};
        callback(null, user)
    }, 1000);
}

function getOrder(userId, callback){
    console.log(`fetching orders for user${userId}`);

    setTimeout(() => {
        const orders =[
            {orderId: 504, item: "wireless earbudes", price: 1200},
            {orderId: 503, item: "monitor", price: 12000}
        ];
        callback(null, orders)
    }, 1500);
}

function paymentInfo(orderId, callback){
    console.log(`getting user payment info ${orderId} `);
    setTimeout(() => {
        const payment = {orderId: orderId, status: "paid", methode:"upi"};
        callback(null, payment);
    }, 2000);
}

getUser(1, (err, User) => {
    if (err) return console.error("error fetching user", err);
    console.log("user Retrived", User);
    getOrder(User.id,(err, orders) => {
        if (err) return console.error("error fetching order", err);
        console.log("order retrived", orders);
        paymentInfo(orders[0].orderId, (err, payment) => {
            if (err) return console.error("error fetching payment", err);
            console.log("payment retrived", payment);
        });
    });
    
});
console.log("\n");

import fs from "fs";

const data = fs.readFile("./file.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err);
        return;
    }

    console.log("File Content:", data);
});

