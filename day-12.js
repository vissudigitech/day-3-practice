// program to clone an object using the spread operator.
console.log(" program to clone an object using the spread operator.");
let a = {
    name: "vissu",
    age: 20,
    gender: "male"
};
let clonename = {...a};
clonename.name = "vamsi";
console.log(a);
console.log(clonename);
console.log("\n");

//program to extract elements from an array using array destructuring.
console.log("program to extract elements from an array using array destructuring.");
let b = [4, 5, 6, 1, 3, 2, "Red", "Green", "Blue", "Yellow", "Purple"];

const [first, second] = b;
console.log(first);
console.log(second); 

const [, , third, , fifth] = b;
console.log(third); 
console.log(fifth); 

const [primary, ...remainingColors] = b;
console.log(primary);      
console.log(remainingColors);

const shortArray = ["Apple"];
let [fruit1, fruit2 = "Mango"] = shortArray;
console.log(fruit1); 
console.log(fruit2); 
console.log("\n");

//program to extract properties from an object using object destructuring.
console.log("program to extract properties from an object using object destructuring.");
let user = {
  id: 101,
  username: 'vissu',
  email: 'vissu@example.com',
  address: {
    city: 'Visakhapatnam',
    country: 'India'
  }
};

let {email, username} = user;
console.log(email);
console.log(username);

let {address: {city}} = user;
console.log(city);
console.log("\n");

//program to merge two arrays using the spread operator.
console.log("program to merge two arrays using the spread operator.");
let c = [5, 4, 8, 9, 4];
let d = ["vissu", "vamsi", "tharun"];
let returnarray = [...c, ...d];
console.log(returnarray);
console.log("\n")

//Create a function that accepts multiple arguments using rest parameters.
console.log("Create a function that accepts multiple arguments using rest parameters.");
function sumof(...numbers){
    return numbers.reduce((total, current) => total + current, 0);
}
console.log(sumof(4, 5, 8, 9, 40));
console.log(sumof(66, 54335, 35552));
console.log("\n")

/////Build examples demonstrating spread and rest operators together.
console.log("Build examples demonstrating spread and rest operators together.");
function calandlog(optnumber, ...numbers){
    console.log("running", optnumber, "on", numbers);

    let highest = Math.max(...numbers);
    return highest;
    
}
console.log("maximum check", 65, 5, 85, 90, 91);


export function addi(){
  let a = 106;
  let b = 578;
  return a + b;
}

// claculater using import and export functions
// export function(module.export);
function suby(a, b) {
    let c = a - b;
    return c;
}
module.exports = suby;