// =============================================
// routes/authRoutes.js — Auth Endpoints
// =============================================

const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// POST /api/auth/register  →  create a new account
router.post("/register", registerUser);

// POST /api/auth/login  →  sign in and receive a JWT
router.post("/login", loginUser);

// GET /api/auth/me  →  get logged-in user's profile (needs JWT)
router.get("/me", protect, getMe);

module.exports = router;
