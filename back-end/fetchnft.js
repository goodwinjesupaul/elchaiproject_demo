const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const TopNFT = require("./models/topNftModel");
const NFT = require("./models/nftModel"); // This should be the NFT schema you built

const MONGO_URI = process.env.DB_CONNECTION;
const API_KEY = "799ae026bf904087b8a1325e78a0db26";

async function fetchAndStoreNFTs() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB");

  const collections = await TopNFT.find();

  for (const item of collections) {
    const { collection_slug, collectionData, nfts } = item;

    const contractInfo = collectionData?.contracts?.[0];
    if (!contractInfo) {
      console.warn(`⚠️ Skipping ${collection_slug} - Missing contract info`);
      continue;
    }

    const { address, chain } = contractInfo;

    for (const nft of nfts) {
      const identifier = nft.identifier;
      try {
        const url = `https://api.opensea.io/api/v2/chain/${chain}/contract/${address}/nfts/${identifier}`;
        const response = await axios.get(url, {
          headers: {
            "x-api-key": API_KEY,
          },
        });

        const nftData = response.data;
        // Ensure the chain is present in nftData.nft
        if (nftData && nftData.nft) {
          nftData.nft.chain = chain;
        }

        await NFT.findOneAndUpdate(
          {
            identifier: nftData.nft.identifier,
            contract: nftData.nft.contract,
          },
          { ...nftData.nft },
          { upsert: true, new: true }
        );

        console.log(`✅ Saved NFT ${identifier} from ${collection_slug}`);
      } catch (error) {
        console.error(
          `❌ Error fetching NFT ${identifier} from ${collection_slug}:`,
          error.response?.data || error.message
        );
      }
    }
  }

  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

fetchAndStoreNFTs();
