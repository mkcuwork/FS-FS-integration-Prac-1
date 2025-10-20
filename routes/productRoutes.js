const express = require('express');
const router = express.Router();

// Sample data — no DB needed for now
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Smartphone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 },
];

router.get('/', (req, res) => {
  res.json(products);
});

module.exports = router;
