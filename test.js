// Basic test file

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

// Tests
console.assert(add(2, 3) === 5, "add(2, 3) should equal 5");
console.assert(subtract(5, 3) === 2, "subtract(5, 3) should equal 2");

console.log("All tests passed!");
