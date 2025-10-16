import React, { useState } from "react";

function ProductList() {
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Bag", price: 500, category: "Bags" },
    { name: "Laptop", price: 50000, category: "Electronics" },
  ];

  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div>
      <h2>Product List</h2>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Stationery</option>
        <option>Bags</option>
        <option>Electronics</option>
      </select>

      <ul>
        {filtered.map((p, i) => (
          <li key={i}>
            {p.name} - ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
