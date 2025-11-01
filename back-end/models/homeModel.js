// models/homeModel.js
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
const sectionFooterTextSchema = new mongoose.Schema(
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
const stepSchema = new mongoose.Schema(
  {
    icon: { type: String },
    title: String,
    description: String,
  },
  { _id: false }
);

const listSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
  },
  { _id: false }
);

const homeSchema = new mongoose.Schema(
  {
    sectionPoster: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
      backgroundImage: { type: String }, // Add background image field for local testing
    },
    sectionWhoWeAre: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionWhatYouCanTrade: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionHowItWorks: {
      en: {
        smallHeading: String,
        bigHeading: String,
        description: { type: String },
        steps: [stepSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        description: { type: String },
        steps: [stepSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        description: { type: String },
        steps: [stepSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        description: { type: String },
        steps: [stepSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        description: { type: String },
        steps: [stepSchema],
      },
    },
    sectionAIDataCenterAssets: {
      en: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        shortDescription: { type: String },
        description: { type: String },
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        list: [listSchema],
      },
      it: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        shortDescription: { type: String },
        description: { type: String },
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        list: [listSchema],
      },
      zh: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        shortDescription: { type: String },
        description: { type: String },
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        list: [listSchema],
      },
      ru: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        shortDescription: { type: String },
        description: { type: String },
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        list: [listSchema],
      },
      ar: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        shortDescription: { type: String },
        description: { type: String },
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        list: [listSchema],
      },
      image: { type: String },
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
    sectionMetaverseIntegration: {
      en: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        description: { type: String },
        buttonTitle: { type: String },
        buttonLink: { type: String },
        listHeading: { type: String },
        list: [listSchema],
      },
      it: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        description: { type: String },
        buttonTitle: { type: String },
        buttonLink: { type: String },
        listHeading: { type: String },
        list: [listSchema],
      },
      zh: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        description: { type: String },
        buttonTitle: { type: String },
        buttonLink: { type: String },
        listHeading: { type: String },
        list: [listSchema],
      },
      ru: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        description: { type: String },
        buttonTitle: { type: String },
        buttonLink: { type: String },
        listHeading: { type: String },
        list: [listSchema],
      },
      ar: {
        smallHeading: { type: String },
        bigHeading: { type: String },
        description: { type: String },
        buttonTitle: { type: String },
        buttonLink: { type: String },
        listHeading: { type: String },
        list: [listSchema],
      },
    },
    sectionFooter: {
      en: sectionFooterTextSchema,
      it: sectionFooterTextSchema,
      zh: sectionFooterTextSchema,
      ru: sectionFooterTextSchema,
      ar: sectionFooterTextSchema,
      image: { type: String },
    },
    sectionSeo: {
      en: { metaTitle: String, metaDescription: String },
      it: { metaTitle: String, metaDescription: String },
      zh: { metaTitle: String, metaDescription: String },
      ru: { metaTitle: String, metaDescription: String },
      ar: { metaTitle: String, metaDescription: String },
      linkCanonical: { type: String },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Home", homeSchema);
