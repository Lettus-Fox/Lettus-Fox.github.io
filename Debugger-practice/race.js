// Keep the price and quantity for each item at the same array index.
let prices = [6, 4, 9];
let quantities = [2, 3, 1];
let total = 0;

// Calculate each item's cost, subtracting the quantity when it is 3 or more.
// The <= condition runs one extra time with undefined values, so total becomes NaN.
for (let i = 0; i <= prices.length; i++) {
  let lineTotal = prices[i] * quantities[i];
  if (quantities[i] >= 3) {
    lineTotal -= quantities[i];
  }
  total += lineTotal;
}

// Print the calculated total for inspection in the browser console.
console.log("Total:", total);