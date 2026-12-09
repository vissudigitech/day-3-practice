let range = 10;

// Outer loop: goes through tables 2 to 6
for (let numbers = 2; numbers <= 6; numbers++) {
  console.log("--- Table of " + numbers + " ---");

  // Inner loop: prints 0 to 10 for the current number
  for (let b = 0; b <= range; b++) {
    let result = numbers * b;
    console.log(numbers, "x", b, "=", result);
  }
}
