// =============================================
// middleware/authMiddleware.js — JWT Guard
// =============================================

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * protect — Express middleware that checks for a valid JWT.
 *
 * Usage: add `protect` before any route handler that requires login.
 * e.g.  router.get("/me", protect, getMyProfile);
 *
 * The client must send the token in the Authorization header:
 *   Authorization: Bearer <token>
 */
const protect = async (req, res, next) => {
  let token;

  // Check if the Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract the token part (after "Bearer ")
      token = req.headers.authorization.split(" ")[1];

      // Verify the token using our JWT_SECRET
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the user to the request (excluding the password field)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      // All good — continue to the next middleware / route handler
      next();
    } catch (error) {
      console.error("JWT verification error:", error.message);
      return res.status(401).json({ message: "Not authorized, token invalid" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

module.exports = { protect };
