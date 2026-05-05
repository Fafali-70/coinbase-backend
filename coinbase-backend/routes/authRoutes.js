const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controllers/authController");

// POST /register  → create new account
router.post("/register", register);

// POST /login  → authenticate and get token
router.post("/login", login);

// POST /logout  → clear cookie
router.post("/logout", logout);

module.exports = router;
