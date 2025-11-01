// updateHome.js
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import PrivacyPolicy from "../models/privacyPolicyModel.js"; // adjust if path differs

dotenv.config();

const MONGO_URI = process.env.DB_CONNECTION || process.env.DB_CONNECTION;

if (!MONGO_URI) {
  console.error("Missing MONGO_URI in .env");
  process.exit(1);
}

async function run() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Load JSON (assumes you have a file like homePayload.json)
    const filePath = path.resolve(
      process.argv[2] || "./data/privacyPayload.json"
    );
    if (!fs.existsSync(filePath)) {
      console.error("JSON file not found:", filePath);
      process.exit(1);
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const payload = JSON.parse(raw);

    // Optionally: if you want only one doc, you can upsert by some identifier.
    // Here we assume single home doc; upsert with a fixed filter (e.g., {}) so it replaces/creates.
    const updated = await PrivacyPolicy.findOneAndUpdate(
      {}, // filter — adjust if you have multiple and a key
      payload,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log("✅ Updated PrivacyPolicy document:", updated._id);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
