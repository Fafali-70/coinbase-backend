require("dotenv").config();
const mongoose = require("mongoose");
const Crypto = require("./models/Crypto");
const connectDB = require("./config/db");

const cryptoData = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: 67420.5,
    image: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    change24h: 2.45,
    marketCap: 1320000000000,
    volume24h: 28000000000,
    listedAt: new Date("2009-01-03"),
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: 3540.2,
    image: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    change24h: 1.87,
    marketCap: 425000000000,
    volume24h: 15000000000,
    listedAt: new Date("2015-07-30"),
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: 178.3,
    image: "https://cryptologos.cc/logos/solana-sol-logo.png",
    change24h: 5.62,
    marketCap: 82000000000,
    volume24h: 4200000000,
    listedAt: new Date("2020-04-10"),
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: 0.58,
    image: "https://cryptologos.cc/logos/cardano-ada-logo.png",
    change24h: -1.23,
    marketCap: 20500000000,
    volume24h: 520000000,
    listedAt: new Date("2017-10-01"),
  },
  {
    name: "Avalanche",
    symbol: "AVAX",
    price: 38.9,
    image: "https://cryptologos.cc/logos/avalanche-avax-logo.png",
    change24h: 8.14,
    marketCap: 16000000000,
    volume24h: 780000000,
    listedAt: new Date("2020-09-21"),
  },
  {
    name: "Chainlink",
    symbol: "LINK",
    price: 18.45,
    image: "https://cryptologos.cc/logos/chainlink-link-logo.png",
    change24h: 3.9,
    marketCap: 10800000000,
    volume24h: 650000000,
    listedAt: new Date("2017-09-19"),
  },
  {
    name: "Polkadot",
    symbol: "DOT",
    price: 8.72,
    image: "https://cryptologos.cc/logos/polkadot-new-dot-logo.png",
    change24h: -0.54,
    marketCap: 12000000000,
    volume24h: 340000000,
    listedAt: new Date("2020-08-19"),
  },
  {
    name: "Pepe Coin",
    symbol: "PEPE",
    price: 0.0000142,
    image: "https://cryptologos.cc/logos/pepe-pepe-logo.png",
    change24h: 12.75,
    marketCap: 5900000000,
    volume24h: 1200000000,
    listedAt: new Date("2023-04-17"),
  },
  {
    name: "Worldcoin",
    symbol: "WLD",
    price: 4.21,
    image: "https://cryptologos.cc/logos/worldcoin-wld-logo.png",
    change24h: 6.33,
    marketCap: 890000000,
    volume24h: 210000000,
    listedAt: new Date("2023-07-24"),
  },
  {
    name: "Dogecoin",
    symbol: "DOGE",
    price: 0.162,
    image: "https://cryptologos.cc/logos/dogecoin-doge-logo.png",
    change24h: -2.1,
    marketCap: 23000000000,
    volume24h: 870000000,
    listedAt: new Date("2013-12-06"),
  },
];

const seedDB = async () => {
  await connectDB();

  try {
    await Crypto.deleteMany({});
    console.log("🗑️  Cleared existing crypto data");

    await Crypto.insertMany(cryptoData);
    console.log(`✅ Seeded ${cryptoData.length} cryptocurrencies`);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
  } finally {
    mongoose.connection.close();
    console.log("🔒 Database connection closed");
  }
};

seedDB();
