// =============================================
// data/seed.js — Populate MongoDB with Sample Data
// =============================================
// Run with:  node data/seed.js
// =============================================

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require("mongoose");
const Story = require("../models/Story");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Connected to MongoDB for seeding");
};

// ── Sample anime data (mirrors the frontend mock data) ──
const sampleStories = [
  {
    title: "Attack on Titan",
    synopsis:
      "Humanity fights for survival against giant humanoid Titans. In a world where humanity lives within enormous walled cities due to the Titans, the story follows Eren Yeager, his adopted sister Mikasa Ackerman, and childhood friend Armin Arlert, who join the military to fight the Titans after their hometown is invaded and Eren's mother is eaten.",
    genres: ["Action", "Drama", "Fantasy", "Military"],
    episodes: 75,
    releaseYear: 2013,
    rating: 9.0,
    image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
    characters: [
      { name: "Eren Yeager", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Mikasa Ackerman", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Armin Arlert", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Levi Ackerman", image: "/api/placeholder/100/120", role: "Supporting" },
    ],
    similarAnime: [],
    status: "Completed",
  },
  {
    title: "Demon Slayer",
    synopsis:
      "A young boy becomes a demon slayer to save his sister. Tanjiro Kamado lives with his family in the mountains. When he returns from selling charcoal in town, he discovers that his family has been slaughtered by demons, with only his sister Nezuko surviving — but she has been transformed into a demon.",
    genres: ["Action", "Historical", "Supernatural"],
    episodes: 44,
    releaseYear: 2019,
    rating: 8.7,
    image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    characters: [
      { name: "Tanjiro Kamado", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Nezuko Kamado", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Zenitsu Agatsuma", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Inosuke Hashibira", image: "/api/placeholder/100/120", role: "Main" },
    ],
    similarAnime: [],
    status: "Ongoing",
  },
  {
    title: "One Piece",
    synopsis:
      'Monkey D. Luffy explores the Grand Line with his diverse crew of pirates to find the world\'s ultimate treasure known as the "One Piece" in order to become the next Pirate King.',
    genres: ["Action", "Adventure", "Comedy", "Shounen"],
    episodes: 1000,
    releaseYear: 1999,
    rating: 9.5,
    image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
    characters: [
      { name: "Monkey D. Luffy", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Roronoa Zoro", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Nami", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Sanji", image: "/api/placeholder/100/120", role: "Main" },
    ],
    similarAnime: [],
    status: "Ongoing",
  },
  {
    title: "Naruto",
    synopsis:
      "Naruto Uzumaki is a hyperactive ninja living in the Hidden Leaf Village. Ever since he was born, the nine-tailed fox spirit has been sealed within his body, making him the object of fear and disgust. He dreams of becoming Hokage one day.",
    genres: ["Action", "Adventure", "Martial Arts", "Shounen"],
    episodes: 720,
    releaseYear: 2002,
    rating: 8.4,
    image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
    characters: [
      { name: "Naruto Uzumaki", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Sasuke Uchiha", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Sakura Haruno", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Kakashi Hatake", image: "/api/placeholder/100/120", role: "Supporting" },
    ],
    similarAnime: [],
    status: "Completed",
  },
  {
    title: "My Hero Academia",
    synopsis:
      "In a world where eighty percent of the population has some kind of super-powered Quirk, Izuku Midoriya was unlucky enough to be born completely normal. But that won't stop him from enrolling in a prestigious hero academy.",
    genres: ["Action", "School", "Shounen", "Super Power"],
    episodes: 138,
    releaseYear: 2016,
    rating: 8.6,
    image: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
    characters: [
      { name: "Izuku Midoriya", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Katsuki Bakugo", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Ochaco Uraraka", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Shoto Todoroki", image: "/api/placeholder/100/120", role: "Main" },
    ],
    similarAnime: [],
    status: "Ongoing",
  },
  {
    title: "Dragon Ball Z",
    synopsis:
      "Five years after the end of Dragon Ball, Goku learns that he is a member of a near-extinct warrior race called the Saiyans. Earth's greatest warriors defend the planet from cosmic threats.",
    genres: ["Action", "Adventure", "Martial Arts", "Shounen"],
    episodes: 291,
    releaseYear: 1989,
    rating: 8.8,
    image: "https://cdn.myanimelist.net/images/anime/1277/142022.jpg",
    characters: [
      { name: "Goku", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Vegeta", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Gohan", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Piccolo", image: "/api/placeholder/100/120", role: "Supporting" },
    ],
    similarAnime: [],
    status: "Completed",
  },
  {
    title: "Fullmetal Alchemist: Brotherhood",
    synopsis:
      "Edward and Alphonse Elric attempt to use alchemy to resurrect their dead mother. The attempt goes horribly wrong and they lose parts of their bodies. They join the military to search for the Philosopher's Stone to restore themselves.",
    genres: ["Action", "Adventure", "Drama", "Fantasy"],
    episodes: 64,
    releaseYear: 2009,
    rating: 9.2,
    image: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg",
    characters: [
      { name: "Edward Elric", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Alphonse Elric", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Roy Mustang", image: "/api/placeholder/100/120", role: "Supporting" },
      { name: "Winry Rockbell", image: "/api/placeholder/100/120", role: "Supporting" },
    ],
    similarAnime: [],
    status: "Completed",
  },
  {
    title: "Death Note",
    synopsis:
      "Light Yagami discovers a supernatural notebook that can kill anyone whose name is written in it. He decides to use it to rid the world of criminals but soon finds himself hunted by the enigmatic detective known only as L.",
    genres: ["Mystery", "Psychological", "Supernatural", "Thriller"],
    episodes: 37,
    releaseYear: 2006,
    rating: 9.0,
    image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
    characters: [
      { name: "Light Yagami", image: "/api/placeholder/100/120", role: "Main" },
      { name: "L", image: "/api/placeholder/100/120", role: "Main" },
      { name: "Misa Amane", image: "/api/placeholder/100/120", role: "Supporting" },
      { name: "Ryuk", image: "/api/placeholder/100/120", role: "Supporting" },
    ],
    similarAnime: [],
    status: "Completed",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing stories
    await Story.deleteMany({});
    console.log("🗑️  Cleared existing stories");

    // Insert all sample stories
    const inserted = await Story.insertMany(sampleStories);
    console.log(`🌱 Seeded ${inserted.length} stories successfully!`);

    // Now update similarAnime references with real MongoDB _ids
    const allStories = await Story.find({});
    const idMap = {};
    allStories.forEach((s) => {
      idMap[s.title] = s._id.toString();
    });

    // Set up similar relationships
    const relationships = {
      "Attack on Titan": ["Demon Slayer", "Fullmetal Alchemist: Brotherhood", "Death Note"],
      "Demon Slayer": ["Attack on Titan", "Naruto", "My Hero Academia"],
      "One Piece": ["Naruto", "Dragon Ball Z", "My Hero Academia"],
      "Naruto": ["One Piece", "My Hero Academia", "Dragon Ball Z"],
      "My Hero Academia": ["Naruto", "Demon Slayer", "Dragon Ball Z"],
      "Dragon Ball Z": ["One Piece", "Naruto", "My Hero Academia"],
      "Fullmetal Alchemist: Brotherhood": ["Attack on Titan", "Death Note", "Demon Slayer"],
      "Death Note": ["Fullmetal Alchemist: Brotherhood", "Attack on Titan"],
    };

    for (const [title, similarTitles] of Object.entries(relationships)) {
      const similarIds = similarTitles.map((t) => idMap[t]).filter(Boolean);
      await Story.updateOne({ title }, { similarAnime: similarIds });
    }

    console.log("🔗 Similar anime relationships linked!");
    console.log("\n✅ Database seeded successfully! You can now start the server.\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
