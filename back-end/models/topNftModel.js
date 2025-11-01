const mongoose = require("mongoose");

const nftItemSchema = new mongoose.Schema(
  {
    identifier: { type: String, required: true },
    publicblockchainaddress: { type: String, default: "" },
  },
  { _id: false }
);

const nftCollectionSchema = new mongoose.Schema({
  collection_slug: { type: String, required: true, unique: true },
  collectionData: { type: Object, default: {} },
  nfts: { type: [nftItemSchema], default: [] },
});

module.exports = mongoose.model("TopNFT", nftCollectionSchema);
