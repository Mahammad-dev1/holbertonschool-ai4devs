function formatOrderTotal(items, taxRate) {
  let subtotal = 0;

  for (const item of items) {
    subtotal += item.price;
  }

  const tax = (subtotal * taxRate).toFixed(2);
  const total = subtotal + tax;

  return "$" + total;
}

const cart = [
  { name: "Notebook", price: 12.5 },
  { name: "Pen", price: 2.5 },
  { name: "Backpack", price: 35.0 },
];

console.log("Order total:", formatOrderTotal(cart, 0.1));
