// ================================
// String Manipulation Functions
// ================================

// 1. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ================================
// Array Functions
// ================================

// 4. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (returns even numbers)
function filterArray(arr) {
  return arr.filter(num => num % 2 === 0);
}

// ================================
// Mathematical Functions
// ================================

// 8. Factorial
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

// 9. Prime Number Check
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
  let sequence = [];

  if (n >= 1) sequence.push(0);
  if (n >= 2) sequence.push(1);

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

// ================================
// Test Cases
// ================================

console.log("Reverse String:", reverseString("hello"));
console.log("Count Characters:", countCharacters("JavaScript"));
console.log("Capitalize Words:", capitalizeWords("i love javascript"));

console.log("Maximum:", findMax([10, 5, 20, 8]));
console.log("Minimum:", findMin([10, 5, 20, 8]));
console.log("Sum:", sumArray([1, 2, 3, 4, 5]));
console.log("Filtered (Even Numbers):", filterArray([1, 2, 3, 4, 5, 6]));

console.log("Factorial of 5:", factorial(5));
console.log("Is 17 Prime?:", isPrime(17));
console.log("Is 20 Prime?:", isPrime(20));

console.log("Fibonacci (10 terms):", fibonacci(10));