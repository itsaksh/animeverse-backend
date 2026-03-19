// =============================================
// routes/storyRoutes.js — Story Endpoints
// =============================================

const express = require("express");
const router = express.Router();

const {
  getAllStories,
  getStoryById,
  createStory,
  getSimilarStories,
} = require("../controllers/storyController");

const { protect } = require("../middleware/authMiddleware");

// GET  /api/stories              →  list all stories (optional ?search=&genre=)
router.get("/", getAllStories);

// GET  /api/stories/similar/:id  →  get similar stories
//   NOTE: This route MUST be defined BEFORE /:id so Express doesn't confuse
//         "similar" with a story id
router.get("/similar/:id", getSimilarStories);

// GET  /api/stories/:id          →  get a single story
router.get("/:id", getStoryById);

// POST /api/stories              →  create a new story (protected)
//   Remove `protect` if you want this to be publicly accessible for testing
router.post("/", protect, createStory);

module.exports = router;
