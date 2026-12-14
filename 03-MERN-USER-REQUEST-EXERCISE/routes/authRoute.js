
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
} = require("../controller/authController");

const { protect } = require("../middleware/authMiddleware");

// Register new user
router.post("/register", register);

// Login user
router.post("/login", login);

// Logout user (login required)
router.post("/logout", protect, logout);

// Get current logged-in user
router.get("/me", protect, getMe);

module.exports = router;
