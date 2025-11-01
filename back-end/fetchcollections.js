const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const TopNFT = require("./models/topNftModel"); // adjust path as needed

const MONGO_URI = process.env.DB_CONNECTION;
const API_KEY = "799ae026bf904087b8a1325e78a0db26";

async function updateCollectionsWithOpenSeaData() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB");

  const collections = await TopNFT.find();

  for (const item of collections) {
    const slug = item.collection_slug;
    console.log(`🔍 Fetching OpenSea data for: ${slug}`);

    try {
      const response = await axios.get(
        `https://api.opensea.io/api/v2/collections/${slug}`,
        {
          headers: {
            "x-api-key": API_KEY,
          },
        }
      );

      const collectionData = response.data;

      // Save it to MongoDB
      item.collectionData = collectionData;
      await item.save();
      console.log(`✅ Saved data for: ${slug}`);
    } catch (error) {
      console.error(
        `❌ Error fetching data for ${slug}:`,
        error.response?.data || error.message
      );
    }
  }

  mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

updateCollectionsWithOpenSeaData();
