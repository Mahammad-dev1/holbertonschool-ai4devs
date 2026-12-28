const assert = require("assert");

function formatOrderTotal(items, taxRate) {
  let subtotal = 0;

  for (const item of items) {
    subtotal += item.price;
  }

  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return "$" + total.toFixed(2);
}

const cart = [
  { name: "Notebook", price: 12.5 },
  { name: "Pen", price: 2.5 },
  { name: "Backpack", price: 35.0 },
];

const formattedTotal = formatOrderTotal(cart, 0.1);
console.log("Order total:", formattedTotal);

assert.strictEqual(formattedTotal, "$55.00");
assert.strictEqual(formatOrderTotal([], 0.1), "$0.00");
assert.strictEqual(formatOrderTotal([{ name: "Book", price: 20 }], 0), "$20.00");
console.log("All bug5 tests passed!");
