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
const blogSchema = new mongoose.Schema(
  {
    title: localizedLabelSchema,
    slug: { type: String, required: true, unique: true },
    content: {
      en: { type: String },
      it: { type: String },
      zh: { type: String },
      ru: { type: String },
      ar: { type: String },
    },
    short_description: localizedLabelSchema,
    thumbnail: { type: String },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "Author" },
    published_at: { type: Date, default: Date.now },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "BlogPostCategory" },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "BlogPostTag" }],
    views: { type: Number, default: 0 },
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

module.exports = mongoose.model("BlogPost", blogSchema);
