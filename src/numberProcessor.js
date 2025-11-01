// numberProcessor.js
const fs = require("fs");

// Function to calculate the sum of numbers
function calculateSum(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

// Function to find the highest and lowest numbers
function findHighLow(numbers) {
  const highest = Math.max(...numbers);
  const lowest = Math.min(...numbers);
  return { highest, lowest };
}

// Function to calculate the average
function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  const total = calculateSum(numbers);
  return total / numbers.length;
}

// Example usage (for testing manually)
if (require.main === module) {
  const data = fs.readFileSync("./data/sample-numbers.txt", "utf8");
  const numbers = data.split(/\r?\n/).map(Number).filter(n => !isNaN(n));

  console.log("Sum:", calculateSum(numbers));
  console.log("High/Low:", findHighLow(numbers));
  console.log("Average:", calculateAverage(numbers));
}

// Export functions for Jest testing
module.exports = { calculateSum, findHighLow, calculateAverage };
