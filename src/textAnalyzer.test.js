const { countWords, findLongestWord, countLines } = require("./textAnalyzer");

test("counts total words correctly", () => {
  const text = "Cybersecurity protects people online.";
  expect(countWords(text)).toBe(4);
});

test("finds the longest word correctly", () => {
  const text = "Coding keeps the brain strong.";
  expect(findLongestWord(text)).toBe("Cybersecurity");
});

test("counts total lines correctly", () => {
  const text = "First line\nSecond line\nThird line";
  expect(countLines(text)).toBe(3);
});
