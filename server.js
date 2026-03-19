// =============================================
// server.js — AnimeVerse Backend Entry Point
// =============================================

// Load environment variables from .env file FIRST
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// ── 1. Connect to MongoDB ──────────────────────
connectDB();

// ── 2. Initialise Express app ──────────────────
const app = express();

// ── 3. Middleware ──────────────────────────────

// Parse incoming JSON bodies
app.use(express.json());

// CORS — allow requests from the frontend
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:8080",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:8080",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (e.g. mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // In production you may want to be strict; for now we allow all
      return callback(null, true);
    },
    credentials: true,
  })
);

// ── 4. Routes ──────────────────────────────────
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/stories", require("./routes/storyRoutes"));

// ── 5. Health-check endpoint ───────────────────
app.get("/", (req, res) => {
  res.json({
    message: "🎌 AnimeVerse API is running!",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth/register  |  /api/auth/login",
      stories: "GET /api/stories  |  GET /api/stories/:id  |  POST /api/stories",
    },
  });
});

// ── 6. 404 handler for unknown routes ─────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ── 7. Global error handler ────────────────────
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.stack);
  res.status(500).json({ message: "Internal server error", error: err.message });
});

// ── 8. Start server ────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 AnimeVerse server running on http://localhost:${PORT}`);
  console.log(`📡 MongoDB: connecting…`);
});
