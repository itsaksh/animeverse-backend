// =============================================
// models/Story.js — Anime/Story Schema & Model
// =============================================

const mongoose = require("mongoose");

// Sub-schema for characters inside a story
const characterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image: { type: String, default: "" },
    role: {
      type: String,
      enum: ["Main", "Supporting"],
      default: "Supporting",
    },
  },
  { _id: false } // don't create a separate _id for each character sub-doc
);

const storySchema = new mongoose.Schema(
  {
    // Title of the anime / story
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },

    // Short description / synopsis
    synopsis: {
      type: String,
      required: [true, "Synopsis is required"],
    },

    // Array of genre tags e.g. ["Action", "Drama"]
    genres: {
      type: [String],
      default: [],
    },

    // Number of episodes (0 = unknown or movie)
    episodes: {
      type: Number,
      default: 0,
    },

    // Year the anime first aired
    releaseYear: {
      type: Number,
      default: new Date().getFullYear(),
    },

    // Rating out of 10
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },

    // URL or path to the cover image
    image: {
      type: String,
      default: "/api/placeholder/300/400",
    },

    // Embedded character list
    characters: {
      type: [characterSchema],
      default: [],
    },

    // Array of Story ObjectIds that are similar
    similarAnime: {
      type: [String], // kept as strings to mirror the frontend data shape
      default: [],
    },

    // Airing status
    status: {
      type: String,
      enum: ["Completed", "Ongoing", "Upcoming"],
      default: "Ongoing",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Story", storySchema);
