require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

// Route imports
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const cryptoRoutes = require("./routes/cryptoRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true, // allow cookies to be sent cross-origin
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ─── Routes ──────────────────────────────────────────────────
app.use("/", authRoutes);   // POST /register, POST /login, POST /logout
app.use("/", userRoutes);   // GET  /profile, PUT /profile
app.use("/", cryptoRoutes); // GET  /crypto, GET /crypto/gainers, etc.

// ─── Health check ────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Coinbase Clone API is running 🚀",
    version: "1.0.0",
    endpoints: {
      auth: ["POST /register", "POST /login", "POST /logout"],
      user: ["GET /profile (protected)", "PUT /profile (protected)"],
      crypto: [
        "GET /crypto",
        "GET /crypto/gainers",
        "GET /crypto/new",
        "POST /crypto",
      ],
    },
  });
});

// ─── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

// ─── Global Error Handler ────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error. Please try again.",
  });
});

// ─── Start Server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(
    `🚀 Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`
  );
});
