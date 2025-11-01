const mongoose = require("mongoose");
const authorSchema = new mongoose.Schema(
  {
    name: {
      en: { type: String, required: true },
      it: { type: String },
      zh: { type: String },
      ru: { type: String },
      ar: { type: String },
    },
    since_year: {
      type: Number,
      required: true,
    },
    description: {
      en: { type: String, required: true },
      it: { type: String },
      zh: { type: String },
      ru: { type: String },
      ar: { type: String },
    },
    image: {
      type: String,
      required: true,
    },
    facebook_url: {
      type: String,
    },
    instagram_url: {
      type: String,
    },
    youtube_url: {
      type: String,
    },
    website_url: {
      type: String,
    },
    is_active: {
      type: Number,
      default: 0,
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("Author", authorSchema);
