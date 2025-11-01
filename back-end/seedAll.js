require("dotenv").config();
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

// Mongo URI from .env
const MONGO_URI = process.env.DB_CONNECTION;
if (!MONGO_URI) {
  console.error("❌ MONGO_URI not found in .env");
  process.exit(1);
}

async function runAllSeeders() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const seederDir = path.join(__dirname, "seeder");
    const files = fs.readdirSync(seederDir).filter((f) => f.endsWith(".js"));

    for (const file of files) {
      console.log(`🔄 Running ${file}`);
      const seeder = require(path.join(seederDir, file));
      if (typeof seeder === "function") {
        await seeder(); // each seeder must export a function
      } else {
        console.warn(`⚠️ Skipping ${file}: Not exporting a function`);
      }
    }
    console.log("✅ All seeders completed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error running seeders:", err);
    process.exit(1);
  }
}

runAllSeeders();
