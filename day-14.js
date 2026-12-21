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
