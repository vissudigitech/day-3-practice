const { PiNumberSixBold } = require("react-icons/pi");

//largest and smallest digit in a number
let number = -8948;
let digit = 0;

largest = 0;
smallest = 10;

while(number > 0){
    digit = number % 10;

    if (digit > largest){
        largest = digit;
        
    }if (digit < smallest){
        smallest = digit;
    }
    number = Math.floor(number / 10);
}
if (number < 0){
    console.log(number, "it is a nnagitive number");
}else{
    console.log(smallest);
    console.log(largest);
}

//print the pyramid of stars
let s = 6;
for (let i = 1; i <=s; i++){
    let row = "";
    
    //adding spaces
    for (let h = 1; h <= s - i; h++){
        row += "*";
    }
        //adding stars
    for (let j = 1; j <= 2 * i - 1; j++){
        row += "1";
    }
    
    console.log(row);
}

////////////////print right aligned triangle
function Rightaligned(s){
      for (let i = 1; i <=s; i++){
        let row = "";
    
        //adding spaces
        for (let h = 1; h <= s - i; h++){
            row += "*";
        }
        //adding stars
        for (let j = 1; j <= i; j++){
            row += " 1";
        }
    
        console.log(row);
    }

}Rightaligned(6)
console.log("\n");

//

let i = 0;
while(i < 10){
    let line = "";
    i++;
    for(let j = 1; j <= i; j++){
        line += i + " ";

    }console.log(line)
}

//hollow square pattren
let n = 5;
for (let rowi = 0; rowi< n; rowi++){
    let line = "";
    for (let col = 0; col < n; col++){
        if(rowi === 0 || rowi === n - 1 || col === 0 || col === n - 1){
            line += "*";
        }else{
            line += " ";
        
        }
        
    }
    console.log(line);
}

//check weather the number is prime using functions
function primenums(givennum){
    if (givennum > 0){
        for (let i = 2; i <= givennum; i++){
            if (givennum % i === 0){
                if(i === givennum){
                    console.log(givennum, " it is a prime numbber");
                }else{
                    console.log(givennum, " it is not a prime number");
                }
             break;
            }
        }
    }else{
        console.log(givennum, " it is not a prime number");
    }
}primenums(3);
    console.log("\n");

//reverse a given number using function
function number1(reverse){
    let reverse4 = 0;
    while(reverse > 0){
        let digit = reverse % 10;
        reverse4 = (reverse4 * 10) + digit;
        reverse = Math.floor(reverse / 10);
    }
    console.log(reverse4);
}number1(6564);

// function to find the lagest of three numbers
function threenumbers(largest){
    
}