// models/AboutUs.js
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

const listSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    image: String,
  },
  { _id: false }
);
const listDescriptionSchema = new mongoose.Schema(
  {
    smallHeading: { type: String },
    title: { type: String },
    description: { type: String },
  },
  { _id: false }
);

const howItWorkSchema = new mongoose.Schema(
  {
    sectionPoster: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
      backgroundImage: { type: String },
    },
    sectionWhoItWorks: {
      en: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        steps: [listSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        steps: [listSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        steps: [listSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        steps: [listSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        buttonTitle1: { type: String },
        buttonLink1: { type: String },
        buttonTitle2: { type: String },
        buttonLink2: { type: String },
        steps: [listSchema],
      },
    },
    sectionJoinTheNextEraOfAssetInvestment: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionProcessOfBuying: {
      en: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listDescriptionSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listDescriptionSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listDescriptionSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listDescriptionSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listDescriptionSchema],
      },
    },
    sectionTechnologyFlow: {
      en: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      image: { type: String },
    },
    sectionWhyItWorks: {
      en: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        description: String,
        steps: [listSchema],
      },
      image: { type: String },
    },
    sectionFooter: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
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

module.exports = mongoose.model("HowItWork", howItWorkSchema);
