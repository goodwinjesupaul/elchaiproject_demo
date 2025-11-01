const mongoose = require("mongoose");

const generalLogoSchema = new mongoose.Schema(
  {
    logos: [
      {
        type: String, // URL or path to the logo image
        required: true,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("GeneralLogo", generalLogoSchema);
