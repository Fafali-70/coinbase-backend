const express = require("express");
const router = express.Router();
const {
  getAllCryptos,
  getTopGainers,
  getNewListings,
  addCrypto,
} = require("../controllers/cryptoController");

// IMPORTANT: specific routes must come before parameterized ones
// GET /crypto/gainers  → top gainers sorted by 24h change
router.get("/crypto/gainers", getTopGainers);

// GET /crypto/new  → most recently listed
router.get("/crypto/new", getNewListings);

// GET /crypto  → all cryptocurrencies
router.get("/crypto", getAllCryptos);

// POST /crypto  → add a new cryptocurrency
router.post("/crypto", addCrypto);

module.exports = router;
