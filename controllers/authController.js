// =============================================
// controllers/authController.js — Auth Logic
// =============================================

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ── Helper: generate a signed JWT token ───────
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },           // payload
    process.env.JWT_SECRET,   // secret key from .env
    { expiresIn: "7d" }       // token expires in 7 days
  );
};

// ── Helper: build a safe user object to return ─
// (never expose the hashed password to the client)
const safeUser = (user) => ({
  _id: user._id,
  email: user.email,
  username: user.username || user.email.split("@")[0],
  createdAt: user.createdAt,
});

// ============================================================
// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
// ============================================================
const registerUser = async (req, res) => {
  try {
    const { email, password, username } = req.body;

    // ── Validate required fields ──
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // ── Check if user already exists ──
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    // ── Create the user ──
    // NOTE: The password is automatically hashed by the pre-save hook in User.js
    const user = await User.create({
      email: email.toLowerCase(),
      password,
      username: username || "",
    });

    // ── Return user + token ──
    const token = generateToken(user._id);

    res.status(201).json({
      message: "Account created successfully!",
      token,
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Register error:", error.message);

    // Handle Mongoose duplicate key error (race condition)
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already in use" });
    }

    res.status(500).json({ message: "Server error during registration", error: error.message });
  }
};

// ============================================================
// @route   POST /api/auth/login
// @desc    Authenticate user and return JWT
// @access  Public
// ============================================================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ── Validate required fields ──
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // ── Find user by email ──
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      // Use generic message to avoid leaking whether the email exists
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ── Verify password ──
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ── Return user + token ──
    const token = generateToken(user._id);

    res.json({
      message: "Login successful!",
      token,
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Server error during login", error: error.message });
  }
};

// ============================================================
// @route   GET /api/auth/me
// @desc    Get logged-in user's profile (requires token)
// @access  Private
// ============================================================
const getMe = async (req, res) => {
  try {
    // req.user is set by the protect middleware
    res.json({ user: safeUser(req.user) });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { registerUser, loginUser, getMe };
