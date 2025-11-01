// database connection
const mongoose = require("mongoose");
require("dotenv").config();
// Configure mongoose options
mongoose.set("strictQuery", true);
const Bucket = require("../models/bucketModel");

// Connect to MongoDB with error handling
const connectDB = async () => {
  try {
    mongoose.set("bufferCommands", false);
    // const conn = await mongoose.connect(process.env.DB_CONNECTION);
    const conn = await mongoose.connect(process.env.DB_CONNECTION, {
      serverSelectionTimeoutMS: 10000, // 10s timeout for connection
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn.connection;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    setTimeout(connectDB, 5000); // Retry
  }
};

// Initialize connection
//const db = connectDB();

// Handle connection events
mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected. Attempting to reconnect...");
  connectDB();
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB error:", err);
});

module.exports = connectDB;
