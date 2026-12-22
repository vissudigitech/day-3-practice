

//JavaScript program to create a class with a constructor and methods, then create an object using the new keyword and access its properties and methods.
console.log("create a class with a constructor and method, then create an object using the new keyword and assces it propertys");
class Car{
    constructor(model, year, brand) {
        this.model = model;
        this.year = year;
        this.brand = brand
    }

    getDetails(){
        return `${this.model}, ${this.year} and ${this.brand}`;
    }

    startEngine(){
        console.log(`this ${this.brand} and ${this.model} engine is now running`);
    }
}
const myCar = new Car("Scorpio", 2018, "Mahindhra");
console.log("brand:", myCar.brand);
console.log("year:", myCar.year);

myCar.startEngine();
console.log("\n");

//a Student class with properties like name, age, and marks. Create multiple objects and define a method to display each student's details
console.log("a Student class with properties like name, age, and marks. Create multiple objects and define a method to display each student's details");
class Stu{
    constructor(name, age, marks, id){
        this.name = name;
        this.age = age;
        this.marks = marks;
        this.id = id
    }
    getDetails(){
        return `${this.model} ${this.age} ${this.marks} ${this.id}`;
    }
}
const Student1 = new Stu("vissu", 20, 599, 504);
const Student2 = new Stu("vamsi", 22, 499, 503);
const Student3 = new Stu("tharun", 26, 474, 505);

console.log(Student1);
console.log(Student2);
console.log(Student3);
console.log("\n");

// program to create a Promise that resolves after 3 seconds.
console.log(" program to create a Promise that resolves after 3 seconds");
let checkNumber = new Promise((resolve, reject) => {
    let number = 9;
    setTimeout(() => {
        if (number % 2 === 0 ) {
        resolve("this is a even number")
    }else{
        reject("this is a odd number")

    }
    }, 1000);
    
});

checkNumber
    .then((result) => console.log(result))
    .catch((error) => console.log(error));
console.log("\n");

//Promise that resolves when a task is completed and rejects when a task fails.
console.log("Promise that resolves when a task is completed and rejects when a task fail")

let taskSuccessful = new Promise((resolve, reject) => {
    let taskSuccessful = true;
    if(taskSuccessful){
        resolve("succesfully completed")
    }else{
        reject("not completed")
    }
});
taskSuccessful
    .then((result) => console.log(result))
    .catch((error) => console.log(error))
    .finally(() => console.log("cleanup complete"));
console.log("\n");

//Promise chain to perform multiple operations sequentially
console.log("Promise chain to perform multiple operations sequentially")
function fetchUser(userId){
    return Promise.resolve({id: "userId", name:"vissu"});
}
function fetchOrder(user){
    return Promise.resolve([{orderId:1, userId: user.id}]);
}
function chnageOrder(order){
    return Promise.resolve({orderId:order.orderId, status:"paid"});
}
fetchUser(101)
    .then((user) => {
        console.log(`username: ${user.name}`);
        return fetchOrder(user);
    })
    .then((order) => {
        console.log(`Orders: ${order.length}`);
        return chnageOrder(order[0]);
    })
    .then((receipt) => {
        console.log(`Receipt:`, receipt);
    })
    .catch((error) =>{
        console.log(error);
    })
console.log(`\n`);

//program to pass the result of one Promise to the next Promise using chaining.
console.log("program to pass the result of one Promise to the next Promise using chaining")
let passResult = new Promise((resolve, reject) => {
    let number = 50;
    if (number > 0){
        resolve(number)
    }else{
        reject("number must be positive");
    }
});
passResult
    .then((result) => {
        console.log(`step-1: ${result}`);
        return result * 2;
    })
    .then((double) =>{
        console.log("step-2", double);
        return new Promise((resolve) => {
            resolve(double + 3);
        });
    })
    .catch((error) => {
        console.log(error);
    });

console.log("\n");

//login simulation using Promises to validate user credentials.
console.log("login simulation using Promises to validate user credentials");

function userCredentials(credArray){
    return new Promise((resolve, reject) => {
        const [user]= credArray;

        if (!user || !user.username || !user.password){
            reject("username and password is required");
            return;
        }
        resolve([{...user, validate : "true"}]);

    });
}
function athenticationUser(credArray){
    return new Promise((resolve, reject) => {
        const userDB = [
            {username : "vissu", password: "Vissu@504", role: "backend developer"}
        ];
        const [user] = credArray;
        const match = userDB.find(
            (u) => u.username === user.username && u.password === user.password
        );

        if (!match){
            reject("invalid username or password");
            return;
        }
            resolve([{username : match.username, role : match.role, athrnticated: true}]);
    });
}
function createSession(credArray){
    return new Promise((resolve)=> {
        const [user] = credArray;
        const session = {...user, token:"tk_7794072719"};
        resolve([session]);
        });
}


