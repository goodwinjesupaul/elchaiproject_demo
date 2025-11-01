const mongoose = require("mongoose");

const socialSchema = new mongoose.Schema({
  facebook: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
  xcom: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
  instagram: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
  behance: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
  youtube: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
  linkden: {
    en: {
      name: String,
      link: String,
    },
    it: { name: String, link: String },
    zh: { name: String, link: String },
    ru: { name: String, link: String },
    ar: { name: String, link: String },
  },
});

module.exports = mongoose.model("Social", socialSchema);
