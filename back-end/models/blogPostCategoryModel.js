const mongoose = require("mongoose");

const localizedLabelSchema = new mongoose.Schema(
  {
    en: { type: String, required: true },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  { _id: false }
);

const blogPostCategorySchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // e.g., "art", "music"
  label: localizedLabelSchema,
});

module.exports = mongoose.model("BlogPostCategory", blogPostCategorySchema);
