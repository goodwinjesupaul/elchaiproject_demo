const mongoose = require("mongoose");

const upperFooterSchema = new mongoose.Schema({
  contactUs: {
    en: {
      title: String,
      contentMain: String,
      contentDesc: String,
      button: String,
    },
    it: {
      title: String,
      contentMain: String,
      contentDesc: String,
      button: String,
    },
    zh: {
      title: String,
      contentMain: String,
      contentDesc: String,
      button: String,
    },
    ru: {
      title: String,
      contentMain: String,
      contentDesc: String,
      button: String,
    },
    ar: {
      title: String,
      contentMain: String,
      contentDesc: String,
      button: String,
    },
  },
  image: {
    type: String,
  },
  buttonLink: {
    type: String,
  },
});

module.exports = mongoose.model("Upperfooter", upperFooterSchema);
