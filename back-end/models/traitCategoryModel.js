const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  collection_slug: { type: String, required: true, unique: true }, // Make slug unique
  traits: {
    type: Object, // Or you can break this into subfields if you want
    default: {},
  },
});

module.exports = mongoose.model("TraitCategory", categorySchema);
