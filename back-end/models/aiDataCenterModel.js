const mongoose = require("mongoose");

const pagePosterSchema = new mongoose.Schema(
  {
    smallHeading: { type: String },
    bigHeading: { type: String },
    description: { type: String },
    buttonTitle: { type: String },
    buttonLink: { type: String },
  },
  { _id: false }
);
const localizedTextSchema = new mongoose.Schema(
  {
    smallHeading: { type: String },
    bigHeading: { type: String },
    description: { type: String },
    buttonPoster1: { type: String },
    buttonPoster1Link: { type: String },
    buttonPoster2: { type: String },
    buttonPoster2Link: { type: String },
  },
  { _id: false }
);

// For sectionFour icons (array of 4 per language)
const listSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
  },
  { _id: false }
);

const sectionFooterTextSchema = new mongoose.Schema(
  {
    smallHeading: { type: String },
    bigHeading: { type: String },
    description: { type: String },
    buttonTitle: { type: String },
    buttonLink: { type: String },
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
const aiDataCenterSchema = new mongoose.Schema(
  {
    pagePoster: {
      en: pagePosterSchema,
      it: pagePosterSchema,
      zh: pagePosterSchema,
      ru: pagePosterSchema,
      ar: pagePosterSchema,
    },
    sectionWhatMakeAI: {
      en: {
        bigHeading: String,
        description: String,
        listHeading: String,
        steps: [listSchema],
      },
      it: {
        bigHeading: String,
        description: String,
        listHeading: String,
        steps: [listSchema],
      },
      zh: {
        bigHeading: String,
        description: String,
        listHeading: String,
        steps: [listSchema],
      },
      ru: {
        bigHeading: String,
        description: String,
        listHeading: String,
        steps: [listSchema],
      },
      ar: {
        bigHeading: String,
        description: String,
        listHeading: String,
        steps: [listSchema],
      },
      image: { type: String },
    },
    sectionLogo: {
      image1: { type: String },
      image2: { type: String },
      image3: { type: String },
      image4: { type: String },
      image5: { type: String },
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
    sectionJoinTheNextEraOfAssetInvestment: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionKeyBenefits: {
      en: {
        smallHeading: String,
        bigHeading: String,
        buttonPoster1: { type: String },
        buttonPoster1Link: { type: String },
        buttonPoster2: { type: String },
        buttonPoster2Link: { type: String },
        image: { type: String },
        steps: [listSchema],
      },
      it: {
        smallHeading: String,
        bigHeading: String,
        buttonPoster1: { type: String },
        buttonPoster1Link: { type: String },
        buttonPoster2: { type: String },
        buttonPoster2Link: { type: String },
        image: { type: String },
        steps: [listSchema],
      },
      zh: {
        smallHeading: String,
        bigHeading: String,
        buttonPoster1: { type: String },
        buttonPoster1Link: { type: String },
        buttonPoster2: { type: String },
        buttonPoster2Link: { type: String },
        image: { type: String },
        steps: [listSchema],
      },
      ru: {
        smallHeading: String,
        bigHeading: String,
        buttonPoster1: { type: String },
        buttonPoster1Link: { type: String },
        buttonPoster2: { type: String },
        buttonPoster2Link: { type: String },
        image: { type: String },
        steps: [listSchema],
      },
      ar: {
        smallHeading: String,
        bigHeading: String,
        buttonPoster1: { type: String },
        buttonPoster1Link: { type: String },
        buttonPoster2: { type: String },
        buttonPoster2Link: { type: String },
        image: { type: String },
        steps: [listSchema],
      },
    },
    sectionDemoVideo: {
      en: sectionFooterTextSchema,
      it: sectionFooterTextSchema,
      zh: sectionFooterTextSchema,
      ru: sectionFooterTextSchema,
      ar: sectionFooterTextSchema,
      image: { type: String },
      videoLink: { type: String },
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

module.exports = mongoose.model("AIDataCenter", aiDataCenterSchema);
