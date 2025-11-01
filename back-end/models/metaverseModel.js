const mongoose = require("mongoose");

const localizedTextSchema = new mongoose.Schema(
  {
    en: { type: String },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  { _id: false }
);
const localizedTextSchema2 = new mongoose.Schema(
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
    title: localizedTextSchema,
    description: localizedTextSchema,
  },
  { _id: false }
);
const metaverseSchema = new mongoose.Schema({
  sectionMetaverse: {
    title: localizedTextSchema,
    slug: { type: String },
    shortDescription: localizedTextSchema,
    metaverseLink: { type: String },
    is_featured: { type: Boolean, default: false },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MetaverseCategory",
    },
    type: { type: mongoose.Schema.Types.ObjectId, ref: "MetaverseType" },
    chain: { type: mongoose.Schema.Types.ObjectId, ref: "MetaverseChain" },
    thumbnail: { type: String },
  },
  sectionPoster: {
    bigHeading: localizedTextSchema,
    description: localizedTextSchema,
    buttonTitle: localizedTextSchema,
    buttonLink: { type: String },
    imageBottomTitle: localizedTextSchema,
    image: { type: String },
    dataCenterTitle: localizedTextSchema,
    dataCenterValue: localizedTextSchema,
    concurrentUsersTitle: localizedTextSchema,
    concurrentUsersValue: localizedTextSchema,
    enterprisePartnersTitle: localizedTextSchema,
    enterprisePartnersValue: localizedTextSchema,
  },
  sectionYourJourneyStartsHere: {
    title: localizedTextSchema,
    description: localizedTextSchema,
    buttonTitle: localizedTextSchema,
    buttonLink: { type: String },
    image: { type: String },
  },
  sectionFromLoginToOwnership: {
    title: localizedTextSchema,
    list: [listSchema],
    image: { type: String },
  },
  sectionVideoPreview: {
    title: localizedTextSchema,
    thumbnail: { type: String },
    videoLink: { type: String },
  },
  sectionMetaverseIntegration: {
    title: localizedTextSchema,
    description: localizedTextSchema,
    investorSatisfiedTitle: localizedTextSchema,
    investorSatisfiedValue: localizedTextSchema,
    investorBehindThisTitle: localizedTextSchema,
    designedForVisionaryInvestorsImage: { type: String },
    investorBehindThisImage1: { type: String },
    investorBehindThisImage2: { type: String },
    image: { type: String },
  },
  sectionReadyToExperienceTheFuture: {
    title: localizedTextSchema,
    description: localizedTextSchema,
    buttonTitle: localizedTextSchema,
    buttonLink: { type: String },
  },
  sectionSeo: {
    en: { metaTitle: String, metaDescription: String },
    it: { metaTitle: String, metaDescription: String },
    zh: { metaTitle: String, metaDescription: String },
    ru: { metaTitle: String, metaDescription: String },
    ar: { metaTitle: String, metaDescription: String },
    linkCanonical: { type: String },
  },
});

module.exports = mongoose.model("Metaverse", metaverseSchema);
