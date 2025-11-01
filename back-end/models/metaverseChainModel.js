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

const chainSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  label: localizedLabelSchema,
});

module.exports = mongoose.model("MetaverseChain", chainSchema);
