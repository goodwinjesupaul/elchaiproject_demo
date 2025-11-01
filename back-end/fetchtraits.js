const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const TopNFT = require("./models/topNftModel");
const TraitCategory = require("./models/traitCategoryModel");

const MONGO_URI = process.env.DB_CONNECTION;
const API_KEY = "799ae026bf904087b8a1325e78a0db26";

async function fetchAndStoreTraits() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB");

  const collections = await TopNFT.find();

  for (const item of collections) {
    const { collection_slug } = item;

    if (!collection_slug) {
      console.warn(`⚠️ Skipping due to missing slug`);
      continue;
    }

    try {
      const url = `https://api.opensea.io/api/v2/traits/${collection_slug}`;
      const response = await axios.get(url, {
        headers: {
          "x-api-key": API_KEY,
        },
      });

      const traitsData = response.data; // includes `categories` and `counts`

      await TraitCategory.findOneAndUpdate(
        { collection_slug },
        {
          collection_slug,
          traits: traitsData,
        },
        { upsert: true, new: true }
      );

      console.log(`✅ Saved traits for ${collection_slug}`);
    } catch (error) {
      console.error(
        `❌ Error fetching ${collection_slug}:`,
        error.response?.data || error.message
      );
    }
  }

  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

fetchAndStoreTraits();
