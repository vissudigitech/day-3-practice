// const rows = 5;

// for (let i = 1; i <= rows; i++) {
//   let line = "";
//   for (let j = 1; j <= i; j++) {
//     line += j + " ";
//   }
//   console.log(line);
// }


res = [5, 1, 4, 6, 8]
pjm = [
    res[0] & res[1],
    res[1] | res[4],
    res[2] ^ res[0],
    ~res[1]
]
print(pjm)
