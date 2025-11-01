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
const localizedFormSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String },
    phone: { type: String },
    subject: { type: String },
    message: { type: String },
    terms: { type: String },
    buttonTitle: { type: String },
    buttonLink: { type: String },
  },
  { _id: false }
);

const contactSchema = new mongoose.Schema(
  {
    sectionPoster: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
      backgroundImage: { type: String },
    },
    sectionForm: {
      en: localizedFormSchema,
      it: localizedFormSchema,
      zh: localizedFormSchema,
      ru: localizedFormSchema,
      ar: localizedFormSchema,
      image: { type: String },
    },
    sectionJoinTheNextEraOfAssetInvestment: {
      en: localizedTextSchema,
      it: localizedTextSchema,
      zh: localizedTextSchema,
      ru: localizedTextSchema,
      ar: localizedTextSchema,
    },
    sectionInfo: {
      en: {
        addressTitle: String,
        address: String,
        emailTitle: String,
        email: String,
        phoneTitle: String,
        phone: String,
      },
      it: {
        addressTitle: String,
        address: String,
        emailTitle: String,
        email: String,
        phoneTitle: String,
        phone: String,
      },
      zh: {
        addressTitle: String,
        address: String,
        emailTitle: String,
        email: String,
        phoneTitle: String,
        phone: String,
      },
      ru: {
        addressTitle: String,
        address: String,
        emailTitle: String,
        email: String,
        phoneTitle: String,
        phone: String,
      },
      ar: { address: String, email: String, phone: String },
      addressicon: { type: String },
      phoneicon: { type: String },
      emailicon: { type: String },
    },
    sectionFormSubject: [
      {
        en: {
          title: { type: String },
        },
        it: {
          title: { type: String },
        },
        zh: {
          title: { type: String },
        },
        ru: {
          title: { type: String },
        },
        ar: { title: { type: String } },
      },
    ],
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

module.exports = mongoose.model("Contact", contactSchema);
