// textAnalyzer.js
const fs = require("fs");

// Function to count total words in a text file
function countWords(text) {
  const words = text.trim().split(/\s+/);
  return words.length;
}

// Function to find the longest word in a text file
function findLongestWord(text) {
  const words = text.trim().split(/\s+/);
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}

// Function to count how many lines are in the text file
function countLines(text) {
  const lines = text.split(/\r?\n/);
  return lines.length;
}

// Example usage (for testing manually)
if (require.main === module) {
  const data = fs.readFileSync("./data/sample-text.txt", "utf8");
  console.log("Word count:", countWords(data));
  console.log("Longest word:", findLongestWord(data));
  console.log("Line count:", countLines(data));
}

// Export functions so Jest can test them
module.exports = { countWords, findLongestWord, countLines };
