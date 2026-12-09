//square pattren,, to print 3 x 3 "*"
<<<<<<< HEAD
for (let i = 1; i < 6; i++){
    row = " ";
       for (let j = 1; j <= i; j++){
=======
for (let i = 0; i < 3; i++){
    row = " ";
       for (let j = 0; j < 3; j++){
>>>>>>> c9749f29a9a053fa0c04dde94e54b355662286a9
        row += " *";
       }
    console.log(row);
}
console.log("\n");

let l = 0;
while(l <= 4){
    r = " ";
    l++;
<<<<<<< HEAD
    for (let k = 0; k <= 5 - l; k++){
=======
    for (let k = 0; k < 4; k++){
>>>>>>> c9749f29a9a053fa0c04dde94e54b355662286a9
        r += " *";
    }
    console.log(r);
}

//print all prime num upto n
let a = 50;
for (let m = 2; m <= a; m++){
    let prime = true;
    for (let n = 2; n * n <= m; n++){
        if (m % n === 0){
            prime = false
        }

    }
         if(prime){
        console.log(m);
        }
}
console.log("\n");

//check the given number is primenumber
let givennum = -42;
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
console.log("\n");

//reverse a given number
let give = 4356546386;
let reverse = 0;
while(give > 0){
    digit = give % 10;
    reverse = (reverse * 10) + digit;
    give = Math.floor(give / 10);
}
console.log(reverse);

console.log("\n");

let s = "vissu";
let reverse1 = " ";
for (let i = s.length - 1; i >= 0; i --){
    reverse1 += s[i];
}
console.log(reverse1);

//check wheather the number is palindrome

let str = "rcrcr";
let isPalandrome = true;
for (let i = 0; i < str.length / 2; i++){
    if (str[i] !== str[str.length - 1 - i]){
        isPalandrome = false;
        break;
    }
}
console.log(isPalandrome ? "its a palandrom": " not a palandrome");
console.log("\n");

//check the weather it is an armstrong number
<<<<<<< HEAD
let num1 = 7794072719;
=======
let num1 = 153;
>>>>>>> c9749f29a9a053fa0c04dde94e54b355662286a9
let temp = num1;
let count = 0;
let sum = 0;

while(temp > 0){
    
    temp = Math.floor(temp / 10);
    count++;
}
temp = num1;

while(temp > 0){
    let digit = temp % 10;
<<<<<<< HEAD
    sum = sum +(digit ** count);
=======
    sum += digit ** count;
>>>>>>> c9749f29a9a053fa0c04dde94e54b355662286a9
    temp = (temp - digit) / 10;
}
 if (sum === num1){
    console.log(num1 + "this is armstrong number");
 }else{
    console.log(num1 + "this is not armstrong number");
 }


<<<<<<< HEAD
=======

>>>>>>> c9749f29a9a053fa0c04dde94e54b355662286a9
