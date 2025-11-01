const mongoose = require("mongoose");

const pagePosterSchema = new mongoose.Schema(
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
    buttonTitle1: { type: String },
    buttonLink1: { type: String },
    buttonTitle2: { type: String },
    buttonLink2: { type: String },
  },
  { _id: false }
);

const aboutUsSchema = new mongoose.Schema(
  {
    sectionPoster: {
      en: pagePosterSchema,
              it: pagePosterSchema,
        zh: pagePosterSchema,
        ru: pagePosterSchema,
        ar: pagePosterSchema,
        backgroundImage: { type: String }, // Add background image field for local testing
      },
    sectionWhoWeAre: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
      image: { type: String },
    },
    sectionOurEdge: {
      en: {
        smallHeading: String,
        bigHeading: String,
        steps: [listSchema],
      },
      it: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      zh: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      ru: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      ar: { smallHeading: String, bigHeading: String, steps: [listSchema] },
    },
    sectionOurVision: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
      image: { type: String },
    },
    sectionOurValues: {
      en: {
        smallHeading: String,
        bigHeading: String,
        steps: [listSchema],
      },
      it: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      zh: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      ru: { smallHeading: String, bigHeading: String, steps: [listSchema] },
      ar: { smallHeading: String, bigHeading: String, steps: [listSchema] },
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

module.exports = mongoose.model("AboutUs", aboutUsSchema);
