const mongoose = require("mongoose");

const sliderSchema = new mongoose.Schema({
  sectionOne: {
    en: { type: String, required: true },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  sectionTwo: {
    en: { type: String, required: true },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  sectionThree: {
    en: { type: String, required: true },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  buttonOne: {
    en: { type: String, required: true },
    it: { type: String },
    zh: { type: String },
    ru: { type: String },
    ar: { type: String },
  },
  buttonTwo: {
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
});

module.exports = mongoose.model("Slider", sliderSchema);
