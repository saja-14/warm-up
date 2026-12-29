function cheapest(products) {
  let best = null;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    if (product.stock > 0) {
      if (best === null || product.price < best.price) {
        best = product;
      }
    }
  }

  return best;
}

// Check 1: returns the cheapest product
console.log(cheapest([
  { name: "Soap", price: 5, stock: 10 },
  { name: "Cream", price: 8, stock: 2 }
]).name === "Soap");

// Check 2: skips a product that is out of stock
console.log(cheapest([
  { name: "Shampoo", price: 3, stock: 0 },
  { name: "Soap", price: 5, stock: 10 }
]).name === "Soap");

// Check 3: nothing in stock gives null
console.log(cheapest([
  { name: "Shampoo", price: 3, stock: 0 }
]) === null);

// Check 4: the cheapest product is not first in the list
console.log(cheapest([
  { name: "Cream", price: 8, stock: 2 },
  { name: "Soap", price: 5, stock: 10 }
]).name === "Soap");

// Check 5: same price, returns the first one
console.log(cheapest([
  { name: "Soap", price: 5, stock: 10 },
  { name: "Gel", price: 5, stock: 3 }
]).name === "Soap");
