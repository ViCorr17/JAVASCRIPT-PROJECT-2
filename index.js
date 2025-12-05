//STRING MANIPULATION FUNCTIONS
//reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}


//count characters
function countCharacters(str) {
  return str.length;
}


//capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}




//ARRAY FUNCTIONS
//array function to find minimum and maximum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}


//sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}


//filter array
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}




//MATHEMATICAL FUNCTIONS
//factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}


//prime number check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}


//fibonacci sequence
function fibonacci(n) {
  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}
