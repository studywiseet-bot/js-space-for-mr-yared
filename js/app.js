// JavaScript Space — entry point
// console.log output is mirrored into the page for convenience.

const outputEl = document.getElementById("output");

function print(...args) {
  const line = args
    .map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a)))
    .join(" ");
  if (outputEl) {
    outputEl.textContent += line + "\n";
  }
  console.log(...args);
}

// --- your code below ------------------------------------------------------

print("Hello from JavaScript Space 👋");

// Examples to remove once you start writing your own code:
print("1 + 2 =", 1 + 2);

const nums = [3, 1, 4, 1, 5, 9, 2, 6];
print("numbers:", nums);
print("sorted:", [...nums].sort((a, b) => a - b));
print("sum:", nums.reduce((a, b) => a + b, 0));
