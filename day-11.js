// const { object } = require("framer-motion/client");

// //nested object and access its properties safely using optional chaining (?.).
// let a = {
//     name: "vissu",
//     age : "22",
//     profile: {
//         phone : 7794072719,
//     },
//     address: {
//         town: "hanuman junction",
//         pincode: 521110,
//     },
//     hoobbies: ["watching Anime", "indoor games"]
// };
// let user = a.profile?.phone;
// console.log(user);
// let b =a.address?.pincode;
// console.log(b);
// console.log(a.hoobbies[0]);
// console.log("\n");

// //student object containing name, age, marks, and grade, and display all its properties
// let stu = {
//     name: "viswanath",
//     age: 20,
//     marks: {
//         telugu: 50,
//         hindi: 35,
//         maths: 40,
//         science: 50,
//         social:50
//     },
//     gender: "male"
// };for (let key in stu) {
//     console.log(key,":",stu[key]);
// }
// console.log("\n");

// // employee object containing name, department, and salary. Add a new property, update the salary, and display the updated object.
// let emp = {
//     name :"vissu",
//     department : "It department",
//     salary :70000
// };console.log(emp);
// emp.location = "madalavarigudem";
// for (let key in emp){
//     console.log(key, ":",emp[key]);
// }
// console.log("\n");

// // product object containing name, price, and quantity. Calculate and display the total product value.
// let product = {
//     name : "tv",
//     price : 150000,
//     quantity : 3
// };console.log(product);
// let result = product.price * product.quantity;
// console.log(result);
// console.log("\n");

// //Create an object containing a method that displays a welcome message using this keyword.
// let obj = {
//     name : "vissu",
//     role : "backend developer",
//     desigination: "intern",
//     method : function(){
//         console.log("welcome, Mr.",this.name, "this is my role",this.role );
//     }
// };obj.method();
// console.log("\n");

// //Create a nested company object containing company details, department details, and employee information. Access and display the nested properties.
// let company = {
//     name: "Lingayas Solutions",
//     location: "Madalavarigudem",
//     founded: 2004,
//     department: {
//         deptName: "Software Engineering",
//         budget: 5000000,
//         leadEmployee: {
//             id: "EMP504",
//             name: "Viswanath",
//             role: "intern",
//             skills: ["JavaScript", "React", "Node.js"]
//         }
//     }
// };
// console.log("company name", company?.name);
// for (let key in company){
//     console.log(key, ":", company[key]);
// }
// console.log("department name", company.department?.deptName);
// console.log("\n");

// // program to retrieve all keys, values, and key-value pairs from an object using Object.keys(), Object.values(), and Object.entries().
// let intern = {
//     name: "vissu",
//     role: "backend developer Intern",
//     city: "Vijayawada",
//     stipend: 1500
// };

// let keys = Object.keys(intern);
// console.log("keys:", keys);

// let values = Object.values(intern);
// console.log("values:", values);

// let entries = Object.entries(intern);
// console.log("key-value pairs", entries);
// console.log("\n");

// //Create an employee object and check whether the salary property exists using the in operator.
// let emp1 = {
//     name :"vissu",
//     department : "It department",
//     salary :70000
// };
// console.log("salary" in emp1);
// console.log("role" in emp1);
// console.log("\n");

// //Create an array and an object, then use the instanceof operator to check their types.
// console.log("Create an array and an object, then use the instanceof operator to check their types.");
// let emp2 = {
//     name :"vissu",
//     department : "It department",
//     salary :70000
// };
// console.log(emp2 instanceof Object);
// console.log(emp2 instanceof Array);
// console.log("\n");

// //Create a student object and remove the marks property using the delete operator.
// console.log("Create a student object and remove the marks property using the delete operator.");
// let stu1 = {
//     name: "viswanath",
//     age: 20,
//     gender: "male",
//     study: 10
// };console.log(stu1);
// delete stu1.study;
// console.log(stu1);
// console.log("\n");

// //program to count the total number of properties in an object.
// console.log("program to count the total number of properties in an object.");
// let company1 = {
//     name: "Lingayas Solutions",
//     location: "Madalavarigudem",
//     founded: 2004,
//     department: {
//         deptName: "Software Engineering",
//         budget: 5000000,
//         leadEmployee: {
//             id: "EMP504",
//             name: "Viswanath",
//             role: "intern",
//             skills: ["JavaScript", "React", "Node.js"]
//         }
//     }
// };
// console.log("companey keys:", Object.keys(company1).length);
// console.log("department keys:", Object.keys(company1.department).length);
// console.log("leasEmployee keys:", Object.keys(company1.department.leadEmployee).length);
// console.log("\n");

// //Create two objects and merge them using the spread operator.
// console.log("Create two objects and merge them using the spread operator.");
// let educationinfo = {
//     name: "viswanath",
//     age: 20,
//     gender: "male",
//     study: 10
// };
// let jobinfo = {
//     department: "IT",
//     role: "Backend developer",
//     salary: 73000
// };
// let newobj = {...educationinfo, ...jobinfo};
// for (let key in newobj){
//     console.log(key, ":", newobj[key]);
// }
// console.log("\n");

// //Create an object and extract its properties into variables using object destructuring.
// console.log("Create an object and extract its properties into variables using object destructuring.");
// let user1 = {
//     name : "viswanath",
//     role : "backend developer",
//     location : "vijayawada"
// };
// let {name, role, location } = user1;

// console.log(name);
// console.log(role);
// console.log(location);
// console.log("\n");

//Create a user object with nested address details and display the city using optional chaining and a default value using ??
console.log("Create a user object with nested address details and display the city using optional chaining and a default value using ??");
let user2 = {
    name : "viswanath",
    role : "backend developer",
    address : {
        location : 
    }
};

let user3 = {
    name :"vamsi",
    age: 25
};

let city1 = user2.address?.location ?? "city1 is not provide";
let city2 = user3.address?.location ?? "city2 is not provide";

console.log(city1);
console.log(city2);