function loginUser(label, credential) {
    return userCredentials(credential)
        .then((validCreds) => {
            console.log(`[${label}] step-1 validCreds:`, validCreds);
            return authenticationUser(validCreds);
        })
        .then((authCreds) => {
            console.log(`[${label}] step-2 authCreds:`, authCreds);
            return createSession(authCreds);
        })
        .then((sessionCreds) => {
            console.log(`[${label}] step-3 (session ready):`, sessionCreds);
        })
        .catch((error) => {
            console.log(`[${label}] auth error: ${error}`);
        });
}


async function runTest() {
    await loginUser("test 1 - Valid User", [{username: "Vissu", password: "Vissu@503"}]);
    console.log("\n");

    await loginUser("test 2 - Wrong Ceadentials", [{username: "Viswanath", password: "Vissu@503"}]);
    console.log("\n");

    await loginUser("test 3 - missing field", [{username: "Viswanath", password: ""}]);
}runTest();

console.log("\n");

// program to simulate order placement, payment processing, and delivery confirmation using Promise chaining
console.log("program to simulate order placement, payment processing, and delivery confirmation using Promise chaining");
function placeOrder(orderArray) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const [order] = orderArray;

            if (!order || !order.item || order.amount <= 0) {
                reject("Order failed: Invalid item or amount");
                return;
            }

            const placedOrder = {
                ...order,
                orderId: "ORD_101",
                status: "Order Placed"
            };
            resolve([placedOrder]);
        }, 1000);
    });
}

function processPayment(orderArray) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const [order] = orderArray;

            if (!order.paymentMethod) {
                reject("Payment failed: Payment method missing");
                return;
            }

            const paidOrder = {
                ...order,
                paymentStatus: "Paid",
                transactionId: "TXN_9001"
            };
            resolve([paidOrder]);
        }, 1500);
    });
}

function confirmDelivery(orderArray) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const [order] = orderArray;

            const deliveredOrder = {
                ...order,
                deliveryStatus: "Delivered",
                deliveredAt: new Date().toLocaleTimeString()
            };
            resolve([deliveredOrder]);
        }, 1000);
    });
}

const orderInput = [{ item: "Wireless Keyboard", amount: 2499, paymentMethod: "UPI" }];

placeOrder(orderInput)
    .then((placedData) => {
        console.log("Step 1 (Order Placed):", placedData);
        return processPayment(placedData);
    })
    .then((paidData) => {
        console.log("Step 2 (Payment Processed):", paidData);
        return confirmDelivery(paidData);
    })
    .then((deliveredData) => {
        console.log("Step 3 (Delivery Confirmed):", deliveredData);
    })
    .catch((error) => {
        console.log("Workflow Error:", error);
    });
console.log("\n");

// program to execute multiple Promises using Promise.all().
console.log(" program to execute multiple Promises using Promise.all()")

let a = new Promise((resolve) =>{
    let valA = 10;
    resolve(valA);
});

let b = new Promise((resolve) => {
    let valB = 20;
    resolve(valB);
});

Promise.all([a, b])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
console.log("\n");

//program using Promise.allSettled() to handle both successful and failed Promises.
console.log("program using Promise.allSettled() to handle both successful and failed Promises")

const p1 = new Promise((resolve) => {
    setTimeout (() => resolve("user profilr loaded"), 1000);
});
const p2 = new Promise((resolve, reject) => {
    setTimeout (() => reject("your transcation failed"), 1500);
});
const p3 = new Promise((resolve) => {
    setTimeout (() => resolve("notification deleted"), 500);
});

Promise.allSettled([p1, p2, p3])
    .then((results) => {
        results.forEach((item, index) => {
            if (item.status === "fulfilled"){
                console.log(`task ${index + 1} success:`, item.value);
            }else{
                console.log(`task ${index + 1} Failed:`, item.reason);
            }
        });
    });
console.log("\n");

// programs to demonstrate the differences between Promise.race() and Promise.any().
console.log(" programs to demonstrate the differences between Promise.race() and Promise.any()");
