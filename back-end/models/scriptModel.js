const mongoose = require("mongoose");
const scriptSchema = new mongoose.Schema(
  {
    googleanalytics: { type: String },
    googletag: { type: String },
    facebooktag: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Script", scriptSchema);
