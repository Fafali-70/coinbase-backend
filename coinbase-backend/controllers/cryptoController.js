const Crypto = require("../models/Crypto");

// @desc    Get all cryptocurrencies
// @route   GET /crypto
// @access  Public
const getAllCryptos = async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cryptos.length,
      data: cryptos,
    });
  } catch (error) {
    console.error("Get all cryptos error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not retrieve cryptocurrencies.",
    });
  }
};

// @desc    Get top gainers (highest 24h % change)
// @route   GET /crypto/gainers
// @access  Public
const getTopGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find({ change24h: { $gt: 0 } })
      .sort({ change24h: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: gainers.length,
      data: gainers,
    });
  } catch (error) {
    console.error("Get top gainers error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not retrieve top gainers.",
    });
  }
};

// @desc    Get new listings (most recently added)
// @route   GET /crypto/new
// @access  Public
const getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find()
      .sort({ listedAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: newListings.length,
      data: newListings,
    });
  } catch (error) {
    console.error("Get new listings error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not retrieve new listings.",
    });
  }
};

// @desc    Add a new cryptocurrency
// @route   POST /crypto
// @access  Public (or protect if needed)
const addCrypto = async (req, res) => {
  try {
    const { name, symbol, price, image, change24h } = req.body;

    if (!name || !symbol || price === undefined || change24h === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, symbol, price, and 24h change percentage.",
      });
    }

    // Check for duplicate symbol
    const existing = await Crypto.findOne({ symbol: symbol.toUpperCase() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `A cryptocurrency with symbol "${symbol.toUpperCase()}" already exists.`,
      });
    }

    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image: image || "",
      change24h,
    });

    res.status(201).json({
      success: true,
      message: `${crypto.name} (${crypto.symbol}) has been added successfully.`,
      data: crypto,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(". ") });
    }
    console.error("Add crypto error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not add cryptocurrency.",
    });
  }
};

module.exports = { getAllCryptos, getTopGainers, getNewListings, addCrypto };
