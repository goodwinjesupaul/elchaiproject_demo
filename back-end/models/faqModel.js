// models/InvestorModel.js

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
const faqItemSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});
const faqSchema = new mongoose.Schema(
  {
    sectionPoster: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionFaqs: {
      en: [faqItemSchema],
      it: [faqItemSchema],
      zh: [faqItemSchema],
      ru: [faqItemSchema],
      ar: [faqItemSchema],
    },
    sectionJoinTheNextEraOfAssetInvestment: {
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
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faq", faqSchema);
