//loop statements
//for loop

//print 1 to 100
for (let i = 0; i <= 100; i++){
    console.log(i);
}

//print 100 to 1
for (let u = 100; u >= 1; u--){
    console.log(u);
}

//print all even numbers upto N
for (let j = 1; j <= 1000; j += 1){
    if (j % 2 === 0){
        console.log(j, "it is a even number");
    }else{
        console.log(j, "it is a odd");
    }
}

//calculate the sum of natural numbers
let summ = 1;
for (let o = 0; o <= 20; o++){
    summ = summ + o;
    console.log(summ);
}
console.log(summ);

//multiplication tables of given numberss
let range = 10;

for (let number = 2; number <= 19; number++){
    console.log(number);
    
    for (let b = 1;  b <= 20; b++){
        let result = number * b;
        console.log(number, "x", b, "=", result);
    }
}

//priint 1 to 10 each of the three looping types
// for loop
for (let f = 0; f <= 10; f++){
    console.log(f);
}

//while loop
let h = 1;
while(h <= 15){
    console.log(h);
    h++
}

//do-while loop
console.log("do-while")
let count = 1;
do{
    console.log(count);
    count++;
}while(count <= 15);

//sum of all even numbers
let N = 100;
for (let i = 0; i <= 10; i += 2){
    N = N + i;
   }
console.log("SUM OF EVEN NUMBERS", N);

//SUM OF ALL ODD NUMBERS
let M = 0;
for (let i = 1; i <= 10; i += 2){
    M = M + i;
}
console.log("sum of odd numbers", M);

//print the numbers divisible by both 3 and 5
for (let i = 1; i <= 50; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log("numbers divisible by both 3 and 5", i);
    }
}

//square of given numbers from 1 to N

let k = 10;
for (let i = 1; i <= k; i++){
    sum = i ** 2;
}
console.log("Square of given number is:", sum);

//multiplication table from 1 to 10
let z = 1;
while (z <= 10){
    console.log(z);
    z++
    for (let s = 1; s <= 10; s++){
        let result = s * z;
         console.log(z, "x", s, "=", result);
    }

}

//