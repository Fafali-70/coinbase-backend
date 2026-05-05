const express = require("express");
const router = express.Router();
const { getProfile, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/auth");

// GET /profile  → get logged-in user's profile (protected)
router.get("/profile", protect, getProfile);

// PUT /profile  → update profile (protected)
router.put("/profile", protect, updateProfile);

module.exports = router;
