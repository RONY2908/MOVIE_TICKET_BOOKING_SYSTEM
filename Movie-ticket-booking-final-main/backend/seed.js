const mongoose = require("mongoose");
const Movie = require("./models/Movie"); // Ensure this path matches your file structure

const movies = [
  {
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genre: "Sci-Fi",
    duration: "2h 49m",
    rating: 8.6,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    showTimes: ["10:00 AM", "2:00 PM", "7:00 PM"],
  },
  {
    title: "The Dark Knight",
    description: "Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and DA Harvey Dent.",
    genre: "Action",
    duration: "2h 32m",
    rating: 9.0,
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    showTimes: ["11:00 AM", "3:00 PM", "8:00 PM"],
  },
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing technology is given a task to plant an idea.",
    genre: "Thriller",
    duration: "2h 28m",
    rating: 8.8,
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    showTimes: ["9:00 AM", "1:00 PM", "6:00 PM"],
  },
  {
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between two families.",
    genre: "Drama",
    duration: "2h 12m",
    rating: 8.5,
    image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    showTimes: ["12:00 PM", "4:00 PM", "9:00 PM"],
  },
  {
    title: "Avatar: The Way of Water",
    description: "Jake Sully and Neytiri have formed a family and are doing everything to stay together, but must leave their home.",
    genre: "Sci-Fi",
    duration: "3h 12m",
    rating: 7.8,
    image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    showTimes: ["10:00 AM", "3:00 PM", "8:00 PM"],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/moviebooking");
    console.log("Connected to MongoDB...");

    // 1. Clear the collection
    await Movie.deleteMany();
    console.log("Old movies cleared.");

    // 2. Insert new data
    await Movie.insertMany(movies);
    console.log(`${movies.length} Movies added to database!`);

    process.exit();
  } catch (err) {
    console.error("Error seeding database:", err);
    process.exit(1);
  }
};

seedDB();