// models/blogPageModel.js

const mongoose = require("mongoose");
const localizedTextSchema = new mongoose.Schema(
  {
    smallHeading: { type: String },
    bigHeading: { type: String },
    description: { type: String },
    buttonTitle1: { type: String },
    buttonLink1: { type: String },
    buttonTitle2: { type: String },
    buttonLink2: { type: String },
  },
  { _id: false }
);
const localizedPageSchema = new mongoose.Schema(
  {
    searchTitle: { type: String },
    searchInputPlaceholder: { type: String },
    filterCategoryHeading: { type: String },
    filterChainHeading: { type: String },
    loadMoreButton: { type: String },
  },
  { _id: false }
);
const Schema = new mongoose.Schema(
  {
    sectionPage: {
      en: localizedPageSchema,
      it: localizedPageSchema,
      zh: localizedPageSchema,
      ru: localizedPageSchema,
      ar: localizedPageSchema,
    },
    sectionJoinTheNextEraOfAssetInvestment: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionLiveListings: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionSeo: {
      en: { metaTitle: String, metaDescription: String },
      it: { metaTitle: String, metaDescription: String },
      zh: { metaTitle: String, metaDescription: String },
      ru: { metaTitle: String, metaDescription: String },
      ar: { metaTitle: String, metaDescription: String },
      linkCanonical: { type: String },
    },
    // Settings for Explore NFT live overview sections
    sectionOverviewConfig: {
      defaultChain: { type: String, default: "ethereum" },
      limitCollections: { type: Number, default: 8 },
      limitItemsPerCollection: { type: Number, default: 4 },
      showFeaturedCollections: { type: Boolean, default: true },
      showTrendingCollections: { type: Boolean, default: true },
      showFeaturedItems: { type: Boolean, default: true },
      showVolumeGainers: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NftPage", Schema);
