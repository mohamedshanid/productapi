const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Chair", category: "Furniture", price: 2000, inStock: false },
  { id: 4, name: "Headphones", category: "Accessories", price: 1500, inStock: true },
  { id: 5, name: "Table", category: "Furniture", price: 3000, inStock: false }
];

app.get("/products", (req, res) => { res.json(products); });
app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});
app.get("/products/instock", (req, res) => {
  res.json(products.filter(p => p.inStock));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));