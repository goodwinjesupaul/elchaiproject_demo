const mongoose = require("mongoose");

const traitSchema = new mongoose.Schema(
  {
    trait_type: String,
    display_type: { type: String, default: null },
    max_value: { type: mongoose.Schema.Types.Mixed, default: null },
    value: mongoose.Schema.Types.Mixed,
  },
  { _id: false }
);

const ownerSchema = new mongoose.Schema(
  {
    address: { type: String, required: true },
    quantity: { type: Number, default: 1 },
  },
  { _id: false }
);

const raritySchema = new mongoose.Schema(
  {
    strategy_id: String,
    strategy_version: String,
    rank: Number,
  },
  { _id: false }
);

const nftSchema = new mongoose.Schema({
  identifier: { type: String, required: true },
  collection: { type: String },
  contract: { type: String },
  token_standard: { type: String },
  name: { type: String },
  description: { type: String },
  image_url: { type: String },
  display_image_url: { type: String },
  display_animation_url: { type: String, default: null },
  animation_url: { type: String, default: null },
  metadata_url: { type: String, default: null },
  opensea_url: { type: String },
  updated_at: { type: Date },
  is_disabled: { type: Boolean, default: false },
  is_nsfw: { type: Boolean, default: false },
  is_suspicious: { type: Boolean, default: false },
  creator: { type: String, default: "" },
  chain: { type: String, default: "" },
  traits: { type: [traitSchema], default: [] },
  owners: { type: [ownerSchema], default: [] },
  rarity: { type: raritySchema },
  priceData: { type: Object, default: {} },
});

module.exports = mongoose.model("NFT", nftSchema);
