// =============================================
// controllers/storyController.js — Story Logic
// =============================================

const Story = require("../models/Story");

// ============================================================
// @route   GET /api/stories
// @desc    Get all stories (supports ?search=query&genre=Action)
// @access  Public
// ============================================================
const getAllStories = async (req, res) => {
  try {
    const { search, genre, limit = 50 } = req.query;

    // Build a dynamic filter object
    let filter = {};

    // Full-text style search on title or synopsis
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i"); // case-insensitive
      filter.$or = [
        { title: regex },
        { synopsis: regex },
        { genres: regex },
      ];
    }

    // Filter by genre
    if (genre && genre.trim()) {
      filter.genres = { $in: [new RegExp(genre.trim(), "i")] };
    }

    const stories = await Story.find(filter)
      .sort({ rating: -1 })        // highest rated first
      .limit(parseInt(limit))
      .lean();                      // returns plain JS objects (faster)

    res.json({
      count: stories.length,
      stories,
    });
  } catch (error) {
    console.error("Get stories error:", error.message);
    res.status(500).json({ message: "Failed to fetch stories", error: error.message });
  }
};

// ============================================================
// @route   GET /api/stories/:id
// @desc    Get a single story by its MongoDB _id
// @access  Public
// ============================================================
const getStoryById = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id).lean();

    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    res.json({ story });
  } catch (error) {
    console.error("Get story error:", error.message);

    // Mongoose throws a CastError if the id format is invalid
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid story ID format" });
    }

    res.status(500).json({ message: "Failed to fetch story", error: error.message });
  }
};

// ============================================================
// @route   POST /api/stories
// @desc    Create a new story (admin / seeding use)
// @access  Private (requires JWT) — comment out protect to make public
// ============================================================
const createStory = async (req, res) => {
  try {
    const {
      title,
      synopsis,
      genres,
      episodes,
      releaseYear,
      rating,
      image,
      characters,
      similarAnime,
      status,
    } = req.body;

    // Minimal validation
    if (!title || !synopsis) {
      return res.status(400).json({ message: "Title and synopsis are required" });
    }

    const story = await Story.create({
      title,
      synopsis,
      genres: genres || [],
      episodes: episodes || 0,
      releaseYear: releaseYear || new Date().getFullYear(),
      rating: rating || 0,
      image: image || "/api/placeholder/300/400",
      characters: characters || [],
      similarAnime: similarAnime || [],
      status: status || "Ongoing",
    });

    res.status(201).json({
      message: "Story created successfully!",
      story,
    });
  } catch (error) {
    console.error("Create story error:", error.message);
    res.status(500).json({ message: "Failed to create story", error: error.message });
  }
};

// ============================================================
// @route   GET /api/stories/similar/:id
// @desc    Get stories similar to the given one
// @access  Public
// ============================================================
const getSimilarStories = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id).lean();

    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    // similarAnime holds string IDs — look them up
    const similar = await Story.find({
      _id: { $in: story.similarAnime },
    }).lean();

    res.json({ stories: similar });
  } catch (error) {
    console.error("Similar stories error:", error.message);
    res.status(500).json({ message: "Failed to fetch similar stories", error: error.message });
  }
};

module.exports = { getAllStories, getStoryById, createStory, getSimilarStories };
