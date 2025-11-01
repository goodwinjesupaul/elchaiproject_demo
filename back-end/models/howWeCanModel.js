// models/AboutUs.js
const mongoose = require("mongoose");

const localizedTextSchema = new mongoose.Schema(
  {
    bigHeading: { type: String },
    description: { type: String },
    inputsearch: { type: String },
  },
  { _id: false }
);

// For sectionFour icons (array of 4 per language)
const listSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    buttonTitle: String,
    buttonLink: String,
  },
  { _id: false }
);

const howWeCanSchema = new mongoose.Schema(
  {
    pageHeader: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionfaqs: {
      en: { title: String, image: String, box: [listSchema] },
      it: { title: String, image: String, box: [listSchema] },
      zh: { title: String, image: String, box: [listSchema] },
      ru: { title: String, image: String, box: [listSchema] },
      ar: { title: String, image: String, box: [listSchema] },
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

module.exports = mongoose.model("HowWeCan", howWeCanSchema);
