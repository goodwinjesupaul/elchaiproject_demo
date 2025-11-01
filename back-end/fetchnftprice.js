const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const NFT = require("./models/nftModel");

const MONGO_URI = process.env.DB_CONNECTION;
const API_KEY = "799ae026bf904087b8a1325e78a0db26";

async function fetchAndStorePrice() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB");

  const nfts = await NFT.find();

  for (const item of nfts) {
    const { collection, identifier } = item;
    if (!collection || !identifier) {
      console.warn(`⚠️ Skipping: Missing slug or identifier`);
      continue;
    }
    try {
      const url = `https://api.opensea.io/api/v2/offers/collection/${collection}/nfts/${identifier}/best`;
      const response = await axios.get(url, {
        headers: {
          "x-api-key": API_KEY,
        },
      });

      const priceData = response.data;

      // Check if price data exists and is valid
      if (!priceData || Object.keys(priceData).length === 0) {
        console.warn(
          `❌ No price data found for ${collection} / ${identifier} — Skipped`
        );
        continue;
      }

      const updated = await NFT.findOneAndUpdate(
        { collection, identifier },
        { $set: { priceData } },
        { new: true }
      );

      if (updated) {
        console.log(`✅ Price updated for ${collection} / ${identifier}`);
      } else {
        console.warn(`⚠️ NFT not found in DB: ${collection} / ${identifier}`);
      }
    } catch (error) {
      console.error(
        `❌ Error fetching price for ${collection} / ${identifier}:`,
        error.response?.data || error.message
      );
    }
  }

  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

fetchAndStorePrice();
