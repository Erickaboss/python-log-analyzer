// example.js - Sample JavaScript file used for analysis

const users = ["Alice", "Bob", "Charlie", "Diana"];

function greetUser(name) {
  console.log(`Hello, ${name}!`);
}

function calculateSum(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

function findEvenNumbers(numbers) {
  const evens = [];
  for (const num of numbers) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}

function countdown(start) {
  while (start > 0) {
    console.log(start);
    start--;
  }
  console.log("Done!");
}

// Greet all users
for (const user of users) {
  greetUser(user);
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Sum:", calculateSum(numbers));
console.log("Even numbers:", findEvenNumbers(numbers));
countdown(3);
